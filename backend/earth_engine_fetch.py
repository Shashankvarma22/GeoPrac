import ee
import sys
import json

def fetch_satellite_image(lat: float, lon: float, scale: float, 
                          start_date: str, end_date: str, source: str) -> dict:
    """Fetch satellite imagery from Google Earth Engine."""
    try:
        # Initialize Earth Engine (ensure you've authenticated first)
        ee.Initialize(project='satellite-imagery-app-476010')
        
        point = ee.Geometry.Point([lon, lat])
        
        # Select appropriate collection
        if source == "Sentinel-2":
            collection = (ee.ImageCollection("COPERNICUS/S2_SR")
                         .filterBounds(point)
                         .filterDate(start_date, end_date)
                         .sort("CLOUDY_PIXEL_PERCENTAGE"))
        elif source == "Landsat-8":
            collection = (ee.ImageCollection("LANDSAT/LC08/C02/T1_L2")
                         .filterBounds(point)
                         .filterDate(start_date, end_date)
                         .sort("CLOUD_COVER"))
        else:
            return {"status": "failure", "error": "Unknown satellite source"}
        
        # Check if images exist
        count = collection.size().getInfo()
        if count == 0:
            return {"status": "failure", "error": "No images found for the specified parameters"}
        
        # Get the first (least cloudy) image
        image = collection.first()
        rgb_image = image.select(['B4', 'B3', 'B2'])
        
        # Generate thumbnail URL
        url = rgb_image.getThumbURL({
            'min': 0,
            'max': 3000,
            'dimensions': 512,
            'format': 'png'
        })
        
        return {"status": "success", "image_url": url}
    
    except Exception as e:
        return {"status": "failure", "error": str(e)}

if __name__ == "__main__":
    if len(sys.argv) != 7:
        print(json.dumps({
            "status": "failure", 
            "error": "Invalid number of arguments"
        }))
        sys.exit(1)
    
    lat = float(sys.argv[1])
    lon = float(sys.argv[2])
    scale = float(sys.argv[3])
    start_date = sys.argv[4]
    end_date = sys.argv[5]
    source = sys.argv[6]
    
    result = fetch_satellite_image(lat, lon, scale, start_date, end_date, source)
    print(json.dumps(result))
