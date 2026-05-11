"use client";

import { useEffect, useState } from "react";
import type { Station } from "@/lib/api";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

interface StationMapProps {
  stations: Station[];
  userLocation: { lat: number; lng: number } | null;
  selectedStation?: Station | null;
  onSelectStation?: (station: Station) => void;
  showUserMarker?: boolean;
}

export function StationMap({
  stations,
  userLocation,
  selectedStation,
  onSelectStation,
  showUserMarker,
}: StationMapProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // ✅ Prevent SSR crash
  if (!isClient || !userLocation) {
    return (
      <div className="h-[400px] flex items-center justify-center text-sm text-muted-foreground">
        Loading map...
      </div>
    );
  }

  const center: [number, number] = [userLocation.lat, userLocation.lng];

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom
      className="h-[400px] w-full rounded-lg"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* User Location (optional) */}
      {showUserMarker && (
        <CircleMarker center={center} radius={8} pathOptions={{ color: "#3b82f6" }}>
          <Popup>You are here</Popup>
        </CircleMarker>
      )}

      {/* 📍 Stations */}
      {stations.map((station) => {
        const lat = Number(station.latitude);
        const lng = Number(station.longitude);

        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

        return (
          <CircleMarker
            key={station.id}
            center={[lat, lng]}
            radius={selectedStation?.id === station.id ? 10 : 7}
            pathOptions={{ color: "#16a34a" }}
            eventHandlers={{
              click: () => onSelectStation?.(station),
            }}
          >
            <Popup>
              <div>
                <div className="font-medium">{station.name}</div>
                <div className="text-xs text-muted-foreground">
                  {station.distance ?? 0} km away
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}