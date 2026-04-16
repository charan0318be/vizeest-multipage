import { useParams, Link, Navigate } from "react-router-dom";
import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { blogPosts } from "@/data/blogPosts";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/company/blogs" replace />;

  return (
    <PageLayout>
      <section className="py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <Link
              to="/company/blogs"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all articles
            </Link>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight">
              {post.title}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="prose prose-invert max-w-none">
              {post.content.map((block, i) => {
                if (block.startsWith("## ")) {
                  return (
                    <h2
                      key={i}
                      className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4"
                    >
                      {block.replace("## ", "")}
                    </h2>
                  );
                }
                if (block.startsWith("**") && block.endsWith("**")) {
                  return (
                    <p key={i} className="font-semibold text-foreground mb-4">
                      {block.replace(/\*\*/g, "")}
                    </p>
                  );
                }
                if (block.startsWith("- ") || block.includes("\n- ")) {
                  const items = block.split("\n").filter((l) => l.startsWith("- "));
                  return (
                    <ul key={i} className="space-y-2 mb-6 ml-4">
                      {items.map((item, j) => (
                        <li
                          key={j}
                          className="text-muted-foreground leading-relaxed flex items-start gap-2"
                        >
                          <span className="text-primary mt-1.5 text-xs">●</span>
                          <span>{item.replace("- ", "")}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                // Handle bold segments within paragraphs
                const parts = block.split(/(\*\*.*?\*\*)/g);
                return (
                  <p key={i} className="text-muted-foreground leading-relaxed mb-5">
                    {parts.map((part, j) =>
                      part.startsWith("**") && part.endsWith("**") ? (
                        <strong key={j} className="text-foreground font-semibold">
                          {part.replace(/\*\*/g, "")}
                        </strong>
                      ) : (
                        <span key={j}>{part}</span>
                      )
                    )}
                  </p>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageLayout>
  );
};

export default BlogPost;
