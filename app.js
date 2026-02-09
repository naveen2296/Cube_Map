// Sample Demo Dataset for Highway Safety & Toll Information
const demoDataset = {
    tollPlazas: [
        {
            id: "toll-001",
            name: "Golden Gate Express",
            position: { lat: 37.8199, lng: -122.4783 },
            highway: "I-95 North",
            status: "open",
            waitTime: "~5 min",
            tollRate: 4.50,
            lanes: 12,
            expressLanes: 4,
            acceptedPayment: ["Credit Card", "E-ZPass", "Mobile Pay"]
        },
        {
            id: "toll-002",
            name: "Harbor Bridge Plaza",
            position: { lat: 37.7955, lng: -122.3937 },
            highway: "I-80 West",
            status: "open",
            waitTime: "~8 min",
            tollRate: 6.00,
            lanes: 8,
            expressLanes: 2,
            acceptedPayment: ["Credit Card", "E-ZPass", "Mobile Pay", "Cash"]
        },
        {
            id: "toll-003",
            name: "Sunset Boulevard Station",
            position: { lat: 37.7749, lng: -122.4194 },
            highway: "US-101 South",
            status: "open",
            waitTime: "~3 min",
            tollRate: 3.50,
            lanes: 6,
            expressLanes: 2,
            acceptedPayment: ["Credit Card", "E-ZPass", "Mobile Pay"]
        }
    ],
    
    constructionZones: [
        {
            id: "construction-001",
            name: "I-95 North Expansion",
            position: { lat: 37.8299, lng: -122.4683 },
            startDate: "2024-01-15",
            endDate: "2024-06-30",
            status: "active",
            speedLimit: 45,
            lanesReduced: 2,
            description: "Lane expansion from 6 to 8 lanes",
            crewSize: 45,
            safetyRating: 4.5,
            precautions: ["Reduced speed", "Daytime work only", "Weekend closures"]
        },
        {
            id: "construction-002",
            name: "Bridge Maintenance",
            position: { lat: 37.8055, lng: -122.4037 },
            startDate: "2024-03-01",
            endDate: "2024-04-15",
            status: "active",
            speedLimit: 35,
            lanesReduced: 1,
            description: "Structural repairs and resurfacing",
            crewSize: 20,
            safetyRating: 4.8,
            precautions: ["Single lane closure", "Night work", "Detour available"]
        }
    ],
    
    hazards: [
        {
            id: "hazard-001",
            type: "accident",
            position: { lat: 37.8249, lng: -122.4733 },
            reportedTime: "2024-03-10T14:30:00",
            severity: "moderate",
            description: "Multi-vehicle accident, left lane blocked",
            estimatedClearTime: "30 min",
            respondingUnits: ["Fire", "Police", "EMS"]
        },
        {
            id: "hazard-002",
            type: "debris",
            position: { lat: 37.7899, lng: -122.4094 },
            reportedTime: "2024-03-10T15:00:00",
            severity: "low",
            description: "Debris on right shoulder",
            estimatedClearTime: "15 min",
            respondingUnits: ["Highway Patrol"]
        }
    ],
    
    weatherAlerts: [
        {
            id: "weather-001",
            position: { lat: 37.8049, lng: -122.4194 },
            type: "fog",
            severity: "advisory",
            description: "Dense fog advisory until 6 PM",
            visibility: "0.5 mile",
            affectedArea: "Bay Bridge to Golden Gate",
            recommendations: ["Reduce speed", "Use low beams", "Increase following distance"]
        }
    ],
    
    cameras: [
        {
            id: "camera-001",
            name: "North Entry Camera",
            position: { lat: 37.8299, lng: -122.4783 },
            status: "active",
            streamUrl: "https://example.com/stream1",
            lastUpdated: "2024-03-10T15:15:00"
        },
        {
            id: "camera-002",
            name: "Bridge Apex Camera",
            position: { lat: 37.8199, lng: -122.4783 },
            status: "active",
            streamUrl: "https://example.com/stream2",
            lastUpdated: "2024-03-10T15:15:00"
        },
        {
            id: "camera-003",
            name: "South Exit Camera",
            position: { lat: 37.8099, lng: -122.4683 },
            status: "maintenance",
            streamUrl: null,
            lastUpdated: "2024-03-10T14:00:00"
        }
    ],
    
    sensors: [
        {
            id: "sensor-001",
            type: "traffic",
            position: { lat: 37.8259, lng: -122.4753 },
            currentSpeed: 58,
            averageSpeed: 62,
            volume: 2450,
            occupancy: 32
        },
        {
            id: "sensor-002",
            type: "traffic",
            position: { lat: 37.8159, lng: -122.4713 },
            currentSpeed: 45,
            averageSpeed: 55,
            volume: 3200,
            occupancy: 58
        },
        {
            id: "sensor-003",
            type: "airQuality",
            position: { lat: 37.8209, lng: -122.4693 },
            aqi: 42,
            pm25: 12,
            status: "good"
        }
    ]
};

