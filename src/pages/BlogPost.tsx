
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

  useEffect(() => {
    // Find the post that matches the slug
    const currentPost = blogPosts.find(post => post.slug === slug);
    
    if (currentPost) {
      setPost(currentPost);
      
      // Find related posts based on tags (excluding the current post)
      const related = blogPosts
        .filter(p => p.id !== currentPost.id)
        .filter(p => p.tags.some(tag => currentPost.tags.includes(tag)))
        .slice(0, 3);
      
      setRelatedPosts(related);
      
      // Update document title and meta description for SEO
      document.title = `${currentPost.title} - ThumbSavior Blog`;
      
      // Find and update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', currentPost.metaDescription);
      }
      
      // Add meta keywords for SEO
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', currentPost.metaKeywords.join(', '));
    } else {
      // Redirect to blog listing if post not found
      navigate('/blog');
    }
    
    // Scroll to top when post loads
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
        <article className="section-container">
          <div className="max-w-3xl mx-auto mb-12">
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

            {/* Featured image */}
            {post.featuredImage && (
              <div className="mb-8 rounded-xl overflow-hidden">
                <img 
                  src={post.featuredImage} 
                  alt={post.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
            
            {/* First ad after introduction */}
            <GoogleAdsense 
              client="ca-pub-XXXXXXXXXXXXXXXX"
              slot="XXXXXXXXXX"
              format="auto"
              responsive={true}
            />
            
            {/* Blog post content */}
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            {/* Second ad before author bio */}
            <GoogleAdsense 
              client="ca-pub-XXXXXXXXXXXXXXXX"
              slot="XXXXXXXXXX"
              format="auto"
              responsive={true}
            />
            
            {/* Author bio section */}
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
          
          {/* Related posts section */}
          {relatedPosts.length > 0 && (
            <div className="max-w-4xl mx-auto mt-16">
              <h3 className="text-2xl font-semibold mb-8">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link 
                    key={relatedPost.id} 
                    to={`/blog/${relatedPost.slug}`}
                    className="yt-card hover:-translate-y-1 transition-transform"
                  >
                    {relatedPost.featuredImage && (
                      <div className="aspect-video overflow-hidden">
                        <img 
                          src={relatedPost.featuredImage} 
                          alt={relatedPost.title}
                          className="w-full h-full object-cover"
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
              
              {/* Third ad after related posts */}
              <div className="mt-12">
                <GoogleAdsense 
                  client="ca-pub-XXXXXXXXXXXXXXXX"
                  slot="XXXXXXXXXX"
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
