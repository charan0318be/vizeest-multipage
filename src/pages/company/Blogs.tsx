import { Link } from "react-router-dom";
import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { blogPosts } from "@/data/blogPosts";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const Blogs = () => (
  <PageLayout>
    {/* Hero */}
    <section className="relative py-28 overflow-hidden">
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
           <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57]  text-[#9adbea]">Blog</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 mt-10 leading-tight max-w-2xl">
            Insights for Steel Estimators
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Practical guides, industry analysis, and best practices for modern steel estimation  from takeoff accuracy to visual verification workflows.
          </p>
        </ScrollReveal>
      </div>
    </section>

    {/* Blog Grid */}
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 80}>
              <Link to={`/company/blogs/${post.slug}`} className="group block h-full">
                <GlassCard className="p-6 h-full flex flex-col transition-all duration-300 group-hover:border-primary/30">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                    <span className="font-semibold text-primary uppercase tracking-widest">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                    <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                      Read
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Blogs;
