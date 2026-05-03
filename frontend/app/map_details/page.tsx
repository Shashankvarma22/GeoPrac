"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";

type FormData = {
  lat: string;
  long: string;
  scale: string;
  startDate: string;
  endDate: string;
  source: string;
};

type ImageResponse = {
  status: string;
  image_url?: string;
  error?: string;
};

export default function MapDetailsPage() {
  const [form, setForm] = useState<FormData>({
    lat: "",
    long: "",
    scale: "30",
    startDate: "",
    endDate: "",
    source: "Sentinel-2",
  });

  const [imageUrl, setImageUrl] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setImageUrl("");

    try {
      const res = await fetch("http://localhost:4000/api/fetch-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: ImageResponse = await res.json();

      if (data.status === "success" && data.image_url) {
        setImageUrl(data.image_url);
      } else {
        setError(data.error || "Failed to fetch image");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Satellite Image Fetcher
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-md">
        <div>
          <label className="block text-sm font-medium mb-1">Latitude</label>
          <input
            name="lat"
            type="number"
            step="any"
            placeholder="e.g., 28.6139"
            onChange={handleChange}
            value={form.lat}
            required
            className="border border-gray-300 p-2 w-full rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Longitude</label>
          <input
            name="long"
            type="number"
            step="any"
            placeholder="e.g., 77.2090"
            onChange={handleChange}
            value={form.long}
            required
            className="border border-gray-300 p-2 w-full rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Scale (meters)</label>
          <input
            name="scale"
            type="number"
            placeholder="e.g., 30"
            onChange={handleChange}
            value={form.scale}
            className="border border-gray-300 p-2 w-full rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Start Date</label>
          <input
            type="date"
            name="startDate"
            onChange={handleChange}
            value={form.startDate}
            required
            className="border border-gray-300 p-2 w-full rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">End Date</label>
          <input
            type="date"
            name="endDate"
            onChange={handleChange}
            value={form.endDate}
            required
            className="border border-gray-300 p-2 w-full rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Satellite Source</label>
          <select
            name="source"
            onChange={handleChange}
            value={form.source}
            className="border border-gray-300 p-2 w-full rounded-md"
          >
            <option value="Sentinel-2">Sentinel-2</option>
            <option value="Landsat-8">Landsat-8</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition disabled:opacity-50"
        >
          {loading ? "Fetching..." : "Fetch Image"}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-700 font-medium">Error: {error}</p>
        </div>
      )}

      {imageUrl && (
        <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
          <h2 className="font-bold mb-4 text-lg">Result:</h2>
          <img
            src={imageUrl}
            alt="Satellite imagery"
            className="rounded-md shadow-lg w-full"
          />
        </div>
      )}
    </div>
  );
}
