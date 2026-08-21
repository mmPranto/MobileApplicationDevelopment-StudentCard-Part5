import * as Location from "expo-location";
import React from "react";
import { useState } from "react";
import { Button, Text, View } from "react-native";

interface LocationFieldProps {
  onLocationSelect: (city: string) => void; // Callback to send city to parent form
}

export function LocationField({ onLocationSelect }: LocationFieldProps) {
  const [city, setCity] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchLocation = async () => {
    setLoading(true);
    const { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== "granted") {
      setCity("Permission denied");
      setLoading(false);
      return;
    }

    const loc = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const results = await Location.reverseGeocodeAsync({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });

    const detectedCity = results[0]?.city ?? "Unknown";
    setCity(detectedCity);
    onLocationSelect(detectedCity); // Send city up to the parent form
    setLoading(false);
  };

  return (
    <View style={{ marginVertical: 10 }}>
      <Button
        title={loading ? "Fetching..." : "Use My Location"}
        onPress={fetchLocation}
        disabled={loading}
      />
      {city && <Text>Detected city: {city}</Text>}
    </View>
  );
}