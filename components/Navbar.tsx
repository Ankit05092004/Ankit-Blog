'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-btn'
import { Github, Twitter, Youtube, Facebook,Linkedin } from "lucide-react"
import { usePathname } from 'next/navigation'

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ]

  return (

    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-110 transition-transform duration-300"
          >
            AnkitBlog
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="relative text-gray-700 dark:text-gray-300 font-medium hover:text-blue-600 dark:hover:text-blue-400 group"
              >
                {link.name}

                {/* Hover underline */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>

              </Link>
            ))}

            {/* Buttons */}
            <div className="flex items-center space-x-3 ml-4">

              <Link href="/login">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-blue-500 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                >
                  Login
                </Button>
              </Link>

              <Link href="/signup">
                <Button className="rounded-full px-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition-transform">
                  Sign Up
                </Button>
              </Link>

              <ThemeToggle />

            </div>

          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >

              <svg
                className="w-6 h-6 text-gray-700 dark:text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >

                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}

              </svg>

            </button>

          </div>

        </div>

      </div>

      {/* Mobile Menu */}
      {isOpen && (

        <div className="md:hidden bg-white dark:bg-gray-900 border-t shadow-lg animate-in slide-in-from-top duration-300">

          <div className="px-4 py-4 space-y-4">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                {link.name}
              </Link>
            ))}

            {/* Buttons */}
            <div className="flex gap-3 pt-2">

              <Link href="/login" className="flex-1">
                <Button variant="outline" className="w-full rounded-full">
                  Login
                </Button>
              </Link>

              <Link href="/signup" className="flex-1">
                <Button className="w-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
                  Sign Up
                </Button>
              </Link>

            </div>

            {/* Theme Toggle */}
            <div className="pt-3 flex justify-center">
              <ThemeToggle />
            </div>

            {/* Social Icons */}
            <div className="pt-5 border-t border-gray-200 dark:border-gray-700">

              <p className="text-center text-sm text-gray-500 mb-3">
                Follow Us
              </p>

              <div className="flex justify-center space-x-6">

                <a
                  href="https://github.com/Ankit05092004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-300 hover:scale-125"
                >
                  <Github size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/ankit-saha-28916825a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-300 hover:scale-125"
                >
                  <Linkedin size={20} />
                </a>

                


              </div>

            </div>

          </div>

        </div>

      )}

    </nav>
  )
}