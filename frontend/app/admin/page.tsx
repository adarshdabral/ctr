// "use client";

// import { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { StatusBadge } from "@/components/status-badge";
// import { StatsCard } from "@/components/stats-card";
// import {
//   Recycle,
//   Users,
//   Truck,
//   TrendingUp,
//   LogOut,
//   LayoutDashboard,
//   Package,
//   Settings,
//   ChevronLeft,
//   ChevronRight,
//   Menu,
//   BarChart3,
//   Scale,
//   X,
// } from "lucide-react";
// import { api, type Booking } from "@/lib/api";
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { cn } from "@/lib/utils";

// const sidebarItems = [
//   { icon: LayoutDashboard, label: "Dashboard", href: "/admin", active: true },
//   { icon: Users, label: "Users", href: "#" },
//   { icon: Truck, label: "Pickups", href: "#" },
//   { icon: Package, label: "Waste Types", href: "#" },
//   { icon: BarChart3, label: "Reports", href: "#" },
//   { icon: Settings, label: "Settings", href: "#" },
// ];

// export default function AdminDashboard() {
//   const router = useRouter();
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [bookings, setBookings] = useState<Booking[]>([]);

//   useEffect(() => {
//     const role = localStorage.getItem("role");
//     if (role !== "admin") {
//       router.push("/login");
//       return;
//     }
//     api.get<Booking[]>("/bookings").then((res) => setBookings(res.data)).catch(() => {});
//   }, [router]);

//   const stats = useMemo(() => {
//     const pending = bookings.filter((b) => b.status === "pending").length;
//     const accepted = bookings.filter((b) => b.status === "accepted").length;
//     const completed = bookings.filter((b) => b.status === "completed").length;
//     return { total: bookings.length, pending, accepted, completed };
//   }, [bookings]);

//   return (
//     <div className="min-h-screen bg-background flex">
//       {/* Desktop Sidebar */}
//       <aside
//         className={cn(
//           "hidden lg:flex flex-col border-r border-border bg-card fixed h-full z-40 transition-all duration-200",
//           sidebarOpen ? "w-56" : "w-16"
//         )}
//       >
//         <div className="flex h-14 items-center justify-between px-4 border-b border-border">
//           <Link href="/" className="flex items-center gap-2">
//             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shrink-0">
//               <Recycle className="h-4 w-4 text-primary-foreground" />
//             </div>
//             {sidebarOpen && (
//               <span className="text-[15px] font-semibold text-foreground">Admin</span>
//             )}
//           </Link>
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="h-7 w-7"
//           >
//             {sidebarOpen ? (
//               <ChevronLeft className="h-4 w-4" />
//             ) : (
//               <ChevronRight className="h-4 w-4" />
//             )}
//           </Button>
//         </div>

//         <nav className="flex-1 p-3 space-y-1">
//           {sidebarItems.map((item) => (
//             <Link
//               key={item.label}
//               href={item.href}
//               className={cn(
//                 "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
//                 item.active
//                   ? "bg-primary text-primary-foreground"
//                   : "text-muted-foreground hover:bg-secondary hover:text-foreground"
//               )}
//             >
//               <item.icon className="h-4 w-4 shrink-0" />
//               {sidebarOpen && <span>{item.label}</span>}
//             </Link>
//           ))}
//         </nav>

//         <div className="p-3 border-t border-border">
//           <Link
//             href="/login"
//             className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
//           >
//             <LogOut className="h-4 w-4 shrink-0" />
//             {sidebarOpen && <span>Logout</span>}
//           </Link>
//         </div>
//       </aside>

//       {/* Mobile Header */}
//       <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 border-b border-border bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80">
//         <div className="flex h-full items-center justify-between px-5">
//           <div className="flex items-center gap-2.5">
//             <Button
//               variant="ghost"
//               size="icon"
//               className="h-8 w-8 -ml-2"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             >
//               <Menu className="h-5 w-5" />
//             </Button>
//             <Link href="/" className="flex items-center gap-2">
//               <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
//                 <Recycle className="h-3.5 w-3.5 text-primary-foreground" />
//               </div>
//               <span className="text-sm font-semibold text-foreground">Admin</span>
//             </Link>
//           </div>
//           <Avatar className="h-8 w-8">
//             <AvatarFallback className="bg-primary/10 text-primary text-sm">
//               AD
//             </AvatarFallback>
//           </Avatar>
//         </div>
//       </header>