// Global variables
let map;
let markers = [];
let infoWindow;
let scannerActive = false;
let videoStream = null;

// Initialize the application
function initApp() {
    initMap();
    loadAllMarkers();
    setupQRScanner();
}

// Initialize Google Map
function initMap() {
    // Default center (San Francisco Bay Area)
    const defaultCenter = { lat: 37.8199, lng: -122.4783 };
    
    map = new google.maps.Map(document.getElementById('map'), {
        center: defaultCenter,
        zoom: 12,
        styles: [
            {
                featureType: "all",
                elementType: "geometry",
                stylers: [{ color: "#1a1a2e" }]
            },
            {
                featureType: "road",
                elementType: "geometry.stroke",
                stylers: [{ color: "#00d4ff" }]
            },
            {
                featureType: "road",
                elementType: "geometry.fill",
                stylers: [{ color: "#0a0a1a" }]
            },
            {
                featureType: "water",
                elementType: "geometry.fill",
                stylers: [{ color: "#0a1628" }]
            }
        ],
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true
    });
    
    infoWindow = new google.maps.InfoWindow();
}

// Load all markers on the map
function loadAllMarkers() {
    // Clear existing markers
    markers.forEach(marker => marker.setMap(null));
    markers = [];
    
    // Add toll plaza markers
    demoDataset.tollPlazas.forEach(plaza => {
        const marker = new google.maps.Marker({
            position: plaza.position,
            map: map,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: '#00ff88',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
                scale: 10
            },
            title: plaza.name
        });
        
        marker.addListener('click', () => showTollDetails(plaza));
        markers.push(marker);
    });
    
    // Add construction zone markers
    demoDataset.constructionZones.forEach(zone => {
        const marker = new google.maps.Marker({
            position: zone.position,
            map: map,
            icon: {
                path: google.maps.SymbolPath.TRIANGLE,
                fillColor: '#ffc800',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
                scale: 12
            },
            title: zone.name
        });
        
        marker.addListener('click', () => showConstructionDetails(zone));
        markers.push(marker);
    });
    
    // Add hazard markers
    demoDataset.hazards.forEach(hazard => {
        const marker = new google.maps.Marker({
            position: hazard.position,
            map: map,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: hazard.severity === 'moderate' ? '#ffc800' : '#ff4444',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
                scale: 10
            },
            title: hazard.description
        });
        
        marker.addListener('click', () => showHazardDetails(hazard));
        markers.push(marker);
    });
    
    // Add weather alert markers
    demoDataset.weatherAlerts.forEach(alert => {
        const marker = new google.maps.Marker({
            position: alert.position,
            map: map,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: '#00d4ff',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
                scale: 10
            },
            title: alert.description
        });
        
        marker.addListener('click', () => showWeatherDetails(alert));
        markers.push(marker);
    });
    
    // Add camera markers
    demoDataset.cameras.forEach(camera => {
        const marker = new google.maps.Marker({
            position: camera.position,
            map: map,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: '#a855f7',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
                scale: 8
            },
            title: camera.name
        });
        
        marker.addListener('click', () => showCameraDetails(camera));
        markers.push(marker);
    });
}

