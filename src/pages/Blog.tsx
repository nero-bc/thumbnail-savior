import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { blogPosts, BlogPost } from '../data/blogPosts';
import { ChevronRight, Clock, Calendar, Tag } from 'lucide-react';
import GoogleAdsense from '../components/GoogleAdsense';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>(blogPosts);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const adsenseClient = import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX';
  const horizontalAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_HORIZONTAL || 'XXXXXXXXXX';
  const verticalAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_VERTICAL || 'XXXXXXXXXX';
  const inFeedAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_IN_FEED || 'XXXXXXXXXX';

  const allTags = Array.from(
    new Set(blogPosts.flatMap(post => post.tags))
  ).sort();

  useEffect(() => {
    document.title = 'Blog - ThumbSavior | YouTube Thumbnail Tips & Guides';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore our blog for tips, tutorials, and guides about YouTube thumbnails, content creation, and video marketing strategies.');
    }

    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let results = blogPosts;
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(post => 
        post.title.toLowerCase().includes(term) || 
        post.excerpt.toLowerCase().includes(term) ||
        post.content.toLowerCase().includes(term) ||
        post.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    if (selectedTag) {
      results = results.filter(post => 
        post.tags.includes(selectedTag)
      );
    }
    
    setFilteredPosts(results);
  }, [searchTerm, selectedTag]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedTag(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-20">
        <div className="section-container">
          <GoogleAdsense 
            client={adsenseClient}
            slot={horizontalAdSlot}
            format="auto"
            responsive={true}
            className="mb-10"
          />

          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-primary text-sm font-medium mb-4 animate-fade-in">
              Our Blog
            </span>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">YouTube Thumbnail Insights</h1>
            <p className="text-lg text-muted-foreground">
              Tips, tutorials, and strategies to create better YouTube thumbnails and grow your channel.
            </p>
          </div>

          <div className="max-w-5xl mx-auto mb-12">
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="input-primary w-full"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <select 
                    className="input-primary w-full"
                    value={selectedTag || ''}
                    onChange={(e) => setSelectedTag(e.target.value || null)}
                  >
                    <option value="">All Tags</option>
                    {allTags.map(tag => (
                      <option key={tag} value={tag}>{tag.charAt(0).toUpperCase() + tag.slice(1)}</option>
                    ))}
                  </select>
                </div>
                {(searchTerm || selectedTag) && (
                  <button
                    onClick={clearFilters}
                    className="button-secondary whitespace-nowrap"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          </div>
          
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
            <div className="md:w-3/4">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-12 glass rounded-2xl">
                  <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your search terms or filters</p>
                  <button onClick={clearFilters} className="button-primary">
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8">
                  {filteredPosts.map((post, index) => (
                    <>
                      <article key={post.id} className="glass rounded-2xl overflow-hidden transition-all hover:shadow-lg">
                        <Link to={`/blog/${post.slug}`} className="block">
                          <div className="p-6 md:p-8">
                            <div className="flex flex-wrap gap-2 mb-4">
                              {post.tags.slice(0, 3).map((tag) => (
                                <span 
                                  key={tag} 
                                  className="px-3 py-1 bg-primary rounded-full text-xs font-medium"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setSelectedTag(tag);
                                  }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            
                            <h2 className="text-xl md:text-2xl font-display font-semibold mb-3 hover:text-accent-foreground transition-colors">
                              {post.title}
                            </h2>
                            
                            <p className="text-muted-foreground mb-4">
                              {post.excerpt}
                            </p>
                            
                            <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-4 mb-4">
                              <div className="flex items-center gap-1">
                                <Calendar size={14} />
                                <span>{post.date}</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <Clock size={14} />
                                <span>{post.readTime}</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <span>By {post.author}</span>
                              </div>
                            </div>
                            
                            <div className="flex justify-end">
                              <span className="inline-flex items-center text-accent-foreground font-medium hover:underline">
                                Read Article <ChevronRight size={16} className="ml-1" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </article>
                      
                      {index % 2 === 1 && index < filteredPosts.length - 1 && (
                        <GoogleAdsense 
                          client={adsenseClient}
                          slot={inFeedAdSlot}
                          format="auto"
                          responsive={true}
                          adType="inFeed"
                          className="my-4"
                        />
                      )}
                    </>
                  ))}
                </div>
              )}
              
              <div className="mt-12">
                <GoogleAdsense 
                  client={adsenseClient}
                  slot={horizontalAdSlot}
                  format="auto"
                  responsive={true}
                />
              </div>
            </div>
            
            <div className="md:w-1/4">
              <div className="sticky top-24">
                <div className="glass rounded-2xl p-4 mb-6">
                  <h3 className="font-semibold mb-4">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          tag === selectedTag 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-secondary text-secondary-foreground hover:bg-primary/70'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                <GoogleAdsense 
                  client={adsenseClient}
                  slot={verticalAdSlot}
                  format="vertical"
                  responsive={false}
                  className="hidden md:block"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
