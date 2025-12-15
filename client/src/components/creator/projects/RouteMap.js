import React, { useEffect, useState, useCallback } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  DirectionsRenderer,
} from "@react-google-maps/api";
import Button from "@mui/material/Button";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const greeceCenter = {
  lat: 37.98324386328155,
  lng: 23.727170574401352,
};

const greekLabels = [
  "Α", "Β", "Γ", "Δ", "Ε", "Ζ", "Η", "Θ",
  "Ι", "Κ", "Λ", "Μ", "Ν", "Ξ", "Ο", "Π",
  "Ρ", "Σ", "Τ", "Υ", "Φ", "Χ", "Ψ", "Ω",
];

function RouteMap({ routePoints = [], setRoutePoints, editable = false, setRouteCalculated, resetSignal }) {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: "",
  });

  const [map, setMap] = useState(null);
  const [points, setPoints] = useState(routePoints);
  const [directions, setDirections] = useState(null);

  useEffect(() => {
    setPoints(routePoints);
  }, [routePoints]);

  useEffect(() => {
    if (setRoutePoints) setRoutePoints(points);
    if (setRouteCalculated) setRouteCalculated(false);
  }, [points, setRoutePoints, setRouteCalculated]);

  useEffect(() => {
    if (editable) {
      setPoints([]);
      setDirections(null);
      if (setRouteCalculated) setRouteCalculated(false);
    }
  }, [resetSignal, editable, setRouteCalculated]);

  const onLoad = useCallback(
    (mapInstance) => {
      setMap(mapInstance);
      mapInstance.panTo(points.length ? points[0] : greeceCenter);
      mapInstance.setZoom(13);
    },
    [points]
  );

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  useEffect(() => {
    if (!map || !editable) return;

    const listener = map.addListener("rightclick", (e) => {
      const newPoint = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      setPoints((prev) => [...prev, newPoint]);
      setDirections(null);
    });

    return () => {
      window.google.maps.event.removeListener(listener);
    };
  }, [map, editable]);

  const calculateRoute = () => {
    if (points.length < 2) return;

    const origin = points[0];
    const destination = points[points.length - 1];
    const waypoints = points.slice(1, -1).map((p) => ({
      location: p,
      stopover: true,
    }));

    const directionsService = new window.google.maps.DirectionsService();
    directionsService.route(
      {
        origin,
        destination,
        waypoints,
        travelMode: window.google.maps.TravelMode.WALKING,
      },
      (result, status) => {
        if (status === "OK") {
          setDirections(result);
          if (setRouteCalculated) setRouteCalculated(true);
        }
      }
    );
  };

  const clearPoints = () => {
    setPoints([]);
    setDirections(null);
    if (setRouteCalculated) setRouteCalculated(false);
  };

  if (!isLoaded) {
    return <div>Φόρτωση χάρτη...</div>;
  }

  return (
    <div>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={points.length ? points[0] : greeceCenter}
        zoom={13}
        onLoad={onLoad}
        onUnmount={onUnmount}
      >
        {points.map((point, index) => (
          <Marker key={index} position={point} label={greekLabels[index] || `${index + 1}`} />
        ))}
        {directions && <DirectionsRenderer directions={directions} />}
      </GoogleMap>

      {editable && (
        <div style={{ marginTop: 10 }}>
          <Button
            variant="contained"
            onClick={calculateRoute}
            sx={{ backgroundColor: "#2e7d32", "&:hover": { backgroundColor: "#388e3c" } }}
          >
            Υπολογισμος
          </Button>
          <Button
            variant="contained"
            onClick={clearPoints}
            sx={{
              backgroundColor: "#2e7d32",
              "&:hover": { backgroundColor: "#388e3c" },
              marginLeft: 2,
            }}
          >
            Καθαρισμος
          </Button>
        </div>
      )}
    </div>
  );
}

export default RouteMap;