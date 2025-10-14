"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import WeatherByCity from "@/components/WeatherByCity";

export default function Page() {
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Lab 5 — Public API Interactions</h1>
      <Tabs defaultValue="weather" className="w-full">
        <TabsList>
          <TabsTrigger value="weather">Weather (Anish)</TabsTrigger>
          <TabsTrigger value="countries">Countries (A)</TabsTrigger>
          <TabsTrigger value="quotes">Quotes (B)</TabsTrigger>
          <TabsTrigger value="pokemon">Pokémon (C)</TabsTrigger>
        </TabsList>
        <TabsContent value="weather">
          <WeatherByCity defaultCity="Hyderabad" />
        </TabsContent>
      </Tabs>
    </main>
  );
}
