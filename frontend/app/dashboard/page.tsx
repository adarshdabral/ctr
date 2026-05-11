"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatsCard } from "@/components/stats-card";
import { StationMap } from "@/components/station-map";
import {
  Recycle,
  ChevronRight,
  LogOut,
  Package,
  Star,
  MapPin,
  Navigation,
} from "lucide-react";
import { api, type Booking, type Station } from "@/lib/api";


export default function IndividualDashboard() {
  const router = useRouter();
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [stations, setStations] = useState<Station[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [userLocation, setUserLocation] = useState({ lat: 40.7128, lng: -74.006 });

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "user") {
      router.push("/login");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {}
    );
  }, [router]);

  useEffect(() => {
    const loadData = async () => {
      const [stationsRes, bookingsRes] = await Promise.all([
        api.get<Station[]>(`/recyclers/nearest?lat=${userLocation.lat}&lng=${userLocation.lng}&limit=5`),
        api.get<Booking[]>("/bookings/user")
      ]);
      setStations(stationsRes.data);
      setSelectedStation(stationsRes.data[0] || null);
      setBookings(bookingsRes.data);
    };
    loadData().catch(() => {});
  }, [userLocation.lat, userLocation.lng]);
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  window.location.href = "/";
};
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex h-14 items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Recycle className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-[15px] font-semibold text-foreground">
                Connect2Recycle
              </span>
            </Link>

            <div className="flex items-center gap-3">
              {/* <Link href="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline text-sm">Logout</span>
                </Button>
              </Link> */}
              <Button
  onClick={handleLogout}
  variant="ghost"
  size="sm"
  className="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
>
  <LogOut className="h-4 w-4" />
  <span className="hidden sm:inline text-sm">Logout</span>
</Button>
              {/* <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary text-sm">
                  U
                </AvatarFallback>
              </Avatar> */}
              <Link href="/profile">
  <Avatar className="h-8 w-8 cursor-pointer hover:opacity-80">
    <AvatarFallback className="bg-primary/10 text-primary text-sm">
      U
    </AvatarFallback>
  </Avatar>
</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-6">
        {/* Greeting */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-foreground">
            Welcome back
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Here&apos;s your recycling overview
          </p>
        </div>

        {/* Primary Action */}
        <Card className="mb-6 border-primary/20 bg-primary/[0.02]">
          <CardContent className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-base font-medium text-foreground">
                    Ready to recycle?
                  </h2>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Schedule a pickup and earn rewards
                  </p>
                </div>
              </div>
              <Link href="/booking">
                <Button className="h-9 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full sm:w-auto">
                  Book Pickup
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <StatsCard
            title="Total Bookings"
            value={bookings.length}
            subtitle="Your requests"
            icon={Recycle}
          />
          <StatsCard
            title="Pending"
            value={bookings.filter((b) => b.status === "pending").length}
            subtitle="Awaiting pickup"
            icon={Navigation}
          />
          <StatsCard
            title="Completed"
            value={bookings.filter((b) => b.status === "completed").length}
            subtitle="Finished pickups"
            icon={Star}
          />
        </div>

        {/* Nearby Stations + Map */}
        <div className="grid lg:grid-cols-5 gap-5 mb-6">
          {/* Stations List */}
          <Card className="border-border lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-foreground">
                  Nearby Stations
                </CardTitle>
                <span className="text-xs text-muted-foreground">
                  {stations.length} found
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-1 max-h-[320px] overflow-y-auto">
                  {stations.map((station, index) => (
                  <button
                    key={station.id}
                    onClick={() => setSelectedStation(station)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedStation?.id === station.id
                        ? "bg-primary/5 border border-primary/20"
                        : "hover:bg-secondary/50 border border-transparent"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                          index === 0
                            ? "bg-primary/10"
                            : "bg-secondary"
                        }`}
                      >
                        <MapPin
                          className={`h-4 w-4 ${
                            index === 0
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground truncate">
                            {station.name}
                          </p>
                          {index === 0 && (
                            <span className="text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                              Nearest
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Navigation className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {station.distance} km
                          </span>
                          <span className="text-muted-foreground/30">|</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Map */}
          <Card className="border-border lg:col-span-3">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-foreground">
                Station Map
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-[320px] rounded-lg overflow-hidden">
                <StationMap
                  stations={stations}
                    userLocation={userLocation}
                    showUserMarker={false}
                  selectedStation={selectedStation}
                  onSelectStation={setSelectedStation}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Bookings */}
        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-foreground">
              Recent Bookings
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {bookings.length > 0 ? (
              <div className="space-y-1">
                {bookings.map((booking, index) => (
                  <div
                    key={booking.id}
                    className={`flex items-center gap-3 py-3 ${
                      index < bookings.length - 1
                        ? "border-b border-border"
                        : ""
                    }`}
                  >
                    <div
                      className="h-9 w-9 rounded-lg flex items-center justify-center shrink-0 bg-primary/10"
                    >
                      <Recycle className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">
                        {booking.station_name}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-xs text-muted-foreground">{booking.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground py-4">No bookings yet</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
