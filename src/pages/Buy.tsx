import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Shield, Clock, Headphones } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const features = [
  "50+ hours of HD video content",
  "Downloadable resources & code files",
  "6 real-world projects",
  "Certificate of completion",
  "Private Discord community access",
  "Lifetime access & updates",
  "24/7 support",
  "30-day money-back guarantee",
];

const Buy = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handlePayPalClick = () => {
    setIsLoading(true);
    // Simulate PayPal redirect
    toast({
      title: "Redirecting to PayPal",
      description: "You will be redirected to PayPal to complete your purchase.",
    });
    
    // In production, this would redirect to PayPal checkout
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Demo Mode",
        description: "This is a demo. PayPal integration requires backend setup.",
        variant: "destructive",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Get <span className="gradient-text">Lifetime Access</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                One-time payment. No subscriptions. Learn Python at your own pace with unlimited access.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Pricing Card */}
                <div className="bg-card rounded-2xl border-2 border-primary p-8 relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="gradient-bg text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      BEST VALUE
                    </span>
                  </div>

                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">Complete Python Course</h2>
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-muted-foreground line-through text-2xl">$199</span>
                      <span className="text-5xl font-bold gradient-text">$49</span>
                    </div>
                    <p className="text-muted-foreground mt-2">One-time payment</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <Check className="text-accent flex-shrink-0" size={20} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={handlePayPalClick}
                    disabled={isLoading}
                    className="w-full h-14 text-lg gradient-bg hover:opacity-90 transition-opacity"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <>
                        <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797H9.4l-1.36 7.059-.15.704-.26 1.243z"/>
                        </svg>
                        Pay with PayPal
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground mt-4">
                    Secure payment powered by PayPal
                  </p>
                </div>

                {/* Benefits Card */}
                <div className="space-y-6">
                  <div className="bg-card rounded-xl border border-border p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                        <Shield className="text-primary-foreground" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">30-Day Money-Back Guarantee</h3>
                        <p className="text-muted-foreground">
                          Not satisfied? Get a full refund within 30 days, no questions asked.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card rounded-xl border border-border p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="text-primary-foreground" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Lifetime Access</h3>
                        <p className="text-muted-foreground">
                          Pay once, access forever. Includes all future updates and new content.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card rounded-xl border border-border p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                        <Headphones className="text-primary-foreground" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Priority Support</h3>
                        <p className="text-muted-foreground">
                          Get help from our team of experienced Python developers anytime.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="mt-16">
                <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-semibold mb-2">Do I need any prior experience?</h3>
                    <p className="text-muted-foreground">No! This course is designed for complete beginners with zero coding experience.</p>
                  </div>
                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-semibold mb-2">How long do I have access?</h3>
                    <p className="text-muted-foreground">Forever! Once you purchase, you have lifetime access to all content and future updates.</p>
                  </div>
                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-semibold mb-2">Can I get a certificate?</h3>
                    <p className="text-muted-foreground">Yes! You'll receive a certificate of completion once you finish the course.</p>
                  </div>
                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-semibold mb-2">What if I have questions?</h3>
                    <p className="text-muted-foreground">You can ask questions in our Discord community or contact our support team anytime.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Buy;
