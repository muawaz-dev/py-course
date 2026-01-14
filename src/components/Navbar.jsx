import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Navbar = ({ paid, setPaid,loggedIn ,setLoggedIn}) => {
    const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const links = [
    !paid?
    { name: "Home", path: "/" }:
      {
        name: "Study", path: "/study"
      },
    { name: "About", path: "/about" },
 
    { name: "Refund Policy", path: "/refund" },
  ];
  if(!paid){
    links.push(  
      { name: "Buy Now", path: "/buy" } 
    )
  }

  const isActive = (path) => location.pathname === path;

  async function handleLogout() {
    try {
      const response = await fetch("/api/users/logout",
        {
          method: "POST"
        }
      )
      const data = response.json()
      if (response.ok) {
        toast({
          title: "Success",
          description: "Logged out successfully!",
        });
        setLoggedIn(false)
        setPaid(false)
      }
      else{
        console.log(data)
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
              <span className="font-mono font-bold text-primary-foreground">Py</span>
            </div>
            <span className="font-display font-bold text-xl">PyMaster</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-medium transition-colors hover:text-primary ${isActive(link.path) ? "text-primary" : "text-muted-foreground"
                  }`}
              >
                {link.name}
              </Link>
            ))}
            {loggedIn ? (
              <Button
                onClick={handleLogout}
                className="bg-black text-white hover:bg-destructive hover:text-destructive-foreground transition-colors"
              >
                Logout
              </Button>
            ) : (
              <Button asChild className="gradient-bg hover:opacity-90 transition-opacity">
                <Link to="/login">Login</Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-medium py-2 transition-colors hover:text-primary ${isActive(link.path) ? "text-primary" : "text-muted-foreground"
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <Button asChild className="gradient-bg hover:opacity-90 transition-opacity w-full">
                <Link to="/buy" onClick={() => setIsOpen(false)}>Get Started</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
