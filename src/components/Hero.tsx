
import DownloadForm from './DownloadForm';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden" id="download">
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-primary text-sm font-medium mb-4 animate-fade-in">
            Free YouTube Thumbnail Downloader
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 animate-fade-in">
            Download Any YouTube <br className="hidden sm:block" />
            <span className="text-accent-foreground">Thumbnail in Seconds</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-delayed opacity-0">
            Get high-quality thumbnails from any YouTube video with just a single click. No registration required.
          </p>
        </div>

        <div className="animate-fade-in-delayed opacity-0">
          <DownloadForm />
        </div>
        
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-muted-foreground animate-fade-in-delayed opacity-0">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>100% Free</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>No Registration</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Highest Quality</span>
          </div>
        </div>
      </div>
      
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-[30%] w-[70%] h-[70%] rounded-full bg-secondary/30 blur-3xl opacity-70"></div>
        <div className="absolute -bottom-40 -left-[30%] w-[60%] h-[60%] rounded-full bg-accent/20 blur-3xl opacity-70"></div>
      </div>
    </section>
  );
};

export default Hero;
