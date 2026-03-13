import Image from "next/image";
import Link from "next/link";

const blogs = [
  {
    title: "Getting Started with Java",
    description: "Learn the basics of Java programming and build your first application.",
    slug: "getting-started-with-java",
    date: "June 10, 2026",
    author: "Ankit Saha",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  },
  {
    title: "Python for Data Science",
    description: "Explore how Python is used in data science and machine learning.",
    slug: "python-for-data-science",
    date: "June 12, 2026",
    author: "Ankit Saha",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
  },
  {
    title: "Mastering DSA for Interviews",
    description: "Important data structures and algorithms you must know for coding interviews.",
    slug: "mastering-dsa",
    date: "June 14, 2026",
    author: "Ankit Saha",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 px-6 py-16">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-12 text-center dark:text-white">
          Latest Blogs
        </h1>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {blogs.map((blog, index) => (

            <Link
              key={index}
              href={`/blog/${blog.slug}`}
              className="group"
            >

              <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-zinc-800 hover:-translate-y-2">

                {/* Blog Image */}
                <div className="relative h-56 overflow-hidden">

                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                </div>

                {/* Blog Content */}
                <div className="p-6">

                  <p className="text-sm text-zinc-500 mb-2">
                    {blog.date} • {blog.author}
                  </p>

                  <h2 className="text-xl font-semibold mb-3 dark:text-white group-hover:text-blue-600 transition">
                    {blog.title}
                  </h2>

                  <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                    {blog.description}
                  </p>

                  <span className="text-blue-600 font-medium group-hover:underline">
                    Read More →
                  </span>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </div>
  );
}