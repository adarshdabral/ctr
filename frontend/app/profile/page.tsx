"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

type Profile = {
  name: string;
  email: string;
  role: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get<Profile>("/auth/profile")
      .then((res) => {
        setProfile(res.data);
        setName(res.data.name);
        setEmail(res.data.email);
      })
      .catch(() => router.push("/login"));
  }, [router]);

const handleUpdate = async () => {
  setLoading(true);
  try {
    const { data } = await api.put<Profile>("/auth/profile", { name, email });
    setProfile(data);

    const role = localStorage.getItem("role");
    if (role === "admin") router.push("/admin");
    else if (role === "recycler") router.push("/recycler");
    else router.push("/dashboard");

  } catch (err: any) {
    alert(err?.response?.data?.message || "Update failed");
  } finally {
    setLoading(false);
  }
};

  const handleLogout = async () => {
  try {
    await api.post("/auth/logout");
  } catch {}

  localStorage.removeItem("token");
  localStorage.removeItem("role");

  router.push("/");
};

  return (
    <main className="mx-auto max-w-xl p-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="text-sm text-muted-foreground">Role: {profile?.role || "-"}</div>
          <div className="flex gap-2">
            <Button onClick={handleUpdate} disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
