import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import { useRoute } from "wouter";
import { Calendar, Clock, User } from "lucide-react";
import blogImage1 from "@assets/generated_images/SEO_workspace_keyword_research_04b17d89.png";
import blogImage2 from "@assets/generated_images/Content_creation_illustration_5df57038.png";
import blogImage3 from "@assets/generated_images/SEO_strategy_concept_illustration_80eec882.png";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:id");

  const blogPosts = {
    "keyword-research-guide": {
      id: "keyword-research-guide",
      title: "The Complete Guide to SEO Keyword Research in 2024",
      excerpt: "Master the art of keyword research with our comprehensive guide. Learn how to find high-value keywords that drive traffic and conversions.",
      image: blogImage1,
      date: "Oct 20, 2024",
      readTime: "8 min read",
      category: "Keyword Research",
      author: "Priya Sharma",
      content: `
        <p>Keyword research is the foundation of any successful SEO strategy. It's the process of discovering the exact words and phrases your target audience uses when searching for products, services, or information related to your business.</p>

        <h2>Why Keyword Research Matters</h2>
        <p>Without proper keyword research, you're essentially guessing what your audience wants. This leads to:</p>
        <ul>
          <li>Content that doesn't rank in search engines</li>
          <li>Wasted time and resources on low-value topics</li>
          <li>Missed opportunities to capture high-intent traffic</li>
          <li>Poor ROI on your content marketing efforts</li>
        </ul>

        <h2>The Keyword Research Process</h2>
        <p>Follow these steps to conduct effective keyword research:</p>

        <h3>1. Understand Your Business Goals</h3>
        <p>Before diving into tools and data, clarify what you want to achieve. Are you looking to increase brand awareness, drive sales, or establish thought leadership?</p>

        <h3>2. Identify Seed Keywords</h3>
        <p>Start with broad terms related to your business. These are your seed keywords that you'll expand upon.</p>

        <h3>3. Analyze Search Intent</h3>
        <p>Understanding search intent is crucial. Are users looking to buy (transactional), learn (informational), or find a specific site (navigational)?</p>

        <h3>4. Evaluate Competition and Opportunity</h3>
        <p>Use keyword difficulty metrics to find the sweet spot between search volume and competition.</p>

        <h2>Best Keyword Research Tools</h2>
        <p>While many tools exist, here are our top recommendations:</p>
        <ul>
          <li>Google Keyword Planner - Free and directly from Google</li>
          <li>Ahrefs - Comprehensive keyword data and competitor analysis</li>
          <li>SEMrush - All-in-one SEO toolkit</li>
          <li>Ubersuggest - Budget-friendly option with good features</li>
        </ul>

        <h2>Conclusion</h2>
        <p>Effective keyword research is an ongoing process, not a one-time task. Market trends change, search behavior evolves, and new opportunities emerge. By following this guide and regularly updating your keyword strategy, you'll stay ahead of the competition and continue driving valuable organic traffic to your website.</p>
      `
    },
    "content-creation-tips": {
      id: "content-creation-tips",
      title: "10 Content Creation Strategies That Boost SEO Rankings",
      excerpt: "Discover proven content creation strategies that help your content rank higher and engage your target audience effectively.",
      image: blogImage2,
      date: "Oct 18, 2024",
      readTime: "6 min read",
      category: "Content Marketing",
      author: "Raj Patel",
      content: `
        <p>Creating content that ranks well in search engines while engaging your audience is both an art and a science. Here are 10 proven strategies to boost your SEO rankings through effective content creation.</p>

        <h2>1. Write for Your Audience First</h2>
        <p>While SEO is important, your primary focus should always be on creating valuable content for your readers. Search engines reward content that users find helpful and engaging.</p>

        <h2>2. Optimize for Search Intent</h2>
        <p>Understanding what users really want when they search for a keyword is crucial. Analyze the top-ranking pages for your target keywords and ensure your content matches or exceeds that intent.</p>

        <h2>3. Use Long-Form Content When Appropriate</h2>
        <p>Studies show that longer, comprehensive content tends to rank better. Aim for at least 1,500 words for pillar content, but prioritize quality over quantity.</p>

        <h2>4. Structure Your Content Properly</h2>
        <p>Use clear headings (H1, H2, H3) to organize your content. This helps both users and search engines understand your content structure.</p>

        <h2>5. Include Multimedia Elements</h2>
        <p>Incorporate images, videos, infographics, and other visual elements to enhance user experience and increase time on page.</p>

        <h2>6. Optimize Meta Titles and Descriptions</h2>
        <p>Craft compelling meta titles and descriptions that include your target keywords and encourage clicks from search results.</p>

        <h2>7. Build Internal Links</h2>
        <p>Link to other relevant pages on your website to help search engines understand your site structure and keep users engaged longer.</p>

        <h2>8. Update Content Regularly</h2>
        <p>Refresh old content with new information, statistics, and examples to maintain its relevance and rankings.</p>

        <h2>9. Focus on E-E-A-T</h2>
        <p>Demonstrate Experience, Expertise, Authoritativeness, and Trustworthiness in your content to align with Google's quality guidelines.</p>

        <h2>10. Promote Your Content</h2>
        <p>Don't just publish and hope for the best. Actively promote your content through social media, email marketing, and outreach to gain backlinks and social signals.</p>
      `
    },
    "seo-trends-2024": {
      id: "seo-trends-2024",
      title: "Top SEO Trends to Watch in 2024: Stay Ahead of the Curve",
      excerpt: "Stay updated with the latest SEO trends and algorithm changes that will shape search engine optimization strategies this year.",
      image: blogImage3,
      date: "Oct 15, 2024",
      readTime: "7 min read",
      category: "SEO Strategy",
      author: "Ananya Gupta",
      content: `
        <p>The SEO landscape is constantly evolving, and 2024 brings new challenges and opportunities. Here are the key trends you need to know to stay competitive.</p>

        <h2>AI-Generated Content and Search</h2>
        <p>With the rise of AI tools like ChatGPT and Google's Search Generative Experience (SGE), the way users interact with search is changing. Focus on creating content that provides unique value that AI can't replicate.</p>

        <h2>Core Web Vitals Remain Critical</h2>
        <p>Page experience metrics continue to be important ranking factors. Optimize for:</p>
        <ul>
          <li>Largest Contentful Paint (LCP)</li>
          <li>First Input Delay (FID)</li>
          <li>Cumulative Layout Shift (CLS)</li>
        </ul>

        <h2>Voice Search Optimization</h2>
        <p>As voice assistants become more sophisticated, optimize for natural language queries and question-based keywords.</p>

        <h2>Video Content Dominance</h2>
        <p>Video content continues to gain importance in search results. Create video content and optimize it for YouTube SEO.</p>

        <h2>Local SEO for Everyone</h2>
        <p>Even businesses without physical locations should optimize for local intent. Google increasingly shows local results for many queries.</p>

        <h2>Topic Clusters and Pillar Pages</h2>
        <p>Organize your content around topic clusters with comprehensive pillar pages to establish topical authority.</p>

        <h2>Mobile-First is Non-Negotiable</h2>
        <p>With mobile-first indexing fully rolled out, your mobile experience must be perfect.</p>

        <h2>Conclusion</h2>
        <p>Staying on top of SEO trends isn't about chasing every new tactic—it's about understanding the direction search is headed and adapting your strategy accordingly. Focus on creating exceptional content, optimizing user experience, and building genuine authority in your niche.</p>
      `
    }
  };

  const post = params?.id ? blogPosts[params.id as keyof typeof blogPosts] : null;

  if (!post) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-20">
          <div className="container mx-auto max-w-4xl px-6 text-center">
            <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
            <p className="text-muted-foreground">The blog post you're looking for doesn't exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedPosts = Object.values(blogPosts)
    .filter(p => p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <article className="py-20">
          <div className="container mx-auto max-w-4xl px-6">
            <div className="mb-8">
              <div className="text-sm font-semibold text-primary mb-4">{post.category}</div>
              <h1 
                className="text-4xl md:text-5xl font-bold mb-6"
                style={{ fontFamily: 'Poppins, sans-serif' }}
                data-testid="text-blog-post-title"
              >
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden mb-8">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-auto"
                  data-testid="img-blog-post-hero"
                />
              </div>
            </div>

            <div 
              className="prose prose-lg dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
              data-testid="text-blog-post-content"
            />
          </div>
        </article>

        <section className="py-20 bg-muted/30">
          <div className="container mx-auto max-w-7xl px-6">
            <h2 
              className="text-3xl font-bold mb-8"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Related Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.id} {...relatedPost} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
