"use client";

import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== "undefined" && error?.response?.status === 401) {
      localStorage.removeItem("role");
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export type UserRole = "user" | "recycler" | "admin";
export type BookingStatus = "pending" | "accepted" | "completed";

export type Station = {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance: number;
};

export type Booking = {
  id: number;
  station_id: number;
  station_name: string;
  status: BookingStatus;
  pickup_date: string;
  address: string;
  latitude: number;
  longitude: number;
};
