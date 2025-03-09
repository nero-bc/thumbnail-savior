
import { useState } from 'react';
import { ArrowRight, Youtube, Download, CheckCircle2, AlertCircle } from 'lucide-react';

const DownloadForm = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [availableThumbnails, setAvailableThumbnails] = useState<string[]>([]);
  const [selectedQuality, setSelectedQuality] = useState('maxres');

  const validateUrl = (url: string) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    return youtubeRegex.test(url);
  };

  const extractVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset states
    setError('');
    setSuccess(false);
    setThumbnail('');
    setAvailableThumbnails([]);
    
    // Validate URL
    if (!validateUrl(url)) {
      setError('Please enter a valid YouTube video URL');
      return;
    }
    
    try {
      // Show loading state
      setLoading(true);
      
      // Extract video ID
      const videoId = extractVideoId(url);
      
      if (!videoId) {
        throw new Error('Could not extract video ID');
      }
      
      // Build thumbnail URLs for different qualities
      const thumbnails = [
        { quality: 'maxres', url: `https://img.youtube.com/vi/${videoId}/maxreshddefault.jpg` },
        { quality: 'hq', url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` },
        { quality: 'mq', url: `https://img.youtube.com/vi/${videoId}/sddefault.jpg` },
        { quality: 'default', url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` },
      ];
      
      const availableUrls: string[] = [];
      
      // Check all thumbnail qualities by loading each image
      const checkThumbnails = async () => {
        for (const thumb of thumbnails) {
          const img = new Image();
          img.onload = () => {
            // Only add if image loads successfully and has valid dimensions
            if (img.width > 120) { // Not a placeholder
              availableUrls.push(thumb.url);
              if (availableUrls.length === 1) {
                // Set the first available thumbnail as default
                setThumbnail(thumb.url);
              }
              setAvailableThumbnails([...availableUrls]);
            }
          };
          img.onerror = () => {
            // Skip this quality
          };
          img.src = thumb.url;
          // Add a short delay to prevent overwhelming the browser
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      };
      
      await checkThumbnails();
      
      // If no thumbnails were found
      if (availableUrls.length === 0) {
        throw new Error('No thumbnails found for this video');
      }
      
      setSuccess(true);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError('Failed to fetch thumbnail. Please try again.');
      console.error(err);
    }
  };

  const handleQualityChange = (url: string) => {
    setThumbnail(url);
  };

  const handleDownload = () => {
    if (!thumbnail) return;
    
    const link = document.createElement('a');
    link.href = thumbnail;
    link.download = `youtube-thumbnail-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="glass rounded-2xl p-6 md:p-8 shadow-lg border border-red-100">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Youtube className="h-5 w-5 text-red-500" />
            </div>
            <input
              type="text"
              placeholder="Enter YouTube video URL"
              className="input-primary pl-10 pr-4 w-full border-red-100 focus:ring-red-400"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={loading}
            />
          </div>
          
          <button
            type="submit"
            disabled={loading || !url}
            className="w-full flex items-center justify-center gap-2 group py-3 px-6 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-all"
          >
            {loading ? (
              <>
                <div className="h-5 w-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>Get Thumbnail</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-2 text-sm">
            <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && thumbnail && (
          <div className="mt-6 animate-fade-in">
            <div className="flex items-center gap-2 mb-3 text-sm font-medium text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              <span>Thumbnail found successfully!</span>
            </div>
            
            {availableThumbnails.length > 1 && (
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="text-sm font-medium">Quality:</span>
                {availableThumbnails.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => handleQualityChange(url)}
                    className={`px-3 py-1 text-xs rounded-full ${
                      thumbnail === url 
                        ? 'bg-red-500 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {index === 0 ? 'Ultra HD' : index === 1 ? 'HD' : index === 2 ? 'Standard' : 'Low'}
                  </button>
                ))}
              </div>
            )}
            
            <div className="relative rounded-lg overflow-hidden aspect-video bg-gray-100">
              <img
                src={thumbnail}
                alt="YouTube Video Thumbnail"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/1280x720?text=Thumbnail+Not+Available";
                }}
                loading="lazy"
              />
              
              <button
                onClick={handleDownload}
                className="absolute bottom-4 right-4 py-3 px-6 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-all shadow-lg flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
            </div>
            
            <div className="mt-3 text-sm text-muted-foreground">
              Click the download button to save the thumbnail to your device in the highest available quality.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DownloadForm;
