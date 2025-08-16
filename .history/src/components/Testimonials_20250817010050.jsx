// components/Testimonials.tsx
import { Play, Star } from "lucide-react";

const testimonials = [
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/clients/client1.jpg",
  },
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/clients/client2.jpg",
  },
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/clients/client3.jpg",
  },
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/clients/client4.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-r from-pink-50 to-green-50 py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            What Our Clients Have To Say About Us
          </h2>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Take A Look At Our Simple And Straightforward Process To Hire Software
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {testimonials.map((client, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {/* Image with Play Button Overlay */}
              <div className="relative">
                <img
                  src={client.image}
                  alt={client.name}
                  className="w-full h-64 object-cover"
                />
                <button className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:scale-105 transition">
                    <Play className="w-7 h-7 text-white" />
                  </div>
                </button>
              </div>

              {/* Text Info */}
              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-900 text-lg">{client.name}</h3>
                <p className="text-gray-500 text-sm">{client.role}</p>

                {/* Rating */}
                <div className="flex justify-center mt-2 space-x-1">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 text-green-500 fill-green-500"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
