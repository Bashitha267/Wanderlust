import React from 'react';
import { Calendar, Users, Star, Clock, MapPin, Camera } from 'lucide-react';

const Tours: React.FC = () => {
  const tourTypes = [
    {
      id: 1,
      name: "Adventure Tours",
      icon: <MapPin size={32} />,
      description: "Thrilling experiences for adrenaline seekers",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 2,
      name: "Cultural Tours",
      icon: <Camera size={32} />,
      description: "Immerse yourself in local traditions",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      name: "Luxury Tours",
      icon: <Star size={32} />,
      description: "Premium experiences with top-tier service",
      color: "from-yellow-500 to-orange-500"
    },
    {
      id: 4,
      name: "Family Tours",
      icon: <Users size={32} />,
      description: "Perfect adventures for the whole family",
      color: "from-green-500 to-teal-500"
    }
  ];

  const featuredTours = [
    {
      id: 1,
      name: "European Grand Tour",
      image: "https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=600",
      duration: "14 Days",
      groupSize: "20 People",
      rating: 4.9,
      reviews: 1247,
      price: "$3,999",
      originalPrice: "$4,999",
      countries: ["France", "Italy", "Spain", "Germany"],
      departure: "Every Saturday",
      description: "Experience the best of Europe with visits to iconic cities, historic landmarks, and cultural treasures.",
      includes: ["Accommodation", "Meals", "Transportation", "Guide", "Activities"]
    },
    {
      id: 2,
      name: "Asian Discovery",
      image: "https://images.pexels.com/photos/1583339/pexels-photo-1583339.jpeg?auto=compress&cs=tinysrgb&w=600",
      duration: "12 Days",
      groupSize: "16 People",
      rating: 4.8,
      reviews: 892,
      price: "$2,799",
      originalPrice: "$3,299",
      countries: ["Thailand", "Vietnam", "Cambodia"],
      departure: "Twice Weekly",
      description: "Discover the mystique of Southeast Asia with ancient temples, bustling markets, and pristine beaches.",
      includes: ["Accommodation", "Meals", "Transportation", "Guide", "Activities"]
    },
    {
      id: 3,
      name: "African Safari Expedition",
      image: "https://images.pexels.com/photos/1670732/pexels-photo-1670732.jpeg?auto=compress&cs=tinysrgb&w=600",
      duration: "10 Days",
      groupSize: "12 People",
      rating: 4.9,
      reviews: 634,
      price: "$4,299",
      originalPrice: "$4,999",
      countries: ["Kenya", "Tanzania"],
      departure: "Monthly",
      description: "Witness the Great Migration and encounter Africa's Big Five in their natural habitat.",
      includes: ["Accommodation", "Meals", "Transportation", "Guide", "Game Drives"]
    }
  ];

  return (
    <section id="tours" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Tour Packages
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully curated tour packages designed to give you 
            the perfect travel experience tailored to your preferences.
          </p>
        </div>

        {/* Tour Types */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {tourTypes.map((type) => (
            <div
              key={type.id}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer"
            >
              <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${type.color} text-white mb-4`}>
                {type.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{type.name}</h3>
              <p className="text-gray-600 text-sm">{type.description}</p>
            </div>
          ))}
        </div>

        {/* Featured Tours */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Featured Tours</h3>
          <div className="grid lg:grid-cols-3 gap-8">
            {featuredTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
              >
                <div className="relative">
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Save ${parseInt(tour.originalPrice.replace('$', '').replace(',', '')) - parseInt(tour.price.replace('$', '').replace(',', ''))}
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-white text-sm font-medium">{tour.rating}</span>
                    <span className="text-white/80 text-sm">({tour.reviews})</span>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{tour.name}</h4>
                  
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={16} />
                      <span>{tour.groupSize}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{tour.departure}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{tour.description}</p>

                  <div className="mb-4">
                    <h5 className="text-sm font-medium text-gray-900 mb-2">Countries:</h5>
                    <div className="flex flex-wrap gap-2">
                      {tour.countries.map((country, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="text-sm font-medium text-gray-900 mb-2">Includes:</h5>
                    <div className="flex flex-wrap gap-2">
                      {tour.includes.slice(0, 3).map((item, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                      {tour.includes.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          +{tour.includes.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">{tour.price}</span>
                      <span className="text-sm text-gray-500 line-through ml-2">{tour.originalPrice}</span>
                      <div className="text-xs text-gray-500">per person</div>
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h3>
          <p className="text-xl mb-8 text-blue-100">
            Let us create a custom tour package just for you
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
            Create Custom Tour
          </button>
        </div>
      </div>
    </section>
  );
};

export default Tours;