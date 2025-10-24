import BlogCard from '../BlogCard';
import blogImage from "@assets/generated_images/SEO_workspace_keyword_research_04b17d89.png";

export default function BlogCardExample() {
  return (
    <div className="max-w-sm">
      <BlogCard
        id="1"
        title="10 Essential SEO Keyword Research Tools Every Marketer Needs"
        excerpt="Discover the top keyword research tools that will help you find profitable keywords and outrank your competitors in 2024."
        image={blogImage}
        date="Oct 20, 2024"
        readTime="5 min read"
        category="SEO Tools"
      />
    </div>
  );
}
