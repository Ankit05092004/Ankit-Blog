'use client'

import Navbar from "@/components/Navbar";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Rocket, Layers, Code, DollarSign, BookOpen, BarChart2 } from "lucide-react";

export default function Home() {

  const words = ["Java", "Python", "Data Science", "ML"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">

      <Navbar />

      {/* Background Image */}
      <div className="absolute inset-0 -z-10">

        <Image
          src="https://t3.ftcdn.net/jpg/02/35/09/74/360_F_235097419_oW8XQTFySkHTSvGsbRSn61VBRz5mxv1b.jpg"
          alt="Coding Background"
          fill
          priority
          className="object-cover opacity-60 dark:opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-purple-900/40"></div>

      </div>


      {/* Hero Section */}
      <section className="relative py-28 md:py-36">

        <div className="container mx-auto relative z-10 text-center">

          <header>

            <h2 className="text-5xl md:text-6xl font-bold text-white">

              Learn
              <span className="text-blue-400 mx-3 transition-all duration-500">
                {words[index]}
              </span>

              <span className="animate-pulse">|</span>

            </h2>

          </header>

        </div>

      </section>
      {/* Courses Section */}

<section className="max-w-7xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold text-center mb-12 dark:text-white">
    Explore Learning Paths
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

    {/* Card 1 */}
    <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">

      <div className="relative h-64">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLkNu6MhNMOu02871w6Xp2Lf2A9NiDtDyseA&s"
          alt="Web Development"
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6 bg-white dark:bg-zinc-800 flex-grow">

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Web Development
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400">
          Learn HTML, CSS, JavaScript and modern frameworks to build responsive websites and web applications.
        </p>

      </div>

    </div>


    {/* Card 2 */}
    <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">

      <div className="relative h-64">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0CmBHYg-l4XOrI0V2bNf5MyWPRQhCTqp-2Q&s"
          alt="Data Science"
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6 bg-white dark:bg-zinc-800 flex-grow">

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Data Science & AI
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400">
          Master Python, data analysis, machine learning and artificial intelligence with hands-on projects.
        </p>

      </div>

    </div>


    {/* Card 3 */}
    <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">

      <div className="relative h-64">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf109wdEPscuwcq-K6Ir__feBLc1gFMnNMDA&s"
          alt="DSA"
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6 bg-white dark:bg-zinc-800 flex-grow">

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Data Structures & Algorithms
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400">
          Learn DSA and crack interviews at top companies like Google and Microsoft.
        </p>

      </div>

    </div>

  </div>

</section>
<section className="py-20 px-6 bg-gradient-to-br from-zinc-50 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800 relative">

  <div className="max-w-7xl mx-auto">

    <p className="text-lg font-semibold text-zinc-600 dark:text-zinc-400 mb-3">
      Courses
    </p>

    <h2 className="text-3xl lg:text-4xl font-bold dark:text-white mb-14">
      Master Coding with Our Core Offerings
    </h2>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {/* Card */}
      <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-white/40 dark:bg-zinc-900/40 backdrop-blur-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-6 group-hover:scale-110 transition">
          <Rocket className="w-7 h-7 text-blue-600" />
        </div>

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Beginner-Friendly
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Step-by-step courses designed for absolute beginners to kickstart their coding journey.
        </p>

      </div>


      {/* Card */}
      <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-white/40 dark:bg-zinc-900/40 backdrop-blur-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900 mb-6 group-hover:scale-110 transition">
          <Layers className="w-7 h-7 text-purple-600" />
        </div>

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Advanced Concepts
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Deep dive into advanced topics and frameworks to level up your skills.
        </p>

      </div>


      {/* Card */}
      <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-white/40 dark:bg-zinc-900/40 backdrop-blur-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 mb-6 group-hover:scale-110 transition">
          <Code className="w-7 h-7 text-green-600" />
        </div>

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Real-World Projects
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Learn by building real-world projects and gain hands-on experience.
        </p>

      </div>


      {/* Card */}
      <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-white/40 dark:bg-zinc-900/40 backdrop-blur-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900 mb-6 group-hover:scale-110 transition">
          <DollarSign className="w-7 h-7 text-yellow-600" />
        </div>

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Affordable Pricing
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Access premium courses at prices tailored for students and professionals.
        </p>

      </div>


      {/* Card */}
      <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-white/40 dark:bg-zinc-900/40 backdrop-blur-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-pink-100 dark:bg-pink-900 mb-6 group-hover:scale-110 transition">
          <BookOpen className="w-7 h-7 text-pink-600" />
        </div>

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Comprehensive Resources
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Gain access to templates, documentation and code snippets.
        </p>

      </div>


      {/* Card */}
      <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-white/40 dark:bg-zinc-900/40 backdrop-blur-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900 mb-6 group-hover:scale-110 transition">
          <BarChart2 className="w-7 h-7 text-indigo-600" />
        </div>

        <h3 className="text-xl font-semibold mb-2 dark:text-white">
          Industry Insights
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Stay updated with the latest trends and insights from the tech industry.
        </p>

      </div>

    </div>

  </div>

</section>

    </div>
    
  );
}