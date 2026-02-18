
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from "@/components/ui/button";

// Featured artworks data
const featuredArtworks = [
  {
    id: 1,
    title: "Ethereal Dreams",
    artist: "Sophia Chen",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80"
  },
  {
    id: 2,
    title: "Urban Solitude",
    artist: "Marcus Rivera",
    image: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1435&q=80"
  },
  {
    id: 3,
    title: "Digital Renaissance",
    artist: "Aisha Johnson",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80"
  }
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredArtworks.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const scrollToGallery = () => {
    const galleryElement = document.getElementById('gallery-section');
    if (galleryElement) {
      galleryElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const artwork = featuredArtworks[currentIndex];

  const fadeVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background artwork slider */}
      <div className="absolute inset-0 z-0">
        {featuredArtworks.map((artwork, idx) => (
          <div
            key={artwork.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          >
            <img 
              src={artwork.image} 
              alt={artwork.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto h-full flex flex-col justify-center items-center text-white px-4">
        <motion.div
          key={currentIndex}
          initial="hidden"
          animate="visible"
          variants={fadeVariants}
          className="text-center max-w-3xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl mb-4 font-bold">
            {artwork.title}
          </h1>
          <motion.div variants={textVariants}>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              by {artwork.artist}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Button 
                variant="default" 
                size="lg" 
                className="bg-gallery-purple hover:bg-gallery-purple-dark text-white"
              >
                Explore Collection
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white/20"
              >
                Meet the Artist
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Slider progress */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
          {featuredArtworks.map((_, idx) => (
            <button
              key={idx}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-white scale-110' : 'bg-white/50'}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Scroll down indicator */}
        <button 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/80 hover:text-white transition-colors animate-bounce"
          onClick={scrollToGallery}
          aria-label="Scroll down"
        >
          <span className="text-sm mb-2">Scroll</span>
          <ArrowDown size={20} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
