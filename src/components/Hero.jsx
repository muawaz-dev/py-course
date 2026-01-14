import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto lg:px-12 px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium">Beginner Friendly Course</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Learn <span className="gradient-text">Python</span> from Scratch
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
              Master the world's most popular programming language with our comprehensive, 
              step-by-step course designed for absolute beginners.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="gradient-bg hover:opacity-90 transition-opacity text-lg px-8">
                <Link to="/buy">
                  Start Learning <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8">
                <Link to="/about">
                  <Play className="mr-2" size={20} /> Watch Preview
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 mt-12 justify-center lg:justify-start">
              <div>
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-muted-foreground text-sm">Students</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold">4.9</p>
                <p className="text-muted-foreground text-sm">Rating</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold">50+</p>
                <p className="text-muted-foreground text-sm">Hours</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-card rounded-2xl p-6 shadow-xl border border-border glow-effect animate-float">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-3 h-3 rounded-full bg-accent" />
              </div>
              <pre className="font-mono text-sm md:text-base overflow-x-auto">
                <code>
                  <span className="text-accent"># Welcome to Python!</span>{"\n"}
                  <span className="text-primary">def</span> <span className="text-foreground">greet</span>(name):{"\n"}
                  {"    "}<span className="text-primary">return</span> <span className="text-accent">"Hello, "</span> + name{"\n\n"}
                  <span className="text-foreground">message</span> = greet(<span className="text-accent">"Developer"</span>){"\n"}
                  <span className="text-primary">print</span>(message){"\n\n"}
                  <span className="text-muted-foreground"># Output: Hello, Developer</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
