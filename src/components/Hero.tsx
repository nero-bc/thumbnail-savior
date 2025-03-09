
import DownloadForm from './DownloadForm';
import GoogleAdsense from './GoogleAdsense';

const Hero = () => {
  const adsenseClient = import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX';
  const horizontalAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_HORIZONTAL || 'XXXXXXXXXX';
  
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden" id="download">
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-600 text-sm font-medium mb-4 animate-fade-in">
            Free YouTube Thumbnail Downloader
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 animate-fade-in">
            Download Any YouTube <br className="hidden sm:block" />
            <span className="text-red-500">Thumbnail in HD Quality</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-delayed opacity-0">
            Get high-quality thumbnails from any YouTube video with just a single click. Free to use, no registration required.
          </p>
        </div>

        <GoogleAdsense 
          client={adsenseClient}
          slot={horizontalAdSlot}
          format="auto"
          responsive={true}
        />

        <div className="animate-fade-in-delayed opacity-0">
          <DownloadForm />
        </div>
        
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-muted-foreground animate-fade-in-delayed opacity-0">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>100% Free</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>No Registration</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Ultra HD Quality</span>
          </div>
        </div>
        
        <div className="mt-12 p-6 glass border-red-100 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-500 font-bold">1</span>
              </div>
              <h3 className="font-medium mb-2">Copy YouTube URL</h3>
              <p className="text-sm text-muted-foreground">Copy the URL of any YouTube video you want the thumbnail from</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-500 font-bold">2</span>
              </div>
              <h3 className="font-medium mb-2">Paste & Click</h3>
              <p className="text-sm text-muted-foreground">Paste the URL in the form above and click "Get Thumbnail"</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-500 font-bold">3</span>
              </div>
              <h3 className="font-medium mb-2">Download HD Image</h3>
              <p className="text-sm text-muted-foreground">Choose your quality and download the thumbnail instantly</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-[30%] w-[70%] h-[70%] rounded-full bg-red-50 blur-3xl opacity-70"></div>
        <div className="absolute -bottom-40 -left-[30%] w-[60%] h-[60%] rounded-full bg-red-50 blur-3xl opacity-70"></div>
      </div>
    </section>
  );
};

export default Hero;
