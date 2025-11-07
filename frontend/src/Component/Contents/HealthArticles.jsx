import React from "react";
import { FaHeartbeat, FaBrain, FaLeaf, FaChild, FaSun } from "react-icons/fa";

export default function HealthArticles() {
  const articles = [
    {
      title: "10 Tips for a Healthy Lifestyle",
      description:
        "Discover simple ways to maintain a balanced diet, stay active, and improve your daily routine for better long-term health.",
      category: "General Health",
      icon: <FaHeartbeat className="text-red-500 text-3xl" />,
    },
    {
      title: "Preventing Heart Disease: What You Should Know",
      description:
        "Learn how small lifestyle changes—like diet, exercise, and regular checkups—can reduce your risk of heart problems.",
      category: "Heart Health",
      icon: <FaHeartbeat className="text-pink-500 text-3xl" />,
    },
    {
      title: "Understanding Anxiety and Depression",
      description:
        "Mental health is as important as physical health. Here are some tips for managing anxiety and improving emotional wellness.",
      category: "Mental Health",
      icon: <FaBrain className="text-purple-500 text-3xl" />,
    },
    {
      title: "Superfoods You Should Add to Your Diet",
      description:
        "Boost your nutrition with superfoods like spinach, almonds, oats, and berries — packed with vitamins and antioxidants.",
      category: "Nutrition & Fitness",
      icon: <FaLeaf className="text-green-500 text-3xl" />,
    },
    {
      title: "Prenatal Care: What Every Mother Should Know",
      description:
        "Healthy pregnancy begins with proper nutrition, regular medical checkups, and understanding body changes.",
      category: "Women’s Health",
      icon: <FaChild className="text-rose-500 text-3xl" />,
    },
    {
      title: "Winter Health Tips: Fighting Flu and Cold",
      description:
        "Keep your immune system strong during cold months by eating warm foods, staying hydrated, and getting flu shots.",
      category: "Seasonal Health",
      icon: <FaSun className="text-yellow-500 text-3xl" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 pt-20">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-800">
        🩺 Health & Wellness Articles
      </h1>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col items-center text-center border border-blue-100"
          >
            <div className="mb-3">{article.icon}</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {article.title}
            </h2>
            <p className="text-gray-600 text-sm mb-4">{article.description}</p>
            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {article.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
