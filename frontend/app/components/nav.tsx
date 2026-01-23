"use client";
import { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-solid-svg-icons";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([
    "New booking confirmed",
    "Your guide sent a message",
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => setIsLoggedIn(false);
  const handleLogin = () => setIsLoggedIn(true);

  const toggleNotifications = () => setShowNotifications(!showNotifications);
  const clearNotifications = () => setNotifications([]);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link href="/" className="text-green-600 font-bold text-xl">
          AlgeriaTours
        </Link>

        {/* Links + Notifications */}
        <div className="flex items-center gap-4 relative">
          <Link href="/tours" className="hover:text-green-600">
            Tours
          </Link>
          <Link href="/booking" className="hover:text-green-600">
            My Bookings
          </Link>

          {/* Notification */}
{isLoggedIn && (
  <div className="relative">
    <button
      className="relative p-2 rounded-full hover:bg-gray-100 transition"
      onClick={toggleNotifications}
      style={{ fontSize: "1.5rem" }} // تكبير الأيقونة
    >
      <FontAwesomeIcon icon={faBell} />
      {notifications.length > 0 && (
        <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
          {notifications.length}
        </span>
      )}
    </button>

    {/* Dropdown */}
    {showNotifications && (
      <div className="absolute right-0 mt-2 w-64 bg-white border rounded-md shadow-lg z-50">
        <div className="p-2 font-semibold border-b">Notifications</div>
        <ul>
          {notifications.map((note, i) => (
            <li key={i} className="px-3 py-2 hover:bg-gray-100">
              {note}
            </li>
          ))}
        </ul>
        <button
          className="w-full text-center py-2 text-sm text-red-600 hover:bg-gray-100 border-t"
          onClick={clearNotifications}
        >
          Clear All
        </button>
      </div>
    )}
  </div>
)}


          {/* Login / Sign Up / Logout */}
          {!isLoggedIn ? (
            <>
              <button
                onClick={handleLogin}
                className="px-4 py-2 rounded-full bg-green-600 text-white font-semibold hover:bg-green-700"
              >
                Login
              </button>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-full bg-slate-100 text-green-600 font-semibold hover:bg-slate-200"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
