import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Heart, Zap, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Clear Goals",
    description: "Every lesson is designed with a specific learning outcome in mind.",
  },
  {
    icon: Heart,
    title: "Passion for Teaching",
    description: "We love making complex concepts simple and accessible.",
  },
  {
    icon: Zap,
    title: "Practical Focus",
    description: "Learn by doing with real-world projects and exercises.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "Join a supportive community of learners and mentors.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About <span className="gradient-text">PyMaster</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                We're on a mission to make programming education accessible to everyone. 
                Our Python course is designed specifically for beginners who want to learn 
                coding from scratch, without any prior experience.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    PyMaster was founded in 2020 by a group of passionate software engineers 
                    who noticed a gap in programming education. Most courses either assumed 
                    prior knowledge or moved too fast for true beginners.
                  </p>
                  <p>
                    We decided to create a course that starts from absolute zero and builds 
                    up knowledge step by step. Every concept is explained clearly, with 
                    plenty of examples and hands-on practice.
                  </p>
                  <p>
                    Today, we've helped over 10,000 students from all backgrounds learn Python 
                    and start their programming journey. Many have gone on to land their 
                    first tech jobs or automate their daily work.
                  </p>
                </div>
              </div>
              <div className="bg-card p-8 rounded-2xl border border-border">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold gradient-text">10K+</p>
                    <p className="text-muted-foreground">Students Taught</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold gradient-text">50+</p>
                    <p className="text-muted-foreground">Hours of Content</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold gradient-text">4.9</p>
                    <p className="text-muted-foreground">Average Rating</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold gradient-text">95%</p>
                    <p className="text-muted-foreground">Completion Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Values</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These core principles guide everything we do at PyMaster.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl border border-border text-center hover:border-primary/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                    <value.icon className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Us?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Start your Python journey today and become part of our growing community of learners.
            </p>
            <Button asChild size="lg" className="gradient-bg hover:opacity-90 transition-opacity text-lg px-8">
              <Link to="/buy">Get Started Now</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
