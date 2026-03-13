'use client'

import { Code, BookOpen, Users, Trophy, Laptop } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}

        <div className="text-center mb-20">

          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            About AnkitBlog
          </h1>

          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Learn coding, build real projects, and grow your developer career 🚀
          </p>

        </div>

        {/* Profile Section */}

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">

          {/* Profile Image */}

          <div className="flex justify-center">
            <img
              src="https://avatars.githubusercontent.com/u/152846212?v=4"
              className="rounded-2xl shadow-xl w-[350px] hover:scale-105 transition"
            />
          </div>

          {/* Profile Content */}

          <div>

            <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-200">
              Hi, I'm Ankit 👋
            </h2>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              I'm a developer passionate about teaching coding and helping
              beginners become professional developers. Through this blog and
              my courses, I simplify complex programming concepts and guide
              students step by step.
            </p>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              I have experience in web development, networking, and cloud
              technologies. My goal is to help students build real-world
              projects and land their first tech job.
            </p>

            <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
              View My Courses
            </Button>

          </div>

        </div>

        {/* Course Section */}

        <div className="text-center mb-16">

          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
            My Paid Coding Course
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-400">
            A complete roadmap to become a full-stack developer.
          </p>

        </div>

        {/* Course Features */}

        <div className="grid md:grid-cols-3 gap-8 mb-20">

          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow hover:shadow-xl transition">

            <Code className="text-blue-600 mb-4" size={32} />

            <h3 className="text-xl font-bold mb-2">
              Real Projects
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Build real-world projects like blogs, dashboards, and full-stack apps.
            </p>

          </div>

          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow hover:shadow-xl transition">

            <BookOpen className="text-purple-600 mb-4" size={32} />

            <h3 className="text-xl font-bold mb-2">
              Beginner Friendly
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Step-by-step lessons designed for beginners starting from zero.
            </p>

          </div>

          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow hover:shadow-xl transition">

            <Users className="text-pink-600 mb-4" size={32} />

            <h3 className="text-xl font-bold mb-2">
              Community Support
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Join a community of learners and get help when you are stuck.
            </p>

          </div>

          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow hover:shadow-xl transition">

            <Laptop className="text-green-600 mb-4" size={32} />

            <h3 className="text-xl font-bold mb-2">
              Full Stack Learning
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Learn HTML, CSS, JavaScript, React, Next.js, Node.js and more.
            </p>

          </div>

          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow hover:shadow-xl transition">

            <Trophy className="text-yellow-500 mb-4" size={32} />

            <h3 className="text-xl font-bold mb-2">
              Career Guidance
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              Resume building, interview preparation, and job guidance.
            </p>

          </div>

        </div>

        {/* CTA Section */}

        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12">

          <h2 className="text-3xl font-bold mb-4">
            Start Your Coding Journey Today
          </h2>

          <p className="mb-6 text-lg">
            Join the course and become a developer with hands-on projects.
          </p>

          <Button className="bg-white text-blue-600 hover:bg-gray-100">
            Enroll Now
          </Button>

        </div>

      </div>

    </div>
  )
}