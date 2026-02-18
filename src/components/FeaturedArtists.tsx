import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ExternalLink } from 'lucide-react';

// Sample artists data
const artistsData = [
  {
    id: 1,
    name: "Elena Wang",
    specialty: "Digital Art & Illustration",
    image: "/images/Artist_1.avif",
    bio: "Elena creates vibrant digital art that explores themes of identity and technology.",
  },
  {
    id: 2,
    name: "David Kim",
    specialty: "Urban Photography",
    image: "/images/Artist_2.avif",
    bio: "David captures the raw essence of city life through his striking photography.",
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    specialty: "Abstract Painting",
    image: "/images/Artist_3.avif",
    bio: "Maria's expressive abstract paintings evoke powerful emotions through color and texture.",
  },
  {
    id: 4,
    name: "Alex Chen",
    specialty: "Geometric Digital Art",
    image: "/images/Artist_4.avif",
    bio: "Alex explores the intersection of mathematics and art through geometric digital creations.",
  }
];

const ArtistCard = ({ artist }: { artist: typeof artistsData[0] }) => {
  return (
    <motion.div 
      className="relative group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <Link to={`/artist/${artist.id}`}>
        <div className="overflow-hidden rounded-xl mb-4">
          <img 
            src={artist.image} 
            alt={artist.name} 
            className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <h3 className="text-xl font-medium">{artist.name}</h3>
        <p className="text-muted-foreground">{artist.specialty}</p>
        <p className="mt-2 line-clamp-2">{artist.bio}</p>
        <Button 
          variant="ghost" 
          size="sm" 
          className="mt-3 text-gallery-purple hover:text-gallery-purple-dark group-hover:underline"
        >
          View Profile
          <ExternalLink size={14} className="ml-1" />
        </Button>
      </Link>
    </motion.div>
  );
};

const FeaturedArtists = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-muted/40">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">Meet Our Artists</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Discover the creative minds behind our exceptional collection of artworks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {artistsData.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="default" 
            size="lg" 
            className="bg-gallery-purple hover:bg-gallery-purple-dark"
          >
            Explore All Artists
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;
