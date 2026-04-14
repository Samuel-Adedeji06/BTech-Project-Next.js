'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from "../store/authStore";

export default function Navbar() {
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();

  const handleLogout = ()=> {
    logout();
    router.push("/login")
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              Brand
            </Link>
          </div>

          {/* Center - Auth Status */}
          <div className="flex items-center gap-4">
            {/* {!isAuthenticated && (
              <>
              {pathname !== "/login" && <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Login</Link>}
              {pathname !== "/register" && <Link href="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Register</Link>}
              </>
            )}

            {isAuthenticated && (
              <>
                <Link href="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-red-700 transition">Dashboard</Link>
                <button onClick={handleLogout} >Logout</button>
              </>
            )} */}


            {/* <span className="text-lg font-semibold text-gray-700">
              {isLoggedIn ? (
                <span className="text-green-600">✓ Logged In</span>
              ) 
              : 
              (
                <span className="text-red-600">✗ Not Logged In</span>
              )
              }
            </span>
            <span className="text-lg font-semibold text-gray-700">NOT LOGGED </span> */}
          </div>

          {/* Right - Navigation Links */}
          <div className="flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-blue-600 hover:text-grey-600 rounded-lg font-medium transition"
                >
                  Register
                </Link>
                <Link
                  href="/login"
                  className="px-4 py-2 bg-green-600 text-grey-700 hover:text-grey-600 rounded-lg font-medium transition"
                >
                  Login
                </Link>
              </>
            ) : (
              <>
                <button
                  onClick={handleLogout} 
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  Logout
                </button>
                {/* <Link
                  href="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Register
                </Link> */}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
