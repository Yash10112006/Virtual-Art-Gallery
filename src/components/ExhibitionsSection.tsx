
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

// Sample exhibitions data
const exhibitionsData = [
  {
    id: 1,
    title: "Vesaver",
    date: "May 15 - June 30, 2025",
    location: "Virtual Exhibition, Pune",
    image: "/images/Gallery_1.jpg",
    description: "Explore the boundaries of reality in this cutting-edge virtual exhibition featuring digital artists from around the globe."
  },
  {
    id: 2,
    title: "Urban Perspectives",
    date: "June 10 - July 25, 2025",
    location: "Metropolitan Gallery, New York",
    image: "/images/Gallery_2.avif",
    description: "A collection of works examining contemporary urban life through various artistic mediums and perspectives."
  },
  {
    id: 3,
    title: "Nature Reimagined",
    date: "July 5 - August 20, 2025",
    location: "Botanical Art Space, San Francisco",
    image: "/images/Gallery_3.avif",
    description: "Contemporary artists' interpretations of nature and environmental themes in this immersive exhibition."
  }
];

const ExhibitionCard = ({ exhibition }: { exhibition: typeof exhibitionsData[0] }) => {
  const { toast } = useToast();
  
  const handleRSVP = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "RSVP Successful!",
      description: `You've RSVP'd for "${exhibition.title}". We'll send you a confirmation email shortly.`,
    });
  };
  
  return (
    <motion.div 
      className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={exhibition.image} 
          alt={exhibition.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2">{exhibition.title}</h3>
        <div className="flex items-center text-sm text-muted-foreground mb-2">
          <Calendar size={16} className="mr-2" />
          <span>{exhibition.date}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground mb-3">
          <MapPin size={16} className="mr-2" />
          <span>{exhibition.location}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {exhibition.description}
        </p>
        <div className="flex justify-between items-center">
          <Button 
            variant="outline" 
            size="sm" 
            className="text-gallery-purple border-gallery-purple hover:bg-gallery-purple hover:text-white"
            onClick={handleRSVP}
          >
            RSVP
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-gallery-purple hover:text-gallery-purple-dark group"
          >
            Details
            <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

const ExhibitionsSection = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">Upcoming Exhibitions</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Experience our curated exhibitions featuring the finest contemporary artworks and installations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {exhibitionsData.map((exhibition) => (
            <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-gallery-purple text-gallery-purple hover:bg-gallery-purple hover:text-white"
          >
            View All Exhibitions
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ExhibitionsSection;
