import { Button } from "@/components/ui/button";
import BlogCard from "./BlogCard";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import blogImage1 from "@assets/generated_images/SEO_workspace_keyword_research_04b17d89.png";
import blogImage2 from "@assets/generated_images/Content_creation_illustration_5df57038.png";
import blogImage3 from "@assets/generated_images/SEO_strategy_concept_illustration_80eec882.png";

export default function BlogPreview() {
  const blogPosts = [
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
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold"
              style={{ fontFamily: 'Poppins, sans-serif' }}
              data-testid="text-blog-title"
            >
              Latest from Our Blog
            </h2>
            <p className="text-lg text-muted-foreground">
              Expert insights on SEO, content marketing, and digital growth
            </p>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="gap-2" data-testid="button-view-all-posts">
              View All Articles
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
