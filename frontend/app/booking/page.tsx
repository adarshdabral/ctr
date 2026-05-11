"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2, Navigation } from "lucide-react";

type Recycler = {
  id: number;
  name: string;
  distance: number;
};

export default function BookingPage() {
  const router = useRouter();

  const [recyclers, setRecyclers] = useState<Recycler[]>([]);
  const [selectedRecycler, setSelectedRecycler] = useState<number | null>(null);
  const [address, setAddress] = useState("");
  const [userLocation, setUserLocation] = useState({ lat: 0, lng: 0 });

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ================= GET LOCATION ================= */
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setUserLocation({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      });
    });
  }, []);

  /* ================= FETCH RECYCLERS ================= */
  useEffect(() => {
    if (!userLocation.lat) return;

    api
      .get(`/recyclers/nearest?lat=${userLocation.lat}&lng=${userLocation.lng}`)
      .then((res) => {
        setRecyclers(res.data);
        setSelectedRecycler(res.data[0]?.id || null); // auto-select nearest
      })
      .catch(() => setError("Failed to fetch recyclers"));
  }, [userLocation]);

  /* ================= BOOKING ================= */
  const handleBooking = async () => {
    if (!selectedRecycler || !address || !date || !time) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const pickup_date = new Date(`${date}T${time}`);

      await api.post("/bookings", {
        recycler_id: selectedRecycler,
        latitude: userLocation.lat,
        longitude: userLocation.lng,
        address,
        pickup_date,
      });

      router.push("/dashboard");
    } catch (err) {
      setError("Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 max-w-2xl mx-auto space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-xl font-semibold">Book Pickup</h1>
        <p className="text-sm text-muted-foreground">
          Choose recycler, date & time for pickup
        </p>
      </div>

      {/* RECYCLER LIST */}
      <Card>
        <CardContent className="p-4 space-y-2 max-h-[250px] overflow-y-auto">
          {recyclers.map((r, i) => (
            <div
              key={r.id}
              onClick={() => setSelectedRecycler(r.id)}
              className={`p-3 rounded-lg border cursor-pointer transition ${
                selectedRecycler === r.id
                  ? "border-primary bg-primary/5"
                  : "hover:bg-muted"
              }`}
            >
              <div className="flex justify-between">
                <span className="font-medium">{r.name}</span>
                {i === 0 && (
                  <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
                    Nearest
                  </span>
                )}
              </div>

              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Navigation className="h-3 w-3" />
                {r.distance} km
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* ADDRESS */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <label className="text-sm font-medium">Pickup Address</label>
          <Input
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* DATE & TIME */}
      <Card>
        <CardContent className="p-4 grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Select Date</label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Select Time</label>
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* ERROR */}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {/* BUTTON */}
      <Button
        onClick={handleBooking}
        disabled={loading}
        className="w-full"
      >
        {loading ? <Loader2 className="animate-spin h-4 w-4" /> : "Confirm Booking"}
      </Button>

    </div>
  );
}