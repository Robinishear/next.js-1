"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; 


export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 shadow-2xl">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold">
          <Link href="/">MyApp</Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-6 text-lg">
          <li>
            <Link href="/HomePage">Home</Link>
          </li>
          <li>
            <Link href="/ProductsPage">Products</Link>
          </li>
          <li>
            <Link href="/dashboard">Dashboard</Link>
          </li>

          {!isLoggedIn ? (
            <>
              <li>
                <Link href="/login">login</Link>
              </li>
             
            </>
          ) : (
            <li>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="bg-red-600 px-3 py-1 rounded-lg hover:bg-red-700"
              >
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="flex flex-col space-y-4 mt-4 md:hidden text-lg">
          <li>
            <Link href="/HomePage" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li>
            <Link href="/ProductsPage" onClick={() => setMenuOpen(false)}>Products</Link>
          </li>
          <li>
            <Link href="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
          </li>

          {!isLoggedIn ? (
            <>
              <li>
                <Link href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              </li>
           
            </>
          ) : (
            <li>
              <button
                onClick={() => {
                  setIsLoggedIn(false);
                  setMenuOpen(false);
                }}
                className="bg-red-600 px-3 py-1 rounded-lg hover:bg-red-700"
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
}
