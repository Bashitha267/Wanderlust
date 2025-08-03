import React, { useState } from 'react';
import { Code, Server, Palette } from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState('frontend');

  const skillCategories = {
    frontend: {
      icon: <Code size={24} />,
      title: 'Frontend Development',
      skills: [
        { name: 'React', level: 95, description: 'Component-based UI development' },
        { name: 'TypeScript', level: 90, description: 'Type-safe JavaScript development' },
        { name: 'Vue.js', level: 85, description: 'Progressive web applications' },
        { name: 'Tailwind CSS', level: 92, description: 'Utility-first CSS framework' },
        { name: 'Next.js', level: 88, description: 'Full-stack React framework' },
        { name: 'JavaScript ES6+', level: 93, description: 'Modern JavaScript features' },
        { name: 'HTML5 & CSS3', level: 95, description: 'Semantic markup and styling' },
        { name: 'Responsive Design', level: 90, description: 'Mobile-first development' }
      ]
    },
    backend: {
      icon: <Server size={24} />,
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 90, description: 'Server-side JavaScript runtime' },
        { name: 'Express.js', level: 88, description: 'Web application framework' },
        { name: 'MongoDB', level: 85, description: 'NoSQL database management' },
        { name: 'PostgreSQL', level: 82, description: 'Relational database systems' },
        { name: 'REST APIs', level: 92, description: 'RESTful web services' },
        { name: 'GraphQL', level: 78, description: 'Query language for APIs' },
        { name: 'Docker', level: 80, description: 'Containerization technology' },
        { name: 'AWS', level: 75, description: 'Cloud computing services' }
      ]
    },
    design: {
      icon: <Palette size={24} />,
      title: 'Graphic Design',
      skills: [
        { name: 'Adobe Photoshop', level: 92, description: 'Photo editing and manipulation' },
        { name: 'Adobe Illustrator', level: 88, description: 'Vector graphics design' },
        { name: 'Figma', level: 95, description: 'UI/UX design and prototyping' },
        { name: 'Adobe XD', level: 85, description: 'User experience design' },
        { name: 'UI/UX Design', level: 90, description: 'User interface design principles' },
        { name: 'Brand Identity', level: 83, description: 'Logo and brand design' },
        { name: 'Web Design', level: 93, description: 'Modern web design trends' },
        { name: 'Typography', level: 87, description: 'Font selection and arrangement' }
      ]
    }
  };

  const tabs = [
    { id: 'frontend', label: 'Frontend', icon: <Code size={20} /> },
    { id: 'backend', label: 'Backend', icon: <Server size={20} /> },
    { id: 'design', label: 'Design', icon: <Palette size={20} /> }
  ];

  return (
    <section id="skills" className={`py-20 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Skills & Expertise
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            I specialize in modern web technologies and design tools to create 
            exceptional digital experiences.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className={`flex rounded-lg p-1 ${
            darkMode ? 'bg-gray-700' : 'bg-gray-100'
          }`}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg'
                    : darkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Content */}
        <div className="transition-all duration-500">
          {Object.entries(skillCategories).map(([key, category]) => (
            <div
              key={key}
              className={`${activeTab === key ? 'block' : 'hidden'}`}
            >
              <div className="text-center mb-8">
                <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-lg ${
                  darkMode ? 'bg-gray-700 text-violet-400' : 'bg-violet-100 text-violet-700'
                }`}>
                  {category.icon}
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`p-6 rounded-xl transition-all duration-300 hover:shadow-lg ${
                      darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className={`font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {skill.name}
                      </h4>
                      <span className={`text-sm font-medium ${
                        darkMode ? 'text-violet-400' : 'text-violet-600'
                      }`}>
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className={`w-full rounded-full h-2 mb-3 ${
                      darkMode ? 'bg-gray-600' : 'bg-gray-200'
                    }`}>
                      <div
                        className="bg-gradient-to-r from-violet-600 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    
                    <p className={`text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;