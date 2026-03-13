'use client'

import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Contact Me
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg">
            Have a question, collaboration idea, or project? Let's connect 🚀
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-8">

            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
              Get in Touch
            </h2>

            <p className="text-gray-600 dark:text-gray-400">
              Feel free to reach out if you want to collaborate on a project,
              ask questions, or just say hello.
            </p>

            {/* Contact Items */}

            <div className="flex items-center gap-4">
              <Mail className="text-blue-600" />
              <span className="text-gray-700 dark:text-gray-300">
                ankitsaha.7221@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-blue-600" />
              <span className="text-gray-700 dark:text-gray-300">
                +91 8777501056
              </span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-blue-600" />
              <span className="text-gray-700 dark:text-gray-300">
                Kolkata, India
              </span>
            </div>

            {/* Social Links */}

            <div className="pt-6 flex gap-6">

              <a
                href="https://github.com/Ankit05092004"
                className="hover:scale-125 transition"
              >
                <Github />
              </a>

              

              <a
                href="https://www.linkedin.com/in/ankit-saha-28916825a/"
                className="hover:scale-125 transition"
              >
                <Linkedin />
              </a>

            </div>

          </div>

          {/* Contact Form */}

          <div className="backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">

            <form className="space-y-6">

              <div>

                <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Message
                </label>

                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>

              </div>

              <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition-transform">
                Send Message
              </Button>

            </form>

          </div>

        </div>

      </div>

    </div>
  )
}