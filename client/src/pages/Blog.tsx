import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import blogImage1 from "@assets/generated_images/SEO_workspace_keyword_research_04b17d89.png";
import blogImage2 from "@assets/generated_images/Content_creation_illustration_5df57038.png";
import blogImage3 from "@assets/generated_images/SEO_strategy_concept_illustration_80eec882.png";

export default function Blog() {
  const allBlogPosts = [
    {
      id: "keyword-research-guide",
      title: "The Complete Guide to SEO Keyword Research in 2024",
      excerpt: "Master the art of keyword research with our comprehensive guide. Learn how to find high-value keywords that drive traffic and conversions.",
      image: blogImage1,
      date: "Oct 20, 2024",
      readTime: "8 min read",
      category: "Keyword Research"
    },
    {
      id: "content-creation-tips",
      title: "10 Content Creation Strategies That Boost SEO Rankings",
      excerpt: "Discover proven content creation strategies that help your content rank higher and engage your target audience effectively.",
      image: blogImage2,
      date: "Oct 18, 2024",
      readTime: "6 min read",
      category: "Content Marketing"
    },
    {
      id: "seo-trends-2024",
      title: "Top SEO Trends to Watch in 2024: Stay Ahead of the Curve",
      excerpt: "Stay updated with the latest SEO trends and algorithm changes that will shape search engine optimization strategies this year.",
      image: blogImage3,
      date: "Oct 15, 2024",
      readTime: "7 min read",
      category: "SEO Strategy"
    },
    {
      id: "long-tail-keywords",
      title: "How to Find Long-Tail Keywords That Convert",
      excerpt: "Learn the proven techniques for discovering long-tail keywords with high conversion potential and low competition.",
      image: blogImage1,
      date: "Oct 12, 2024",
      readTime: "5 min read",
      category: "Keyword Research"
    },
    {
      id: "content-optimization",
      title: "The Ultimate Content Optimization Checklist for SEO",
      excerpt: "Use this comprehensive checklist to optimize every piece of content for maximum search visibility and user engagement.",
      image: blogImage2,
      date: "Oct 10, 2024",
      readTime: "6 min read",
      category: "Content Marketing"
    },
    {
      id: "local-seo-guide",
      title: "Local SEO Strategy: Dominate Your Geographic Market",
      excerpt: "Complete guide to local SEO optimization including Google Business Profile, local citations, and review management.",
      image: blogImage3,
      date: "Oct 8, 2024",
      readTime: "9 min read",
      category: "SEO Strategy"
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="max-w-3xl mx-auto text-center space-y-6 mb-12">
              <h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif' }}
                data-testid="text-blog-page-title"
              >
                SEO Insights & Resources
              </h1>
              <p className="text-lg text-muted-foreground">
                Expert tips, guides, and strategies to help you master SEO keyword research and content optimization
              </p>
              
              <div className="flex gap-2 max-w-xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search articles..."
                    className="pl-10"
                    data-testid="input-search-blog"
                  />
                </div>
                <Button data-testid="button-search-blog">Search</Button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {allBlogPosts.map((post) => (
                <BlogCard key={post.id} {...post} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
