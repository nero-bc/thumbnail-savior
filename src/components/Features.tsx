
import { MoveRight, Zap, Image, Download, Crop, ShieldCheck } from 'lucide-react';

const Features = () => {
  const featureItems = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Instant Download",
      description: "Download thumbnails instantly without waiting or processing time."
    },
    {
      icon: <Image className="h-6 w-6" />,
      title: "Highest Quality",
      description: "Get access to the highest resolution thumbnails available for any video."
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: "No Watermarks",
      description: "Download clean thumbnails without any watermarks or branding."
    },
    {
      icon: <Crop className="h-6 w-6" />,
      title: "Multiple Resolutions",
      description: "Access different thumbnail sizes from default to maximum resolution."
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "100% Secure",
      description: "No personal data collected. Your privacy is our priority."
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-primary/30" id="features">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Powerful Thumbnail Download Features
          </h2>
          <p className="text-lg text-muted-foreground">
            Our tool offers everything you need to easily download high-quality YouTube thumbnails
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureItems.map((feature, index) => (
            <div 
              key={index}
              className="bg-background rounded-2xl p-6 shadow-soft border border-border/50 transition-all hover:shadow-md group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent-foreground mb-5">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground mb-5">{feature.description}</p>
              <a 
                href="#download" 
                className="inline-flex items-center text-sm font-medium text-accent-foreground"
              >
                Try it now
                <MoveRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 glass rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-display font-semibold mb-4">Perfect for Content Creators & Designers</h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Whether you're analyzing competitor content, creating presentations, or gathering inspiration for your next YouTube video, 
            our thumbnail downloader provides the perfect solution.
          </p>
          <a href="#download" className="button-primary inline-flex items-center group">
            <span>Start Downloading</span>
            <MoveRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
