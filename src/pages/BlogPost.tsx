import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { blogPosts, BlogPost as BlogPostType } from '../data/blogPosts';
import { ArrowLeft, Calendar, Clock, Tag, ChevronRight } from 'lucide-react';
import GoogleAdsense from '../components/GoogleAdsense';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostType[]>([]);

  const adsenseClient = import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX';
  const horizontalAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_HORIZONTAL || 'XXXXXXXXXX';
  const rectangleAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_RECTANGLE || 'XXXXXXXXXX';
  const inArticleAdSlot = import.meta.env.VITE_GOOGLE_ADSENSE_SLOT_IN_ARTICLE || 'XXXXXXXXXX';

  useEffect(() => {
    const currentPost = blogPosts.find(post => post.slug === slug);
    
    if (currentPost) {
      setPost(currentPost);
      
      const related = blogPosts
        .filter(p => p.id !== currentPost.id)
        .filter(p => p.tags.some(tag => currentPost.tags.includes(tag)))
        .slice(0, 3);
      
      setRelatedPosts(related);
      
      document.title = `${currentPost.title} - ThumbSavior Blog`;
      
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', currentPost.metaDescription);
      }
      
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', currentPost.metaKeywords.join(', '));
    } else {
      navigate('/blog');
    }
    
    window.scrollTo(0, 0);
  }, [slug, navigate]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Loading article...</h2>
            <div className="h-8 w-8 border-4 border-t-transparent border-red-500 rounded-full animate-spin mx-auto"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 pb-20">
        <div className="section-container mb-8">
          <GoogleAdsense 
            client={adsenseClient}
            slot={horizontalAdSlot}
            format="auto"
            responsive={true}
          />
        </div>
        
        <article className="section-container">
          <div className="max-w-4xl mx-auto mb-12">
            <Link to="/blog" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-6">
              <ArrowLeft size={16} className="mr-2" /> Back to Blog
            </Link>

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <Link 
                  key={tag} 
                  to={`/blog?tag=${tag}`}
                  className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium hover:bg-red-200 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-4 mb-8 pb-8 border-b border-border">
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>{post.date}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Clock size={16} />
                <span>{post.readTime}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <span>By {post.author}</span>
              </div>
            </div>

            {post.featuredImage && (
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                <img 
                  src={post.featuredImage} 
                  alt={post.title}
                  className="w-full h-auto object-cover max-h-[500px]"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=1200&h=675';
                    target.alt = 'Fallback image';
                  }}
                />
              </div>
            )}
            
            <GoogleAdsense 
              client={adsenseClient}
              slot={inArticleAdSlot}
              format="fluid"
              responsive={true}
              adType="inArticle"
              className="my-8"
            />
            
            <div 
              className="prose prose-lg max-w-none prose-img:rounded-xl prose-img:shadow-md prose-img:mx-auto prose-headings:text-foreground prose-a:text-red-500 prose-a:no-underline hover:prose-a:underline"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            <div className="my-8 flex justify-center">
              <GoogleAdsense 
                client={adsenseClient}
                slot={rectangleAdSlot}
                format="rectangle"
                responsive={false}
              />
            </div>
            
            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="text-xl font-semibold mb-4">About the Author</h3>
              <div className="glass rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 border-red-100">
                <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center text-xl font-semibold text-red-500">
                  {post.author.split(' ').map(name => name[0]).join('')}
                </div>
                <div>
                  <h4 className="text-lg font-semibold">{post.author}</h4>
                  <p className="text-muted-foreground mt-2">
                    Professional content creator and YouTube strategist with experience helping creators grow their channels through effective thumbnail designs and video optimization techniques.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {relatedPosts.length > 0 && (
            <div className="max-w-4xl mx-auto mt-16">
              <h3 className="text-2xl font-semibold mb-8">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link 
                    key={relatedPost.id} 
                    to={`/blog/${relatedPost.slug}`}
                    className="glass rounded-xl overflow-hidden hover:-translate-y-1 transition-transform shadow-md"
                  >
                    {relatedPost.featuredImage && (
                      <div className="aspect-video overflow-hidden">
                        <img 
                          src={relatedPost.featuredImage} 
                          alt={relatedPost.title}
                          className="w-full h-full object-cover transition-transform hover:scale-105"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&h=337';
                            target.alt = 'Fallback image';
                          }}
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <h4 className="font-semibold mb-2 line-clamp-2">{relatedPost.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{relatedPost.excerpt}</p>
                      <span className="inline-flex items-center text-sm text-red-500 font-medium">
                        Read Article <ChevronRight size={14} className="ml-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
              
              <div className="mt-12">
                <GoogleAdsense 
                  client={adsenseClient}
                  slot={horizontalAdSlot}
                  format="auto"
                  responsive={true}
                />
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