//       {/* Mobile Menu Overlay */}
//       {mobileMenuOpen && (
//         <>
//           <div
//             className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
//             onClick={() => setMobileMenuOpen(false)}
//           />
//           <aside className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-56 bg-card border-r border-border">
//             <div className="flex h-14 items-center justify-between px-4 border-b border-border">
//               <Link href="/" className="flex items-center gap-2">
//                 <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
//                   <Recycle className="h-4 w-4 text-primary-foreground" />
//                 </div>
//                 <span className="text-[15px] font-semibold text-foreground">Admin</span>
//               </Link>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-7 w-7"
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 <X className="h-4 w-4" />
//               </Button>
//             </div>
//             <nav className="p-3 space-y-1">
//               {sidebarItems.map((item) => (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   onClick={() => setMobileMenuOpen(false)}
//                   className={cn(
//                     "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
//                     item.active
//                       ? "bg-primary text-primary-foreground"
//                       : "text-muted-foreground hover:bg-secondary hover:text-foreground"
//                   )}
//                 >
//                   <item.icon className="h-4 w-4" />
//                   <span>{item.label}</span>
//                 </Link>
//               ))}
//             </nav>
//           </aside>
//         </>
//       )}

//       {/* Main Content */}
//       <main
//         className={cn(
//           "flex-1 transition-all duration-200 pt-14 lg:pt-0",
//           sidebarOpen ? "lg:ml-56" : "lg:ml-16"
//         )}
//       >
//         <div className="p-5 lg:p-6">
//           {/* Header */}
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
//               <p className="text-sm text-muted-foreground mt-0.5">
//                 Platform overview
//               </p>
//             </div>
//             <Avatar className="hidden lg:flex h-9 w-9">
//               <AvatarFallback className="bg-primary/10 text-primary text-sm">
//                 AD
//               </AvatarFallback>
//             </Avatar>
//           </div>

//           {/* Stats Grid */}
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//             <StatsCard
//               title="Total Bookings"
//               value={stats.total.toLocaleString()}
//               icon={Users}
//             />
//             <StatsCard
//               title="Pending"
//               value={stats.pending.toLocaleString()}
//               icon={Truck}
//             />
//             <StatsCard
//               title="Accepted"
//               value={stats.accepted.toString()}
//               icon={Scale}
//             />
//             <StatsCard
//               title="Completed"
//               value={stats.completed.toString()}
//               icon={TrendingUp}
//             />
//           </div>

//           {/* Charts */}
//           <div className="grid lg:grid-cols-2 gap-5 mb-6">
//             <Card className="border-border">
//               <CardHeader className="pb-2">
//                 <CardTitle className="text-sm font-medium text-foreground">
//                   Pickup Trends
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="pt-0">
//                 <div className="h-56">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <LineChart data={[]}>
//                       <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
//                       <XAxis
//                         dataKey="month"
//                         tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
//                         axisLine={false}
//                         tickLine={false}
//                       />
//                       <YAxis
//                         tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
//                         axisLine={false}
//                         tickLine={false}
//                         width={32}
//                       />
//                       <Tooltip
//                         contentStyle={{
//                           backgroundColor: "var(--card)",
//                           border: "1px solid var(--border)",
//                           borderRadius: "8px",
//                           fontSize: "12px",
//                         }}
//                       />
//                       <Line
//                         type="monotone"
//                         dataKey="value"
//                         stroke="var(--primary)"
//                         strokeWidth={2}
//                         dot={false}
//                         activeDot={{ r: 4, fill: "var(--primary)" }}
//                       />
//                     </LineChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="border-border">
//               <CardHeader className="pb-2">
//                 <CardTitle className="text-sm font-medium text-foreground">
//                   Waste Collection (tons)
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="pt-0">
//                 <div className="h-56">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={[]}>
//                       <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
//                       <XAxis
//                         dataKey="month"
//                         tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
//                         axisLine={false}
//                         tickLine={false}
//                       />
//                       <YAxis
//                         tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
//                         axisLine={false}
//                         tickLine={false}
//                         width={32}
//                       />
//                       <Tooltip
//                         contentStyle={{
//                           backgroundColor: "var(--card)",
//                           border: "1px solid var(--border)",
//                           borderRadius: "8px",
//                           fontSize: "12px",
//                         }}
//                       />
//                       <Bar dataKey="value" fill="var(--primary)" radius={[3, 3, 0, 0]} />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Tables */}
//           <div className="grid lg:grid-cols-2 gap-5">
//             {/* Recent Bookings */}
//             <Card className="border-border">
//               <CardHeader className="pb-3">
//                 <CardTitle className="text-sm font-medium text-foreground">
//                   Recent Bookings
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="pt-0">
//                 <div className="space-y-1">
//                   {bookings.slice(0, 5).map((booking, index) => (
//                     <div
//                       key={booking.id}
//                       className={cn(
//                         "flex items-center gap-3 py-3",
//                         index < 4 && "border-b border-border"
//                       )}
//                     >
//                       <Avatar className="h-8 w-8">
//                         <AvatarFallback className="bg-secondary text-muted-foreground text-xs">
//                           B{booking.id}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div className="flex-1 min-w-0">
//                         <p className="text-sm font-medium text-foreground truncate">
//                           {booking.station_name}
//                         </p>
//                         <p className="text-xs text-muted-foreground truncate">
//                           {booking.address}
//                         </p>
//                       </div>
//                       <div className="text-right shrink-0">
//                         <StatusBadge status={booking.status} />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Recent Pickups */}
//             <Card className="border-border">
//               <CardHeader className="pb-3">
//                 <CardTitle className="text-sm font-medium text-foreground">
//                   Recent Pickups
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="pt-0">
//                 <div className="space-y-1">
//                   {bookings.slice(0, 5).map((pickup, index) => (
//                     <div
//                       key={pickup.id}
//                       className={cn(
//                         "flex items-center gap-3 py-3",
//                         index < 4 && "border-b border-border"
//                       )}
//                     >
//                       <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
//                         <Package className="h-4 w-4 text-muted-foreground" />
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className="text-sm font-medium text-foreground truncate">
//                           {pickup.station_name}
//                         </p>
//                         <p className="text-xs text-muted-foreground truncate">
//                           {pickup.address}
//                         </p>
//                       </div>
//                       <div className="text-right shrink-0">
//                         <StatusBadge status={pickup.status} />
//                         <p className="text-xs text-muted-foreground mt-1">
//                           {new Date(pickup.pickup_date).toLocaleString()}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogOut, Users, Recycle, PackageCheck } from "lucide-react";