// Show toll plaza details
function showTollDetails(plaza) {
    const content = `
        <div style="padding: 15px; min-width: 250px;">
            <h4 style="margin-bottom: 10px; color: #00ff88;">${plaza.name}</h4>
            <p><strong>Highway:</strong> ${plaza.highway}</p>
            <p><strong>Status:</strong> <span class="status-badge status-good">${plaza.status}</span></p>
            <p><strong>Wait Time:</strong> ${plaza.waitTime}</p>
            <p><strong>Toll Rate:</strong> $${plaza.tollRate.toFixed(2)}</p>
            <p><strong>Lanes:</strong> ${plaza.lanes} total (${plaza.expressLanes} express)</p>
            <p><strong>Payment:</strong> ${plaza.acceptedPayment.join(', ')}</p>
        </div>
    `;
    
    infoWindow.setContent(content);
    infoWindow.setPosition(plaza.position);
    infoWindow.open(map);
}

// Show construction zone details
function showConstructionDetails(zone) {
    const content = `
        <div style="padding: 15px; min-width: 250px;">
            <h4 style="margin-bottom: 10px; color: #ffc800;">${zone.name}</h4>
            <p><strong>Status:</strong> <span class="status-badge status-warning">${zone.status}</span></p>
            <p><strong>Speed Limit:</strong> ${zone.speedLimit} MPH</p>
            <p><strong>Lanes Reduced:</strong> ${zone.lanesReduced}</p>
            <p><strong>Crew Size:</strong> ${zone.crewSize}</p>
            <p><strong>Description:</strong> ${zone.description}</p>
            <p><strong>Safety Rating:</strong> ${zone.safetyRating}/5</p>
            <p><strong>Precautions:</strong></p>
            <ul style="margin-left: 20px;">
                ${zone.precautions.map(p => `<li>${p}</li>`).join('')}
            </ul>
        </div>
    `;
    
    infoWindow.setContent(content);
    infoWindow.setPosition(zone.position);
    infoWindow.open(map);
}

// Show hazard details
function showHazardDetails(hazard) {
    const severityClass = hazard.severity === 'moderate' ? 'status-warning' : 'status-danger';
    
    const content = `
        <div style="padding: 15px; min-width: 250px;">
            <h4 style="margin-bottom: 10px; color: #ff4444;">Alert: ${hazard.type.toUpperCase()}</h4>
            <p><strong>Severity:</strong> <span class="status-badge ${severityClass}">${hazard.severity}</span></p>
            <p><strong>Description:</strong> ${hazard.description}</p>
            <p><strong>Est. Clear Time:</strong> ${hazard.estimatedClearTime}</p>
            <p><strong>Responding:</strong> ${hazard.respondingUnits.join(', ')}</p>
        </div>
    `;
    
    infoWindow.setContent(content);
    infoWindow.setPosition(hazard.position);
    infoWindow.open(map);
}

// Show weather alert details
function showWeatherDetails(alert) {
    const content = `
        <div style="padding: 15px; min-width: 250px;">
            <h4 style="margin-bottom: 10px; color: #00d4ff;">${alert.type.toUpperCase()} Alert</h4>
            <p><strong>Severity:</strong> ${alert.severity}</p>
            <p><strong>Visibility:</strong> ${alert.visibility}</p>
            <p><strong>Affected Area:</strong> ${alert.affectedArea}</p>
            <p><strong>Recommendations:</strong></p>
            <ul style="margin-left: 20px;">
                ${alert.recommendations.map(r => `<li>${r}</li>`).join('')}
            </ul>
        </div>
    `;
    
    infoWindow.setContent(content);
    infoWindow.setPosition(alert.position);
    infoWindow.open(map);
}

