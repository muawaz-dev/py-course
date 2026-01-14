import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Success = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
          </div>
          
          <h1 className="text-3xl font-display font-bold text-foreground">
            Payment Request forwarded!
          </h1>
          
          <p className="text-muted-foreground text-lg">
            Thank you for your purchase! You will recieve an email when your purchase has been registerd.
          </p>
          
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <h2 className="font-semibold text-foreground">What's Next?</h2>
            <ul className="text-left text-muted-foreground space-y-2">
              <li>• Check your email for course access details</li>
              <li>• Join our community Discord server</li>
            </ul>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link to="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </main>
  
    </div>
  );
};

export default Success;
