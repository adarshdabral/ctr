// Mock data for the Connect2Recycle app

export const mockUser = {
  id: "1",
  name: "Alex Johnson",
  email: "alex@example.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  role: "individual" as const,
  stats: {
    wasteRecycled: 127.5,
    co2Saved: 89.2,
    pointsEarned: 3420,
  },
};

export const mockPickups = [
  {
    id: "1",
    address: "123 Green Street, Eco City",
    wasteType: "Plastic",
    status: "pending" as const,
    date: "2024-01-15",
    weight: "5.2 kg",
  },
  {
    id: "2",
    address: "456 Recycle Avenue, Greenville",
    wasteType: "E-Waste",
    status: "in-progress" as const,
    date: "2024-01-14",
    weight: "12.8 kg",
  },
  {
    id: "3",
    address: "789 Sustainability Blvd, Nature Town",
    wasteType: "Paper",
    status: "completed" as const,
    date: "2024-01-13",
    weight: "8.4 kg",
  },
  {
    id: "4",
    address: "321 Earth Lane, Bio City",
    wasteType: "Glass",
    status: "completed" as const,
    date: "2024-01-12",
    weight: "6.1 kg",
  },
  {
    id: "5",
    address: "654 Clean Road, Eco Park",
    wasteType: "Metal",
    status: "pending" as const,
    date: "2024-01-11",
    weight: "15.3 kg",
  },
];

export const mockAdminStats = {
  totalUsers: 12458,
  totalPickups: 45892,
  totalWasteRecycled: 892.4,
  activeRecyclers: 234,
};

export const mockChartData = [
  { month: "Jan", pickups: 3200, waste: 45.2 },
  { month: "Feb", pickups: 3800, waste: 52.1 },
  { month: "Mar", pickups: 4100, waste: 58.4 },
  { month: "Apr", pickups: 4600, waste: 67.2 },
  { month: "May", pickups: 5200, waste: 78.9 },
  { month: "Jun", pickups: 5800, waste: 89.4 },
];

export const mockRecentUsers = [
  { id: "1", name: "Sarah Chen", email: "sarah@example.com", pickups: 24, joined: "2024-01-10" },
  { id: "2", name: "Michael Brown", email: "michael@example.com", pickups: 18, joined: "2024-01-09" },
  { id: "3", name: "Emily Davis", email: "emily@example.com", pickups: 32, joined: "2024-01-08" },
  { id: "4", name: "James Wilson", email: "james@example.com", pickups: 15, joined: "2024-01-07" },
  { id: "5", name: "Lisa Martinez", email: "lisa@example.com", pickups: 27, joined: "2024-01-06" },
];

export const mockActivity = [
  { id: "1", type: "pickup", description: "Plastic pickup completed", date: "2 hours ago", points: 150 },
  { id: "2", type: "reward", description: "Redeemed eco-friendly water bottle", date: "1 day ago", points: -500 },
  { id: "3", type: "pickup", description: "E-waste pickup completed", date: "3 days ago", points: 320 },
  { id: "4", type: "bonus", description: "Weekly streak bonus!", date: "5 days ago", points: 100 },
];

export const wasteTypes = ["Plastic", "Paper", "Glass", "Metal", "E-Waste", "Organic"] as const;

export type WasteType = typeof wasteTypes[number];
export type PickupStatus = "pending" | "in-progress" | "completed";
export type UserRole = "individual" | "recycler" | "admin";

// Mock user location (city center)
export const mockUserLocation = {
  lat: 40.7128,
  lng: -74.006,
};

// Mock recycling stations with coordinates
export const mockStations = [
  {
    id: "1",
    name: "EcoHub Central",
    address: "123 Green Street",
    lat: 40.7148,
    lng: -74.008,
    distance: 0.3,
    wasteTypes: ["Plastic", "Paper", "Glass"] as WasteType[],
    hours: "8am - 8pm",
    rating: 4.8,
  },
  {
    id: "2",
    name: "GreenCycle Station",
    address: "456 Recycle Ave",
    lat: 40.7108,
    lng: -74.012,
    distance: 0.7,
    wasteTypes: ["E-Waste", "Metal", "Plastic"] as WasteType[],
    hours: "9am - 6pm",
    rating: 4.5,
  },
  {
    id: "3",
    name: "Urban Reclaim",
    address: "789 Sustainability Blvd",
    lat: 40.7180,
    lng: -73.998,
    distance: 1.2,
    wasteTypes: ["Organic", "Paper", "Glass"] as WasteType[],
    hours: "7am - 9pm",
    rating: 4.9,
  },
  {
    id: "4",
    name: "CleanTech Depot",
    address: "321 Earth Lane",
    lat: 40.7058,
    lng: -74.015,
    distance: 1.8,
    wasteTypes: ["E-Waste", "Metal"] as WasteType[],
    hours: "10am - 7pm",
    rating: 4.3,
  },
  {
    id: "5",
    name: "Nature&apos;s Return",
    address: "654 Bio Road",
    lat: 40.7200,
    lng: -74.020,
    distance: 2.4,
    wasteTypes: ["Organic", "Paper", "Plastic", "Glass"] as WasteType[],
    hours: "8am - 6pm",
    rating: 4.7,
  },
];

export type Station = typeof mockStations[number];
