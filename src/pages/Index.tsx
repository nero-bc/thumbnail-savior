
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import GoogleAdsense from '../components/GoogleAdsense';

const Index = () => {
  const adsenseClient = import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX';
  const horizontalAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_HORIZONTAL || 'XXXXXXXXXX';
  const rectangleAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_RECTANGLE || 'XXXXXXXXXX';
  const popupAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_POPUP || 'XXXXXXXXXX';

  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
    
    // Update page title and meta description for SEO
    document.title = 'ThumbSavior - Free YouTube Thumbnail Downloader';
    
    // Find and update meta description if it exists
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Download any YouTube video thumbnail in the highest quality with our free thumbnail downloader tool. No registration required.');
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* Popup Ad */}
        <GoogleAdsense 
          client={adsenseClient}
          slot={popupAdSlot}
          adType="popup"
          showLabel={false}
        />
        
        {/* Ad between Hero and Features */}
        <div className="section-container my-8">
          <GoogleAdsense 
            client={adsenseClient}
            slot={horizontalAdSlot}
            format="auto"
            responsive={true}
          />
        </div>
        
        <Features />
        
        {/* Ad between Features and FAQ */}
        <div className="section-container my-8">
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <GoogleAdsense 
              client={adsenseClient}
              slot={rectangleAdSlot}
              format="rectangle"
              responsive={false}
            />
            <GoogleAdsense 
              client={adsenseClient}
              slot={rectangleAdSlot}
              format="rectangle"
              responsive={false}
            />
          </div>
        </div>
        
        <FAQ />
        
        {/* Ad after FAQ */}
        <div className="section-container my-8">
          <GoogleAdsense 
            client={adsenseClient}
            slot={horizontalAdSlot}
            format="auto"
            responsive={true}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
