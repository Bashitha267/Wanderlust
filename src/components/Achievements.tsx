import React from 'react';
import { Award, Trophy, Star, Users, Calendar, Target } from 'lucide-react';

interface AchievementsProps {
  darkMode: boolean;
}

const Achievements: React.FC<AchievementsProps> = ({ darkMode }) => {
  const achievements = [
    {
      id: 1,
      title: "AWS Certified Developer",
      description: "Amazon Web Services certification for cloud development and deployment expertise.",
      date: "2024",
      icon: <Award size={32} />,
      category: "Certification",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 2,
      title: "Best Web Developer Award",
      description: "Recognized as the best web developer at TechCorp Annual Awards for innovative solutions.",
      date: "2023",
      icon: <Trophy size={32} />,
      category: "Award",
      color: "from-yellow-500 to-orange-500"
    },
    {
      id: 3,
      title: "Google Analytics Certified",
      description: "Proficiency in web analytics, data analysis, and digital marketing insights.",
      date: "2023",
      icon: <Target size={32} />,
      category: "Certification",
      color: "from-green-500 to-teal-500"
    },
    {
      id: 4,
      title: "React Professional Certification",
      description: "Advanced React.js certification covering hooks, context API, and performance optimization.",
      date: "2023",
      icon: <Star size={32} />,
      category: "Certification",
      color: "from-blue-500 to-indigo-500"
    },
    {
      id: 5,
      title: "Team Leadership Excellence",
      description: "Successfully led a team of 8 developers on a major e-commerce platform project.",
      date: "2022",
      icon: <Users size={32} />,
      category: "Leadership",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 6,
      title: "Hackathon Winner",
      description: "First place in the 2022 Innovation Hackathon for developing a sustainable tech solution.",
      date: "2022",
      icon: <Calendar size={32} />,
      category: "Competition",
      color: "from-pink-500 to-rose-500"
    }
  ];

  const stats = [
    { number: "50+", label: "Projects Completed", icon: <Target size={24} /> },
    { number: "5", label: "Years Experience", icon: <Calendar size={24} /> },
    { number: "20+", label: "Happy Clients", icon: <Users size={24} /> },
    { number: "8", label: "Certifications", icon: <Award size={24} /> }
  ];

  return (
    <section id="achievements" className={`py-20 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Achievements & Recognition
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            A showcase of milestones, certifications, and recognition that reflect 
            my commitment to excellence in web development and design.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } shadow-lg`}
            >
              <div className={`inline-flex p-3 rounded-lg mb-4 ${
                darkMode ? 'bg-violet-900 text-violet-400' : 'bg-violet-100 text-violet-600'
              }`}>
                {stat.icon}
              </div>
              <div className={`text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent`}>
                {stat.number}
              </div>
              <div className={`text-sm font-medium ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } shadow-lg relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                <div className={`w-full h-full bg-gradient-to-br ${achievement.color} rounded-bl-full`}></div>
              </div>
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-lg mb-4 bg-gradient-to-r ${achievement.color}`}>
                  <div className="text-white">
                    {achievement.icon}
                  </div>
                </div>

                <div className="flex justify-between items-start mb-3">
                  <h3 className={`text-xl font-semibold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {achievement.title}
                  </h3>
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                    darkMode 
                      ? 'bg-gray-700 text-gray-300' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {achievement.date}
                  </span>
                </div>

                <p className={`text-sm mb-4 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {achievement.description}
                </p>

                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                  darkMode 
                    ? 'bg-violet-900 text-violet-300' 
                    : 'bg-violet-100 text-violet-700'
                }`}>
                  {achievement.category}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className={`inline-block p-8 rounded-2xl ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          } shadow-xl`}>
            <h3 className={`text-2xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Ready to Work Together?
            </h3>
            <p className={`text-lg mb-6 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Let's create something amazing together.
            </p>
            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-violet-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-violet-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;