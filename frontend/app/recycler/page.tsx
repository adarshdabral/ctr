"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileMenu } from "@/components/ProfileMenu";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/status-badge";
import {
  Recycle,
  MapPin,
  Package,
  LogOut,
  CheckCircle,
  Play,
  Truck,
  Navigation,
  Inbox,
} from "lucide-react";
import { api, type Booking, type BookingStatus } from "@/lib/api";
import { cn } from "@/lib/utils";

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-4">
        <Inbox className="h-7 w-7 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium text-foreground mb-1">No pickups in queue</p>
      <p className="text-sm text-muted-foreground max-w-xs">
        New pickup requests will appear here
      </p>
    </div>
  );
}

export default function RecyclerDashboard() {
  const router = useRouter();
  const [pickups, setPickups] = useState<Booking[]>([]);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "recycler") {
      router.push("/login");
      return;
    }
    api.get<Booking[]>("/bookings").then((res) => setPickups(res.data)).catch(() => {});
  }, [router]);

  const handleStatusChange = async (id: number, newStatus: BookingStatus) => {
    await api.patch(`/bookings/${id}`, { status: newStatus });
    setPickups((prev) => prev.map((pickup) => (pickup.id === id ? { ...pickup, status: newStatus } : pickup)));
  };

  const pendingCount = pickups.filter((p) => p.status === "pending").length;
  const inProgressCount = pickups.filter((p) => p.status === "accepted").length;
  const completedCount = pickups.filter((p) => p.status === "completed").length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Recycle className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-[15px] font-semibold text-foreground">
                  Connect2Recycle
                </span>
              </Link>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-medium">
                Recycler
              </span>
            </div>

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
              <div className="flex items-center gap-3">
  <ProfileMenu />
</div>
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-50 text-blue-700 text-sm">
                  RC
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Pending", value: pendingCount, color: "text-amber-600" },
            { label: "Accepted", value: inProgressCount, color: "text-blue-600" },
            { label: "Completed", value: completedCount, color: "text-primary" },
          ].map((stat) => (
            <Card key={stat.label} className="border-border">
              <CardContent className="p-4 text-center">
                <p className={cn("text-2xl sm:text-3xl font-semibold tabular-nums", stat.color)}>
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Pickup List */}
          <div className="lg:col-span-2">
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Truck className="h-4 w-4 text-primary" />
                  Pickup Queue
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {pickups.length > 0 ? (
                  <div className="space-y-3">
                    {pickups.map((pickup) => (
                      <div
                        key={pickup.id}
                        className="p-4 rounded-lg border border-border bg-card hover:border-border/80 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start gap-3">
                              <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-foreground truncate">
                                    {pickup.address || pickup.station_name}
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                    <Package className="h-3 w-3" />
                                    {pickup.station_name}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                            <StatusBadge status={pickup.status} />
                            {pickup.status === "pending" && (
                              <Button
                                size="sm"
                                onClick={() => handleStatusChange(pickup.id, "accepted")}
                                className="h-8 px-3 bg-blue-600 hover:bg-blue-700 text-white"
                              >
                                <Play className="h-3.5 w-3.5 mr-1" />
                                Accept
                              </Button>
                            )}
                            {pickup.status === "accepted" && (
                              <Button
                                size="sm"
                                onClick={() => handleStatusChange(pickup.id, "completed")}
                                className="h-8 px-3 bg-primary hover:bg-primary/90 text-primary-foreground"
                              >
                                <CheckCircle className="h-3.5 w-3.5 mr-1" />
                                Complete
                              </Button>
                            )}
                            {pickup.status === "completed" && (
                              <span className="text-xs text-muted-foreground">
                                {new Date(pickup.pickup_date).toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState />
                )}
              </CardContent>
            </Card>
          </div>

          {/* Route Summary */}
          <div className="lg:col-span-1">
            <Card className="border-border h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Navigation className="h-4 w-4 text-primary" />
                  Route Map
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="aspect-[4/3] rounded-lg bg-secondary flex items-center justify-center relative overflow-hidden mb-4">
                  <div className="absolute inset-0 opacity-40">
                    <div className="absolute top-1/4 left-1/4 w-2.5 h-2.5 rounded-full bg-primary" />
                    <div className="absolute top-1/2 left-1/3 w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <div className="absolute top-2/3 left-2/3 w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <div className="absolute top-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                  <div className="text-center z-10">
                    <MapPin className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
                    <p className="text-xs font-medium text-muted-foreground">
                      Map coming soon
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total stops</span>
                    <span className="font-medium text-foreground tabular-nums">
                      {pickups.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Est. distance</span>
                    <span className="font-medium text-foreground tabular-nums">
                      12.4 km
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Est. time</span>
                    <span className="font-medium text-foreground tabular-nums">
                      ~45 min
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
