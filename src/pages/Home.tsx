
import { Fragment } from 'react';
import HeroSection from '@/components/HeroSection';
import FeaturedArtworks from '@/components/FeaturedArtworks';
import FeaturedArtists from '@/components/FeaturedArtists';
import ExhibitionsSection from '@/components/ExhibitionsSection';
import NewsletterSignup from '@/components/NewsletterSignup';

const Home = () => {
  return (
    <Fragment>
      <HeroSection />
      <FeaturedArtworks />
      <FeaturedArtists />
      <ExhibitionsSection />
      <NewsletterSignup />
    </Fragment>
  );
};

export default Home;
