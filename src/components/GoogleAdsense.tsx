
import { useEffect } from 'react';

interface GoogleAdsenseProps {
  client: string;
  slot: string;
  format?: 'auto' | 'fluid';
  responsive?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

const GoogleAdsense = ({
  client,
  slot,
  format = 'auto',
  responsive = true,
  style = {},
  className = '',
}: GoogleAdsenseProps) => {
  useEffect(() => {
    // Push ads to render when component mounts
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error('Adsbygoogle error:', error);
    }
  }, []);

  return (
    <div className={`adsbygoogle-container my-6 text-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          overflow: 'hidden',
          ...style,
        }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      ></ins>
      <small className="text-xs text-muted-foreground block mt-1">Advertisement</small>
    </div>
  );
};

export default GoogleAdsense;