type Stats = {
  totalUsers: number;
  totalRecyclers: number;
  totalBookings: number;
  pending: number;
  completed: number;
};

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

type Booking = {
  id: number;
  user_name: string;
  recycler_name: string | null;
  status: string;
  address: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      router.push("/login");
      return;
    }

    const loadData = async () => {
      try {
        const { data } = await api.get("/admin/overview");
        setStats(data.stats);
        setUsers(data.users);
        setBookings(data.bookings);
      } catch {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}
    localStorage.clear();
    router.push("/");
  };

  // 🔍 Search + Filter
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const filteredBookings = bookings.filter((b) => {
    if (filter === "pending") return b.status === "pending";
    if (filter === "completed") return b.status === "completed";
    return true;
  });

  if (loading) return <p className="p-6">Loading admin dashboard...</p>;

  return (
    <div className="min-h-screen bg-background">

      {/* 🔹 HEADER */}
      <header className="border-b bg-background px-6 py-3 flex justify-between items-center">
        <h1 className="font-semibold text-lg">Connect2Recycle Admin</h1>

        <Button
          variant="ghost"
          onClick={handleLogout}
          className="flex items-center gap-2"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </header>

      <main className="p-6 space-y-6">

        {/* 🔹 STATS */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatCard title="Users" value={stats?.totalUsers} icon={<Users />} />
          <StatCard title="Recyclers" value={stats?.totalRecyclers} icon={<Recycle />} />
          <StatCard title="Bookings" value={stats?.totalBookings} icon={<PackageCheck />} />
          <StatCard title="Pending" value={stats?.pending} color="yellow" />
          <StatCard title="Completed" value={stats?.completed} color="green" />
        </div>

        {/* 🔹 SEARCH + FILTER */}
        <div className="flex flex-col md:flex-row gap-3">
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border rounded-md px-3 py-2"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Bookings</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* 🔹 USERS */}
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {filteredUsers.map((u) => (
                <div
                  key={u.id}
                  className="flex justify-between border-b py-2 text-sm"
                >
                  <span>{u.name}</span>
                  <span>{u.email}</span>
                  <span className="capitalize text-primary">{u.role}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 🔹 BOOKINGS */}
        <Card>
          <CardHeader>
            <CardTitle>Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {filteredBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex justify-between border-b py-2 text-sm"
                >
                  <span>{b.user_name}</span>
                  <span>{b.recycler_name || "Unassigned"}</span>
                  <StatusBadge status={b.status} />
                  <span className="truncate max-w-[150px]">{b.address}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </main>
    </div>
  );
}

function StatCard({ title, value, icon, color }: any) {
  return (
    <Card>
      <CardContent className="p-4 text-center">
        <div className="flex justify-center mb-1">{icon}</div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className={`text-xl font-semibold ${color === "green" ? "text-green-600" : color === "yellow" ? "text-yellow-600" : ""}`}>
          {value}
        </p>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const color =
    status === "pending"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  return (
    <span className={`px-2 py-1 text-xs rounded ${color}`}>
      {status}
    </span>
  );
}