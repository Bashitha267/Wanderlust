import React from 'react';
import { Star, MapPin, Clock, Users } from 'lucide-react';

const Destinations: React.FC = () => {
  const destinations = [
    {
      id: 1,
      name: "Santorini, Greece",
      image: "https://images.pexels.com/photos/161901/santorini-travel-holidays-vacation-161901.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.9,
      reviews: 2847,
      duration: "7 Days",
      groupSize: "12 People",
      price: "$2,499",
      description: "Experience the magic of Santorini with its iconic blue-domed churches, stunning sunsets, and crystal-clear waters.",
      highlights: ["Sunset in Oia", "Wine Tasting", "Volcanic Beach", "Traditional Villages"]
    },
    {
      id: 2,
      name: "Bali, Indonesia",
      image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.8,
      reviews: 3521,
      duration: "10 Days",
      groupSize: "15 People",
      price: "$1,899",
      description: "Discover the Island of Gods with its lush rice terraces, ancient temples, and vibrant culture.",
      highlights: ["Ubud Rice Terraces", "Temple Tours", "Beach Relaxation", "Cultural Shows"]
    },
    {
      id: 3,
      name: "Machu Picchu, Peru",
      image: "https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.9,
      reviews: 1923,
      duration: "8 Days",
      groupSize: "10 People",
      price: "$2,199",
      description: "Journey to the ancient Incan citadel and explore one of the New Seven Wonders of the World.",
      highlights: ["Machu Picchu Tour", "Sacred Valley", "Inca Trail", "Local Markets"]
    },
    {
      id: 4,
      name: "Tokyo, Japan",
      image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.7,
      reviews: 4156,
      duration: "6 Days",
      groupSize: "8 People",
      price: "$2,799",
      description: "Immerse yourself in the perfect blend of traditional culture and cutting-edge technology.",
      highlights: ["Cherry Blossoms", "Temple Visits", "Sushi Experience", "Modern Districts"]
    },
    {
      id: 5,
      name: "Safari Kenya",
      image: "https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.8,
      reviews: 2634,
      duration: "9 Days",
      groupSize: "12 People",
      price: "$3,299",
      description: "Witness the Great Migration and encounter Africa's Big Five in their natural habitat.",
      highlights: ["Big Five Safari", "Masai Mara", "Cultural Village", "Hot Air Balloon"]
    },
    {
      id: 6,
      name: "Iceland Adventure",
      image: "https://images.pexels.com/photos/1433052/pexels-photo-1433052.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4.9,
      reviews: 1876,
      duration: "8 Days",
      groupSize: "14 People",
      price: "$2,899",
      description: "Explore the land of fire and ice with its dramatic landscapes, geysers, and Northern Lights.",
      highlights: ["Northern Lights", "Blue Lagoon", "Golden Circle", "Glacier Hiking"]
    }
  ];

  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Popular Destinations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most sought-after destinations, each offering unique experiences 
            and unforgettable memories that will last a lifetime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-2xl font-bold text-blue-600">{destination.price}</span>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star className="text-yellow-400 fill-current" size={16} />
                  <span className="text-white text-sm font-medium">{destination.rating}</span>
                  <span className="text-white/80 text-sm">({destination.reviews})</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {destination.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {destination.description}
                </p>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{destination.groupSize}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Highlights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {destination.highlights.slice(0, 3).map((highlight, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                    {destination.highlights.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{destination.highlights.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105">
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;