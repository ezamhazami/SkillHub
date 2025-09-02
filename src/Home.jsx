import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSkill, setCurrentSkill] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  const skills = [
    { name: "Machine Learning", icon: "🤖", color: "bg-purple-500" },
    { name: "Python", icon: "🐍", color: "bg-green-500" },
    { name: "Web Development", icon: "💻", color: "bg-blue-500" },
    { name: "Data Science", icon: "📊", color: "bg-orange-500" },
    { name: "AI Engineering", icon: "🧠", color: "bg-pink-500" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentSkill((prev) => (prev + 1) % skills.length);
        setIsVisible(true);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 via-blue-400 to-blue-600 flex flex-col items-center justify-center px-6">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl">
        <h1 className="pt-30 text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Discover New Skills
        </h1>
        <p className="text-lg md:text-2xl text-white mt-6 leading-relaxed">
          Share knowledge. Learn from others. Grow together for <p className="font-bold">FREE</p>
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row sm:justify-center gap-4">
          <Link to="/Signup">
            <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-md hover:bg-gray-100 transition">
              Get Started
            </button>
          </Link>
          <Link to="/Login">
            <button className="px-8 py-3 bg-blue-700 text-white font-semibold rounded-full shadow-md hover:bg-blue-800 transition">
              Login
            </button>
          </Link>
        </div>
      </div>

      {/* Interactive Section */}
      <div className="bg-white  max-w-6xl mx-auto mt-20 mb-20 px-12 py-12 rounded-2xl shadow-xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center">
          What will you master next?
        </h2>

        {/* Animated Skill Showcase */}
        <div className="flex items-center justify-center mb-10 h-24">
          <div
            className={`flex items-center space-x-6 transition-all duration-300 transform ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div
              className={`${skills[currentSkill].color} w-20 h-20 rounded-full flex items-center justify-center text-3xl transform hover:scale-110 transition-transform shadow-lg`}
            >
              {skills[currentSkill].icon}
            </div>
            <span className="text-3xl font-semibold text-gray-700">
              {skills[currentSkill].name}
            </span>
          </div>
        </div>

        {/* Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {[
            { title: "Learn", desc: "Master new technologies", icon: "📚" },
            { title: "Teach", desc: "Share your expertise", icon: "👨‍🏫" },
            { title: "Connect", desc: "Join a community", icon: "🤝" },
          ].map((card, index) => (
            <div
              key={index}
              className={`p-6 border-2 border-gray-200 rounded-lg cursor-pointer transition-all duration-300 ${
                hoveredCard === index
                  ? "border-blue-400 bg-blue-50 transform scale-105 shadow-lg"
                  : "hover:border-gray-300 hover:shadow-md"
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="text-4xl mb-3">{card.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {card.title}
              </h3>
              <p className="text-gray-600">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-16 text-center mb-10">
          <div className="transform hover:scale-110 transition-transform">
            <div className="text-4xl font-bold text-blue-600">500+</div>
            <div className="text-lg text-gray-600">Courses</div>
          </div>
          <div className="transform hover:scale-110 transition-transform">
            <div className="text-4xl font-bold text-green-600">10K+</div>
            <div className="text-lg text-gray-600">Students</div>
          </div>
          <div className="transform hover:scale-110 transition-transform">
            <div className="text-4xl font-bold text-purple-600">1K+</div>
            <div className="text-lg text-gray-600">Instructors</div>
          </div>
        </div>

        {/* Floating Skills Indicator */}
        <div className="flex justify-center space-x-3 mb-10">
          {skills.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSkill
                  ? "bg-blue-500 scale-125"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        
      </div>
    </div>
  );
}