// Show camera details
function showCameraDetails(camera) {
    const statusClass = camera.status === 'active' ? 'status-good' : 'status-warning';
    
    const content = `
        <div style="padding: 15px; min-width: 250px;">
            <h4 style="margin-bottom: 10px; color: #a855f7;">${camera.name}</h4>
            <p><strong>Status:</strong> <span class="status-badge ${statusClass}">${camera.status}</span></p>
            <p><strong>Last Updated:</strong> ${new Date(camera.lastUpdated).toLocaleString()}</p>
            ${camera.streamUrl ? `<p><a href="${camera.streamUrl}" target="_blank" style="color: #00d4ff;">View Live Stream</a></p>` : '<p>Stream unavailable</p>'}
        </div>
    `;
    
    infoWindow.setContent(content);
    infoWindow.setPosition(camera.position);
    infoWindow.open(map);
}

// QR Scanner functionality
function setupQRScanner() {
    const video = document.getElementById('qr-video');
    const statusEl = document.getElementById('scan-status');
    
    // Simulate QR code detection for demo
    setInterval(() => {
        if (scannerActive) {
            // Randomly simulate detection for demo purposes
            if (Math.random() < 0.1) {
                const tollIds = demoDataset.tollPlazas.map(p => p.id);
                const detectedId = tollIds[Math.floor(Math.random() * tollIds.length)];
                handleQRDetection(detectedId);
            }
        }
    }, 2000);
    
    // Check for QR scanner support
    if ('mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices) {
        console.log('QR Scanner supported');
    } else {
        statusEl.textContent = 'Camera not available - Demo mode';
        statusEl.className = 'scan-status warning';
    }
}

// Start/stop QR scanner
function toggleScanner() {
    const video = document.getElementById('qr-video');
    const statusEl = document.getElementById('scan-status');
    
    if (scannerActive) {
        // Stop scanner
        scannerActive = false;
        if (videoStream) {
            videoStream.getTracks().forEach(track => track.stop());
            videoStream = null;
        }
        statusEl.textContent = 'Scanner paused';
        statusEl.className = 'scan-status';
    } else {
        // Start scanner
        scannerActive = true;
        statusEl.textContent = 'Scanning for toll codes...';
        statusEl.className = 'scan-status scanning';
        
        // Request camera access (demo mode - will show error if no camera)
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
                .then(stream => {
                    videoStream = stream;
                    video.srcObject = stream;
                })
                .catch(err => {
                    console.log('Camera access denied - running in demo mode');
                    statusEl.textContent = 'Demo Mode - Simulating scans';
                });
        }
    }
}

// Handle QR code detection
function handleQRDetection(tollId) {
    const toll = demoDataset.tollPlazas.find(p => p.id === tollId);
    const statusEl = document.getElementById('scan-status');
    
    if (toll) {
        statusEl.textContent = `✓ Detected: ${toll.name}`;
        statusEl.className = 'scan-status success';
        
        // Update map to focus on detected toll
        map.setCenter(toll.position);
        map.setZoom(15);
        
        // Update sidebar info
        document.getElementById('toll-name').textContent = toll.name;
        
        // Show details in modal
        setTimeout(() => {
            showTollDetails(toll);
        }, 1000);
    }
}

// Show all data in modal
function showAllData() {
    const modal = document.getElementById('detail-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    
    modalTitle.textContent = 'Highway Data Overview';
    
    let content = `
        <div class="detail-item">
            <div class="detail-label">Active Toll Plazas</div>
            <div class="detail-value">${demoDataset.tollPlazas.filter(t => t.status === 'open').length}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Construction Zones</div>
            <div class="detail-value">${demoDataset.constructionZones.filter(z => z.status === 'active').length} active</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Road Hazards</div>
            <div class="detail-value">${demoDataset.hazards.length} reported</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Weather Alerts</div>
            <div class="detail-value">${demoDataset.weatherAlerts.length} active</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Traffic Cameras</div>
            <div class="detail-value">${demoDataset.cameras.filter(c => c.status === 'active').length} active / ${demoDataset.cameras.length} total</div>
        </div>
    `;
    
    modalContent.innerHTML = content;
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('detail-modal').classList.remove('active');
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initApp);

// Export for external use
window.highwayApp = {
    showAllData,
    toggleScanner,
    closeModal,
    getDataset: () => demoDataset
};
