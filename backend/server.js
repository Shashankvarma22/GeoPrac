import express from "express";
import cors from "cors";
import { spawn } from "child_process";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const PYTHON_PATH = process.env.PYTHON_PATH || "python3";

app.use(cors());
app.use(express.json());

// Helper function to spawn Python process
const spawnPython = (script, args) => {
  return spawn(PYTHON_PATH, [script, ...args]);
};

// Login route
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username and password are required",
    });
  }

  const pyProcess = spawnPython("validator.py", [username, password]);

  let output = "";
  let errorOutput = "";

  pyProcess.stdout.on("data", (data) => {
    output += data.toString();
  });

  pyProcess.stderr.on("data", (data) => {
    errorOutput += data.toString();
  });

  pyProcess.on("close", (code) => {
    if (errorOutput) {
      console.error("Python Error:", errorOutput);
      return res.status(500).json({ 
        success: false, 
        message: "Server error during authentication" 
      });
    }

    try {
      const response = JSON.parse(output.trim());
      res.json(response);
    } catch (err) {
      console.error("JSON Parse Error:", err);
      res.status(500).json({ 
        success: false, 
        message: "Invalid response from authentication service" 
      });
    }
  });

  pyProcess.on("error", (err) => {
    console.error("Process Error:", err);
    res.status(500).json({ 
      success: false, 
      message: "Failed to execute authentication service" 
    });
  });
});

// Fetch satellite image route
app.post("/api/fetch-image", (req, res) => {
  const { lat, long, scale, startDate, endDate, source } = req.body;

  if (!lat || !long || !startDate || !endDate || !source) {
    return res.status(400).json({ 
      status: "failure", 
      error: "Missing required parameters" 
    });
  }

  const py = spawnPython("earth_engine_fetch.py", [
    lat,
    long,
    scale || "30",
    startDate,
    endDate,
    source,
  ]);

  let dataBuffer = "";
  let errorBuffer = "";

  py.stdout.on("data", (data) => {
    dataBuffer += data.toString();
  });

  py.stderr.on("data", (data) => {
    errorBuffer += data.toString();
  });

  py.on("close", (code) => {
    if (errorBuffer && !dataBuffer) {
      console.error("Python Error:", errorBuffer);
      return res.status(500).json({ 
        status: "failure", 
        error: "Error fetching satellite image" 
      });
    }

    try {
      const parsed = JSON.parse(dataBuffer.trim());
      res.json(parsed);
    } catch (err) {
      console.error("JSON Parse Error:", err);
      res.status(500).json({ 
        status: "failure", 
        error: "Invalid response from Earth Engine service" 
      });
    }
  });

  py.on("error", (err) => {
    console.error("Process Error:", err);
    res.status(500).json({ 
      status: "failure", 
      error: "Failed to execute Earth Engine service" 
    });
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
