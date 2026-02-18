import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Search, Heart, Filter, X } from 'lucide-react';
import { useEffect } from 'react';
import artworksData from "../data/artworksData";


// Sample artwork data


// Available filters
const filterOptions = {
  category: ["All", "Digital", "Painting", "Photography", "Sculpture"],
  price: ["All", "Under $1,000", "$1,000-$3,000", "$3,000-$5,000", "Over $5,000"],
  sort: ["Featured", "Price: Low to High", "Price: High to Low", "Newest"]
};

const ArtworkCard = ({
  artwork,
  onQuickView,
}: {
  artwork: typeof artworksData[0];
  onQuickView: (artwork: typeof artworksData[0]) => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="gallery-card bg-gray-900 rounded-lg shadow-lg relative overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/artwork/${artwork.id}`}>
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-64 object-cover rounded-lg"
          draggable={false}
        />
        <div className="gallery-card-overlay absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity p-4 flex flex-col justify-end rounded-lg">
          <div className="absolute top-3 right-3 z-10">
            <button
              className="bg-white/20 hover:bg-white/40 rounded-full p-2 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                alert("Added to wishlist");
              }}
              aria-label="Add to wishlist"
            >
              <Heart size={18} />
            </button>
          </div>
          <h3 className="text-xl font-semibold text-white">{artwork.title}</h3>
          <p className="text-white/80">{artwork.artist}</p>
          <div className="flex justify-between items-center mt-2">
            <p className="font-semibold text-white">{artwork.price}</p>
            <button
              className="text-sm bg-white/20 px-3 py-1 rounded-full hover:bg-white/40 transition-colors text-white"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView(artwork);
              }}
              aria-label={`Quick view ${artwork.title}`}
            >
              Quick View
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};



const QuickViewModal = ({
  artwork,
  onClose,
}: {
  artwork: typeof artworksData[0];
  onClose: () => void;
}) => {
  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          key="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black bg-opacity-90 backdrop-blur-sm p-4 overflow-auto"
          aria-modal="true"
          role="dialog"
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
          }}
          tabIndex={-1} // To enable keyboard events on the div
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-6xl w-full bg-gradient-to-br from-purple-900 to-indigo-900 rounded-lg shadow-2xl overflow-hidden mx-auto"
            style={{ maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}
          >
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 text-white hover:text-purple-400 transition z-50"
            >
              <X size={28} />
            </button>
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-auto max-h-[50vh] object-contain rounded-t-lg select-none"
              draggable={false}
            />
            <div
              style={{ overflowY: 'auto', padding: '1.5rem', flex: 1, minWidth: 0 }}
              className="text-white"
            >
              <h3 className="text-3xl font-bold mb-2">{artwork.title}</h3>
              <p className="text-lg text-purple-300 mb-4">By {artwork.artist}</p>
              <p className="text-xl font-semibold mb-4">{artwork.price}</p>
              <p className="text-white/80 mb-6">
                Tags: {artwork.tags.join(", ")}
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                onClick={() => alert("Added to cart")}
              >
                Add to Cart
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};




const FeaturedArtworks = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [quickViewArtwork, setQuickViewArtwork] = useState<typeof artworksData[0] | null>(null);

  // Filter artworks based on activeFilter and searchTerm
  const filteredArtworks = artworksData.filter((art) => {
    if (activeFilter !== "All" && !art.tags.some((tag) => tag.toLowerCase() === activeFilter.toLowerCase())) {
      return false;
    }
    if (searchTerm && !art.title.toLowerCase().includes(searchTerm.toLowerCase()) && !art.artist.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <section id="gallery-section" className="py-20 px-4 md:px-8 bg-gradient-to-b from-indigo-950 to-purple-900 text-white min-h-screen">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-extrabold mb-4">Discover Exceptional Artworks</h2>
          <p className="text-purple-300 max-w-3xl mx-auto">
            Explore our curated collection of contemporary artworks from talented artists around the world.
          </p>
        </motion.div>

        {/* Filters and search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300" size={20} />
            <input
              type="text"
              placeholder="Search artworks"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-indigo-900 border border-purple-700 placeholder-purple-400 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="Search artworks"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.category.map((cat) => (
              <Button
                key={cat}
                variant="ghost"
                size="sm"
                className={`rounded-full ${activeFilter === cat ? "bg-purple-700 text-white" : "text-purple-300 hover:bg-purple-800 hover:text-white"}`}
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
              >
                {cat}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="gap-1 ml-2 text-purple-300 border-purple-700 hover:bg-purple-800 hover:text-white"
            >
              <Filter size={16} />
              More Filters
            </Button>
          </div>
        </div>

        {/* Artwork grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredArtworks.length > 0 ? (
            filteredArtworks.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                onQuickView={setQuickViewArtwork}
              />
            ))
          ) : (
            <p className="text-center col-span-full text-purple-300 mt-12">No artworks found matching your criteria.</p>
          )}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-purple-700 text-purple-300 hover:bg-purple-700 hover:text-white"
          >
            View All Artworks
          </Button>
        </div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewArtwork && (
          <QuickViewModal
            artwork={quickViewArtwork}
            onClose={() => setQuickViewArtwork(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedArtworks;
