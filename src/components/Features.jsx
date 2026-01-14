import { BookOpen, Code, Users, Trophy, Clock, Headphones } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "50+ Video Lessons",
    description: "Comprehensive video tutorials covering all Python fundamentals",
  },
  {
    icon: Code,
    title: "Hands-on Projects",
    description: "Build real-world projects to solidify your learning",
  },
  {
    icon: Users,
    title: "Community Access",
    description: "Join our Discord community of fellow learners",
  },
  {
    icon: Trophy,
    title: "Certificate",
    description: "Earn a certificate upon course completion",
  },
  {
    icon: Clock,
    title: "Lifetime Access",
    description: "Learn at your own pace with unlimited access",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Get help whenever you need it from our team",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to <span className="gradient-text">Succeed</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our course is packed with features designed to make your learning experience effective and enjoyable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="text-primary-foreground" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
