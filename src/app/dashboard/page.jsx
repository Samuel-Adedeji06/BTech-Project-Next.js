"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/authStore";
import api from "../../../utils/api";
import React from 'react'

const page = () => {
  const { isAuthenticated, isHydrated, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isHydrated) return;
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, isHydrated]);

  // const getProfile = async () => {
  //   const res = await api.get("/users/profile");
  //   console.log(res.data);
  // };

  
  return (
    <div className="flex flex-col justify-center items-center h-screen p-4 gap-8">
      <h1
        className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-red-400 to-orange-500">
        WELCOME HOME
      </h1>
      {/* <button onClick={getProfile}>Get Profile</button> */}

      <button
        onClick={() => {
          logout();
          router.push("/login");
        }}
      >
        Logout
      </button>
    </div>
  )
}

export default page