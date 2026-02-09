# Highway Safety & Toll QR Scanner

A web application that integrates Google Maps with QR code scanning for toll plaza entry, displaying real-time road conditions, work safety information, and highway details.

## Features

### 🛣️ Toll Plaza Integration
- QR code scanner for toll entry verification
- Real-time toll plaza information (wait times, rates, lanes)
- Express lane availability
- Multiple payment method support

### 📊 Road Conditions
- Live traffic monitoring via sensors
- Surface condition updates
- Weather alerts and visibility reports
- Accident and hazard reporting

### 🦺 Work Safety
- Active construction zone information
- Speed limit reductions in work zones
- Crew size and safety ratings
- Required precautions and recommendations

### 🗺️ Map Visualization
- Color-coded markers for different data types
- Interactive info windows
- Real-time sensor data display
- Live camera feeds

## Demo Dataset

The application includes a comprehensive demo dataset with:

### Toll Plazas
- Golden Gate Express (I-95 North)
- Harbor Bridge Plaza (I-80 West)
- Sunset Boulevard Station (US-101 South)

### Construction Zones
- I-95 North Expansion
- Bridge Maintenance

### Hazards
- Accident reports
- Road debris

### Weather Alerts
- Fog advisories
- Visibility updates

## Setup

1. Replace `YOUR_API_KEY` in `index.html` with your Google Maps API key:
```html
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=geometry"></script>
```

2. Open `index.html` in a web browser

## Usage

### QR Scanner
- Click "QR Scanner" to activate the camera
- The scanner will detect toll QR codes (demo mode simulates detection)
- Upon detection, the map centers on the toll plaza and displays details

### Map Interaction
- Click markers to view detailed information
- Use the legend to understand marker colors
- Click "View All Data" for a summary overview

### Data Types

| Marker Color | Type |
|--------------|------|
| 🟢 Green | Toll Plaza |
| 🟡 Yellow | Construction |
| 🔴 Red | Accident/Hazard |
| 🔵 Blue | Weather Alert |
| 🟣 Purple | Camera/Sensor |

## API Integration

The application uses:
- Google Maps JavaScript API for map visualization
- Device camera access for QR scanning
- Geolocation for user positioning

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## License

MIT License
