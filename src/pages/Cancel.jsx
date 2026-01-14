import { Link } from "react-router-dom";
import { XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Cancel = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-destructive/20 rounded-full flex items-center justify-center">
              <XCircle className="w-12 h-12 text-destructive" />
            </div>
          </div>
          
          <h1 className="text-3xl font-display font-bold text-foreground">
            Payment Cancelled
          </h1>
          
          <p className="text-muted-foreground text-lg">
            Your payment was cancelled. No charges have been made to your account.
          </p>
          
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <h2 className="font-semibold text-foreground">Need Help?</h2>
            <p className="text-muted-foreground text-sm">
              If you experienced any issues during checkout or have questions about the course, 
              please don't hesitate to reach out to our support team.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link to="/buy">Try Again</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </main>
      
    </div>
  );
};

export default Cancel;
