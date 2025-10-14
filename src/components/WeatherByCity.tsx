"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function WeatherByCity({ defaultCity = "Hyderabad" }: { defaultCity?: string }) {
  const [city, setCity] = useState(defaultCity);

  const geo = useQuery({
    queryKey: ["geo", city],
    queryFn: async () => {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
      if (!r.ok) throw new Error(`Geocode HTTP ${r.status}`);
      return r.json() as Promise<{ results?: { latitude: number; longitude: number }[] }>;
    },
    enabled: !!city.trim(),
    staleTime: 5 * 60_000,
  });

  const lat = geo.data?.results?.[0]?.latitude;
  const lon = geo.data?.results?.[0]?.longitude;

  const wx = useQuery({
    queryKey: ["wx", lat, lon],
    queryFn: async () => {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m`);
      if (!r.ok) throw new Error(`Forecast HTTP ${r.status}`);
      return r.json();
    },
    enabled: lat != null && lon != null,
    staleTime: 2 * 60_000,
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input value={city} onChange={(e)=>setCity(e.target.value)} placeholder="Enter city (e.g., Hyderabad)" />
        <Button onClick={()=>geo.refetch()} disabled={geo.isFetching}>Check</Button>
      </div>

      {geo.isFetching && <p>Finding coordinates…</p>}
      {"error" in geo && geo.error && <p className="text-red-600">Geocode error</p>}

      {wx.isFetching && <p>Loading weather…</p>}
      {"error" in wx && wx.error && <p className="text-red-600">Weather error</p>}

      {wx.data?.current_weather && (
        <Card className="p-4 space-y-2">
          <h3 className="font-semibold">{city}</h3>
          <p>Lat/Lon: {lat}, {lon}</p>
          <p>Temperature: {wx.data.current_weather.temperature}°C</p>
          <p>Wind: {wx.data.current_weather.windspeed} km/h</p>
          <p className="text-sm opacity-70">Powered by Open-Meteo</p>
        </Card>
      )}
    </div>
  );
}
