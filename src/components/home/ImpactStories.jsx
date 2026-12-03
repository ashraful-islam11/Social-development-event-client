
import React from 'react';
import { MapPin, Globe } from 'lucide-react';

const ImpactStories = () => {
  const stories = [
    // Local Initiatives (Bangladesh - Group Focused)
    {
      title: "Winter Warmth & Clothing Drive",
      category: "Local Relief",
      location: "Mirpur, Dhaka",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Community Urban River Cleanup",
      category: "Environmental",
      location: "Buriganga Dhaka",
      image: "https://earth5r.org/wp-content/uploads/2025/08/How-Community-Led-River-Guardians-are-Reclaiming-Urban-Waterways-CSR-ESG-EARTH5R-NGO-MUMBAI-2.png",
    },
    {
      title: "Mass Tree Plantation Drive",
      category: "Green Initiative",
      location: "Gazipur, Bangladesh",
      image: "https://www.aiub.edu/Files/Uploads/webp/treeplantationdrive14.webp",
    },
    // Global Initiatives (International - Team Focused)
    {
      title: "Emergency Food & Medical Aid",
      category: "Relief",
      location: "Gaza, Palestine",
      image: "https://media.istockphoto.com/id/1498170916/photo/a-couple-is-taking-a-bag-of-food-at-the-food-and-clothes-bank.jpg?s=1024x1024&w=is&k=20&c=ASXbBbzgxFx83RgmjnQoHssc6zTlPZlhZgSnKJhOPQ0=",
    },
    {
      title: "Learning Support for Displaced Youth",
      category: "Education",
      location: "Border Regions, Middle East",
      image: "https://images.unsplash.com/photo-1610500796385-3ffc1ae2f046?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
    {
      title: "Community Mobile Medical Camp",
      category: "Health",
      location: "Nairobi, Kenya",
      image: "https://images.unsplash.com/photo-1551191003-9262a720b971?q=80&w=824&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase mb-4">
            <Globe className="w-3.5 h-3.5" />
            <span>Impact Stories</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Global Reach, Local Roots
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Highlighting transformative stories from local neighborhoods to international relief missions across the globe.
          </p>
        </div>

        {/* 6-Card Grid (Strictly Static) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {stories.map((story, index) => (
            <div
              key={index}
              className="relative h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-900 select-none"
            >
              {/* Full Card Background Image */}
              <img
                src={story.image}
                alt={story.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Subtle Dark Gradient Overlay for Text Clarity */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

              {/* Bottom Positioned Content Stack */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-start">
                {/* 1. Small Category Badge (Top) */}
                <span className="px-2.5 py-0.5 rounded-md bg-blue-600/90 backdrop-blur-sm text-white text-[11px] font-semibold tracking-wider uppercase mb-2 shadow-sm">
                  {story.category}
                </span>

                {/* 2. Title (Middle - Compact Font) */}
                <h3 className="text-lg font-bold text-white leading-snug mb-1.5 drop-shadow">
                  {story.title}
                </h3>

                {/* 3. Location with Icon (Bottom) */}
                <div className="flex items-center text-xs font-medium text-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 mr-1.5 shrink-0" />
                  <span className="truncate">{story.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ImpactStories;