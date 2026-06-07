import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  { url: 'https://res.cloudinary.com/djbm9dagt/image/upload/f_auto,q_auto,w_1200/v1780110702/a.jpeg', alt: 'ERC Event A' },
  { url: 'https://res.cloudinary.com/djbm9dagt/image/upload/f_auto,q_auto,w_1200/v1780110702/b.jpeg', alt: 'ERC Event B' },
  { url: 'https://res.cloudinary.com/djbm9dagt/image/upload/f_auto,q_auto,w_1200/v1780110702/c.jpeg', alt: 'ERC Event C' },
  { url: 'https://res.cloudinary.com/djbm9dagt/image/upload/f_auto,q_auto,w_1200/v1780110702/d.jpeg', alt: 'ERC Event D' },
  { url: 'https://res.cloudinary.com/djbm9dagt/image/upload/f_auto,q_auto,w_1200/v1780110702/e.jpeg', alt: 'ERC Event E' },
  { url: 'https://res.cloudinary.com/djbm9dagt/image/upload/f_auto,q_auto,w_1200/v1780110702/f.jpeg', alt: 'ERC Event F' },
  { url: 'https://res.cloudinary.com/djbm9dagt/image/upload/f_auto,q_auto,w_1200/v1780110702/g.jpeg', alt: 'ERC Event G' },
];

const HighlightsGallery = () => {
  const bentoImages = [
    { url: galleryImages[0].url, caption: "Robowars 2024 Final Showdown", className: "md:col-span-2 md:row-span-2" },
    { url: galleryImages[1].url, caption: "Hardware Hackathon Pitch", className: "md:col-span-1 md:row-span-1" },
    { url: galleryImages[2].url, caption: "ROS2 & Navigation Workshop", className: "md:col-span-1 md:row-span-2" },
    { url: galleryImages[3].url, caption: "Drone Assembly Workshop", className: "md:col-span-1 md:row-span-1" },
    { url: galleryImages[4].url, caption: "Guest Lecture Series", className: "md:col-span-2 md:row-span-1" },
    { url: galleryImages[5].url, caption: "National Ideathon 2024", className: "md:col-span-1 md:row-span-1" },
    { url: galleryImages[6].url, caption: "Core Team Meetup", className: "md:col-span-1 md:row-span-1" }
  ];

  return (
    <section className="py-24 bg-neutral-950/50">
      <div className="container mx-auto px-4">
        {/* Gallery - Bento Box */}
        <div>
          <h3 className="text-3xl font-heading text-center text-gray-100 mb-4">
            HIGHLIGHTS GALLERY
          </h3>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 max-w-7xl mx-auto">
            {bentoImages.map((asset, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 0.98 }}
                className={`relative rounded-2xl overflow-hidden shadow-2xl group border border-neutral-800 ${asset.className}`}
              >
                <img
                  src={asset.url}
                  alt={asset.caption}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="w-8 h-1 bg-orange-500 mb-3"></div>
                  <h4 className="text-xl font-bold text-white font-heading">{asset.caption}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HighlightsGallery;
