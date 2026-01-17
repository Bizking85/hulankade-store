import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Autocomplete } from '@react-google-maps/api';

// ⚠️ IMPORTANT: Replace this with your valid Google Maps API Key
const GOOGLE_MAPS_API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";

const libraries = ['places'];

const containerStyle = {
    width: '100%',
    height: '400px',
    borderRadius: '16px'
};

const defaultCenter = {
    lat: 6.9271,
    lng: 79.8612
}; // Colombo, Sri Lanka

const LocationPicker = ({ onLocationSelect, initialPosition }) => {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: GOOGLE_MAPS_API_KEY,
        libraries: libraries
    });

    // Convert initial array [lat, lng] to object {lat, lng} if present
    const initPos = initialPosition
        ? { lat: initialPosition[0], lng: initialPosition[1] }
        : defaultCenter;

    const [map, setMap] = useState(null);
    const [markerPosition, setMarkerPosition] = useState(initPos);
    const autocompleteRef = useRef(null);

    const onLoad = useCallback(function callback(map) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map) {
        setMap(null);
    }, []);

    const onMapClick = useCallback((e) => {
        const newPos = {
            lat: e.latLng.lat(),
            lng: e.latLng.lng()
        };
        setMarkerPosition(newPos);
        onLocationSelect([newPos.lat, newPos.lng]);
    }, [onLocationSelect]);

    const onPlaceChanged = () => {
        if (autocompleteRef.current !== null) {
            const place = autocompleteRef.current.getPlace();
            if (place.geometry && place.geometry.location) {
                const newPos = {
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng()
                };
                setMarkerPosition(newPos);
                onLocationSelect([newPos.lat, newPos.lng]);
                map.panTo(newPos);
                map.setZoom(15);
            }
        }
    };

    if (!isLoaded) {
        return (
            <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#e2e8f0', borderRadius: '16px', color: '#64748b' }}>
                <div style={{ textAlign: 'center' }}>
                    Loading Google Maps...<br />
                    <small>(Ensure you have set a valid API Key in LocationPicker.jsx)</small>
                </div>
            </div>
        );
    }

    return (
        <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--glass-border)', position: 'relative' }}>

            {/* Search Box Overlay */}
            <div style={{
                position: 'absolute', top: '10px', left: '10px', right: '10px', zIndex: 10,
                display: 'flex', gap: '0.5rem'
            }}>
                <Autocomplete
                    onLoad={(autocomplete) => autocompleteRef.current = autocomplete}
                    onPlaceChanged={onPlaceChanged}
                    style={{ width: '100%' }}
                >
                    <input
                        type="text"
                        placeholder="Search for your location..."
                        style={{
                            width: '400px', maxWidth: '100%',
                            padding: '0.75rem 1rem', borderRadius: '8px', border: 'none',
                            background: 'white', color: 'black',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}
                    />
                </Autocomplete>
            </div>

            <GoogleMap
                mapContainerStyle={containerStyle}
                center={markerPosition}
                zoom={14}
                onLoad={onLoad}
                onUnmount={onUnmount}
                onClick={onMapClick}
                options={{
                    streetViewControl: false,
                    mapTypeControl: false,
                    fullscreenControl: false
                }}
            >
                <Marker position={markerPosition} />
            </GoogleMap>

            <div style={{ padding: '0.5rem', background: 'rgba(255, 255, 255, 0.9)', fontSize: '0.8rem', color: '#333', textAlign: 'center', fontWeight: '500' }}>
                📍 Tap anywhere on map to correct pin location
            </div>
        </div>
    );
};

export default React.memo(LocationPicker);
