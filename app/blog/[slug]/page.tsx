import Image from "next/image";
import { notFound } from "next/navigation";

const blogs = [
  {
    title: "Getting Started with Java",
    slug: "getting-started-with-java",
    date: "June 10, 2026",
    author: "Ankit Saha",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    content: (
      <>
        <p>
          Java is one of the most powerful and widely used programming languages.
          It is commonly used for building enterprise applications, Android apps,
          and backend systems.
        </p>

        <h2 className="text-2xl font-semibold mt-6">Why Learn Java?</h2>

        <p>
          Java is platform-independent and follows the principle of
          <strong> Write Once, Run Anywhere.</strong>
        </p>

        <ul className="list-disc pl-6 mt-4">
          <li>Used in enterprise applications</li>
          <li>Strong community support</li>
          <li>Object-oriented programming</li>
          <li>Secure and scalable</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6">Basic Example</h2>

        <pre className="bg-zinc-900 text-white p-4 rounded-lg mt-4 overflow-x-auto">
{`public class HelloWorld {
  public static void main(String[] args) {
    System.out.println("Hello Java");
  }
}`}
        </pre>

        <p className="mt-4">
          Java is still used by companies like Google, Amazon, and Netflix.
        </p>
      </>
    ),
  },

  {
    title: "Python for Data Science",
    slug: "python-for-data-science",
    date: "June 12, 2026",
    author: "Ankit Saha",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
    content: (
      <>
        <p>
          Python is the most popular programming language for Data Science,
          Artificial Intelligence, and Machine Learning.
        </p>

        <h2 className="text-2xl font-semibold mt-6">
          Why Python is Best for Data Science
        </h2>

        <ul className="list-disc pl-6 mt-4">
          <li>Easy to learn syntax</li>
          <li>Huge ecosystem of libraries</li>
          <li>Used in Machine Learning and AI</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6">Popular Libraries</h2>

        <ul className="list-disc pl-6 mt-4">
          <li>NumPy</li>
          <li>Pandas</li>
          <li>Matplotlib</li>
          <li>TensorFlow</li>
          <li>Scikit-Learn</li>
        </ul>

        <pre className="bg-zinc-900 text-white p-4 rounded-lg mt-4 overflow-x-auto">
{`import pandas as pd

data = pd.read_csv("data.csv")
print(data.head())`}
        </pre>

        <p className="mt-4">
          Python is used by companies like Google, Meta, Netflix and NASA.
        </p>
      </>
    ),
  },
  {
  title: "Mastering DSA for Coding Interviews",
  slug: "mastering-dsa",
  date: "June 15, 2026",
  author: "Ankit Saha",
  image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  content: (
    <>
      <p>
        Data Structures and Algorithms (DSA) are essential for cracking
        technical interviews at top tech companies like Google, Amazon, and
        Microsoft.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Important LeetCode Questions
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mt-6">

        {/* Question Card */}
        <a
          href="https://leetcode.com/problems/two-sum/"
          target="_blank"
          className="p-5 rounded-xl border hover:shadow-lg transition bg-white dark:bg-zinc-800"
        >
          <h3 className="font-semibold text-lg">Two Sum</h3>
          <p className="text-sm text-zinc-500 mt-2">
            Use a HashMap to find two numbers that add up to the target.
          </p>
          <span className="inline-block mt-3 text-green-600 text-sm font-medium">
            Easy
          </span>
        </a>

        <a
          href="https://leetcode.com/problems/longest-substring-without-repeating-characters/"
          target="_blank"
          className="p-5 rounded-xl border hover:shadow-lg transition bg-white dark:bg-zinc-800"
        >
          <h3 className="font-semibold text-lg">
            Longest Substring Without Repeating Characters
          </h3>
          <p className="text-sm text-zinc-500 mt-2">
            Sliding window technique to track unique characters.
          </p>
          <span className="inline-block mt-3 text-yellow-600 text-sm font-medium">
            Medium
          </span>
        </a>

        <a
          href="https://leetcode.com/problems/maximum-subarray/"
          target="_blank"
          className="p-5 rounded-xl border hover:shadow-lg transition bg-white dark:bg-zinc-800"
        >
          <h3 className="font-semibold text-lg">Maximum Subarray</h3>
          <p className="text-sm text-zinc-500 mt-2">
            Classic Kadane’s Algorithm problem.
          </p>
          <span className="inline-block mt-3 text-yellow-600 text-sm font-medium">
            Medium
          </span>
        </a>

        <a
          href="https://leetcode.com/problems/merge-two-sorted-lists/"
          target="_blank"
          className="p-5 rounded-xl border hover:shadow-lg transition bg-white dark:bg-zinc-800"
        >
          <h3 className="font-semibold text-lg">Merge Two Sorted Lists</h3>
          <p className="text-sm text-zinc-500 mt-2">
            Linked List manipulation question.
          </p>
          <span className="inline-block mt-3 text-green-600 text-sm font-medium">
            Easy
          </span>
        </a>

      </div>

      <h2 className="text-2xl font-semibold mt-10">
        Recommended Topics to Practice
      </h2>

      <ul className="list-disc pl-6 mt-4">
        <li>Arrays & Hashing</li>
        <li>Two Pointers</li>
        <li>Sliding Window</li>
        <li>Binary Search</li>
        <li>Dynamic Programming</li>
        <li>Graphs & Trees</li>
      </ul>

      <p className="mt-6">
        Practicing these questions regularly will significantly improve your
        problem-solving skills and interview performance.
      </p>
    </>
  ),
},
];

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {

  const { slug } = await params;

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return notFound();
  }

 return (
  <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 py-16 px-6">

    <div className="max-w-4xl mx-auto">

      <div className="relative h-96 mb-8 rounded-xl overflow-hidden">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
        />
      </div>

      <h1 className="text-4xl font-bold mb-4 dark:text-white">
        {blog.title}
      </h1>

      <p className="text-zinc-500 mb-8">
        {blog.date} • {blog.author}
      </p>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        {blog.content}
      </div>

    </div>

  </div>
);
}