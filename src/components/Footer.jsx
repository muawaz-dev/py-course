import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                <span className="font-mono font-bold text-primary-foreground">Py</span>
              </div>
              <span className="font-display font-bold text-xl">PyMaster</span>
            </Link>
            <p className="text-muted-foreground max-w-md">
              Start your programming journey with Python. Learn from scratch with our comprehensive beginner-friendly course.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
              <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
              <Link to="/buy" className="text-muted-foreground hover:text-primary transition-colors">Buy Course</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-muted-foreground">
              <p>support@pymaster.com</p>
              <p>Follow us on social media</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PyMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
