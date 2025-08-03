import React from 'react';
import { Award, Users, Globe, Heart, Shield, Clock } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { number: "15+", label: "Years of Experience", icon: <Clock size={24} /> },
    { number: "50K+", label: "Happy Travelers", icon: <Users size={24} /> },
    { number: "150+", label: "Destinations", icon: <Globe size={24} /> },
    { number: "98%", label: "Satisfaction Rate", icon: <Heart size={24} /> }
  ];

  const values = [
    {
      icon: <Shield size={32} />,
      title: "Safety First",
      description: "Your safety is our top priority. We maintain the highest safety standards and work with certified local partners.",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <Heart size={32} />,
      title: "Authentic Experiences",
      description: "We believe in creating genuine connections with local cultures and providing authentic travel experiences.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <Award size={32} />,
      title: "Expert Guides",
      description: "Our experienced local guides share their knowledge and passion to make your journey truly memorable.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Users size={32} />,
      title: "Small Groups",
      description: "We keep our group sizes small to ensure personalized attention and a more intimate travel experience.",
      color: "from-blue-500 to-purple-500"
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "With 20+ years in the travel industry, Sarah founded Wanderlust to share her passion for authentic travel experiences."
    },
    {
      name: "Michael Chen",
      role: "Head of Operations",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Michael ensures every detail of your journey is perfectly planned and executed with precision and care."
    },
    {
      name: "Emma Rodriguez",
      role: "Travel Experience Designer",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Emma crafts unique itineraries that blend adventure, culture, and relaxation for unforgettable experiences."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Wanderlust
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            For over 15 years, we've been crafting extraordinary travel experiences that connect 
            people with the world's most beautiful destinations and diverse cultures.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-4">
              Wanderlust was born from a simple belief: travel has the power to transform lives, 
              broaden perspectives, and create lasting memories. What started as a small family 
              business has grown into a trusted travel partner for thousands of adventurers worldwide.
            </p>
            <p className="text-gray-600 mb-4">
              We specialize in creating authentic, immersive experiences that go beyond typical 
              tourist attractions. Our carefully curated tours are designed to connect you with 
              local cultures, hidden gems, and breathtaking landscapes that will leave you with 
              stories to tell for a lifetime.
            </p>
            <p className="text-gray-600">
              Every journey we craft is infused with our passion for discovery, our commitment 
              to sustainable tourism, and our dedication to providing exceptional service that 
              exceeds your expectations.
            </p>
          </div>
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/1591056/pexels-photo-1591056.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Travel team planning" 
              className="rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
              <div className="text-sm text-gray-600">Years of Excellence</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-12 text-center">Our Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${value.color} text-white mb-4`}>
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-12 text-center">Meet Our Team</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-blue-100">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            To inspire and enable meaningful travel experiences that create lasting memories, 
            foster cultural understanding, and contribute positively to the communities we visit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;