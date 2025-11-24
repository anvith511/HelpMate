import React from 'react';
import { LatLng } from 'react-native-leaflet';
import { WebView } from 'react-native-webview';

interface ExampleMapProps {
  initialLocation?: LatLng;
  markers?: Array<{
    id: string;
    position: LatLng;
    title?: string;
    description?: string;
  }>;
  onLocationPress?: (location: LatLng) => void;
  onMarkerPress?: (markerId: string) => void;
}

export function ExampleMap({ 
  markers = [], 
  onLocationPress, 
  onMarkerPress 
}: ExampleMapProps) {
  // Default to Bangalore, India coordinates
  const defaultLocation = { lat: 12.9716, lng: 77.5946 };
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <style>
        body { margin: 0; padding: 0; }
        #map { height: 100vh; width: 100vw; }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        const map = L.map('map').setView([${defaultLocation.lat}, ${defaultLocation.lng}], 13);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // Add markers
        const markers = ${JSON.stringify(markers)};
        markers.forEach(markerData => {
          const marker = L.marker([markerData.position.lat, markerData.position.lng])
            .addTo(map);
          
          if (markerData.title || markerData.description) {
            marker.bindPopup(\`
              <div>
                \${markerData.title ? \`<strong>\${markerData.title}</strong><br>\` : ''}
                \${markerData.description || ''}
              </div>
            \`);
          }
          
          marker.on('click', () => {
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'markerPress',
              markerId: markerData.id
            }));
          });
        });

        // Handle map clicks
        map.on('click', (e) => {
          const { lat, lng } = e.latlng;
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'locationPress',
            location: { lat, lng }
          }));
        });
      </script>
    </body>
    </html>
  `;

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      
      if (data.type === 'locationPress' && onLocationPress) {
        onLocationPress(data.location);
      } else if (data.type === 'markerPress' && onMarkerPress) {
        onMarkerPress(data.markerId);
      }
    } catch (error) {
      console.error('Error parsing message from WebView:', error);
    }
  };

  return (
    <WebView
      style={{ flex: 1 }}
      source={{ html: htmlContent }}
      onMessage={handleMessage}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
    />
  );
}