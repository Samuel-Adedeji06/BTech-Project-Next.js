"use client" 
import Link from "next/link"
import React, { useEffect } from 'react'
import { useAuthStore } from './store/authStore';


const page = () => {
  const {isAuthenticated} = useAuthStore;
  const { hydrate } = useAuthStore();

  useEffect(()=> {
    hydrate()
  }, []);
  return (
    
    <div className="flex flex-col justify-center items-center h-screen p-4 gap-8">
      <h1
        className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-red-400 to-orange-500">
        WELCOME 
    </h1>
      <p>{isAuthenticated ? "Logged In" : "Not Logged In"}</p>

      {/* {!isAuthenticated ? (
        <>
          <Link href="/login">Login</Link>
          <br />
          <Link href="/register">Register</Link>
        </>
      ) : (
        <Link href="/dashboard">Dashboard</Link>
      )} */}
      
    </div>
    
  )
}

export default page