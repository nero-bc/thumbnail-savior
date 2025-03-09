
import { useEffect } from 'react';

const AdScript = () => {
  const adsenseClient = import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX';
  
  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`;
    script.async = true;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);

    return () => {
      try {
        document.head.removeChild(script);
      } catch (e) {
        console.error("Error removing AdSense script:", e);
      }
    };
  }, [adsenseClient]);

  return null;
};

export default AdScript;
