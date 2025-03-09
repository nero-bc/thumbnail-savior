
import { useEffect } from 'react';

interface GoogleAdsenseProps {
  client: string;
  slot: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'vertical';
  responsive?: boolean;
  style?: React.CSSProperties;
  className?: string;
  adType?: 'banner' | 'inArticle' | 'inFeed' | 'matched-content' | 'popup';
  showLabel?: boolean;
}

const GoogleAdsense = ({
  client,
  slot,
  format = 'auto',
  responsive = true,
  style = {},
  className = '',
  adType,
  showLabel = true,
}: GoogleAdsenseProps) => {
  useEffect(() => {
    // Push ads to render when component mounts
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error('Adsbygoogle error:', error);
    }
  }, []);

  // Determine ad size based on format
  const getAdSize = () => {
    switch (format) {
      case 'rectangle':
        return { width: '300px', height: '250px' };
      case 'vertical':
        return { width: '160px', height: '600px' };
      default:
        return {};
    }
  };

  // For popup ads, use a different structure
  if (adType === 'popup') {
    return (
      <div style={{ display: 'none' }}>
        <ins
          className="adsbygoogle"
          style={{
            display: 'block',
          }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format="popup"
          data-full-width-responsive="true"
        ></ins>
      </div>
    );
  }

  return (
    <div className={`adsbygoogle-container my-6 text-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          overflow: 'hidden',
          ...getAdSize(),
          ...style,
        }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
        {...(adType && { 'data-ad-type': adType })}
      ></ins>
      {showLabel && <small className="text-xs text-muted-foreground block mt-1">Advertisement</small>}
    </div>
  );
};

export default GoogleAdsense;
