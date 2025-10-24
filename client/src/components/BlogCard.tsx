import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export default function BlogCard({ id, title, excerpt, image, date, readTime, category }: BlogCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate h-full flex flex-col" data-testid={`card-blog-${id}`}>
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
          data-testid={`img-blog-${id}`}
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
      </div>
      <CardHeader className="space-y-3 flex-grow">
        <h3 
          className="text-xl font-semibold line-clamp-2"
          style={{ fontFamily: 'Poppins, sans-serif' }}
          data-testid={`text-blog-title-${id}`}
        >
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-blog-excerpt-${id}`}>
          {excerpt}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{readTime}</span>
          </div>
        </div>
        <Link href={`/blog/${id}`}>
          <Button variant="ghost" className="w-full gap-2 justify-between" data-testid={`button-read-more-${id}`}>
            Read More
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
