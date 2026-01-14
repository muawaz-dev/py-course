import { Link } from "react-router-dom";
import { ShieldCheck, Clock, RefreshCw, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Refund = ({ paid }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">

      <main className="flex-1 py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 gradient-bg rounded-full flex items-center justify-center">
                <ShieldCheck className="w-10 h-10 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">
              Refund Policy
            </h1>
            <p className="text-xl text-muted-foreground">
              Your satisfaction is our priority
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">30-Day Full Refund</h2>
                <p className="text-muted-foreground">No questions asked</p>
              </div>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              We offer a <span className="text-foreground font-semibold">100% money-back guarantee</span> within
              30 days of your purchase. If you're not completely satisfied with the Python Beginners Course
              for any reason, simply click the button below, enter your account details and we'll issue a full refund.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-card border border-border rounded-xl p-6">
              <RefreshCw className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Easy Process</h3>
              <p className="text-muted-foreground">
                Contact us through our email or our support portal for other queries.We process all refunds within 5-7 business days.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Contact Support</h3>
              <p className="text-muted-foreground">
                You will recieve an email from support@pymaster.com with your order details when the refund will be confirmed.
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-4">Refund Terms</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Refund requests must be made within 30 days of the original purchase date.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Refunds are processed to the original payment method used during purchase.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Upon refund, access to the course materials will be revoked.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Each customer is eligible for one refund per course purchase.
              </li>
            </ul>
          </div>
          {paid &&
            <div className="text-center mt-12">

              <p className="text-muted-foreground mb-4">Want a refund? no problem.</p>
              <Button asChild className="gradient-bg hover:opacity-90 transition-opacity">
                <Link to="/refund-request">Get a full refund</Link>
              </Button>
            </div>}
        </div>
      </main>


    </div>
  );
};

export default Refund;
