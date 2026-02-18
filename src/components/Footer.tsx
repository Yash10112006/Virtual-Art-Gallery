
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";

const Footer = () => {
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Subscribed successfully!",
      description: "Thank you for subscribing to our newsletter.",
    });
  };

  return (
    <footer className="bg-card text-card-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">GalleryVerse</h3>
            <p className="text-muted-foreground mb-6">
              Discover, collect, and sell extraordinary digital and physical artwork from talented artists worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Explore</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/gallery" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                  Browse Gallery
                </Link>
              </li>
              <li>
                <Link to="/artists" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                  Artists
                </Link>
              </li>
              <li>
                <Link to="/exhibitions" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                  Exhibitions
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                  Art Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-gallery-purple" />
                <span className="text-muted-foreground">MITAOE, Alandi, Pune</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gallery-purple" />
                <a href="mailto:GalleryVerse@gmail.com" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                  GalleryVerse@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gallery-purple" />
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-gallery-purple transition-colors">
                  +91 9630678500
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-muted-foreground mb-4">
              Subscribe to our newsletter for the latest updates and exclusive offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <Input 
                type="email" 
                placeholder="Your email address" 
                required 
                className="bg-transparent"
              />
              <Button 
                type="submit" 
                variant="default" 
                className="w-full bg-gallery-purple hover:bg-gallery-purple-dark"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-muted/50">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} GalleyVerse. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-gallery-purple transition-colors">
                Terms of Service
              </Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-gallery-purple transition-colors">
                Privacy Policy
              </Link>
              <Link to="/faq" className="text-sm text-muted-foreground hover:text-gallery-purple transition-colors">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
