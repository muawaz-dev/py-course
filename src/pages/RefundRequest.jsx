import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const RefundRequest = ({ paid, setPaid }) => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const params = new URLSearchParams(formData)

        const response = await fetch("/api/stripe/refund-request",
            {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: params.toString()

            }
        )
        const status = response.ok
        const data = await response.json()
        if (status) {
            toast({
                title: "Success",
                description: "Refund in processing!",
            });
            setLoading(false);
            setPaid(false);
            navigate("/");
        }
        else {
            toast({
                title: "Could Not Proccess",
                description: data.message,
                variant: "destructive"
            })
            setLoading(false)
        }

    };
    return (
        <div className="min-h-screen bg-background flex flex-col">

            <main className="flex-1 flex items-center justify-center px-4 py-20">
                <div className="max-w-md w-full">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-display font-bold text-foreground mb-2">
                            Refund your payment
                        </h1>
                        <p className="text-muted-foreground">
                            Email us for any suggestions
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-8 space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-foreground">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium text-foreground">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="••••••••"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full gradient-bg hover:opacity-90 transition-opacity"
                        >
                            {loading ? "Processing..." : "Refund"}
                        </Button>

                        
                            <p className="text-center text-muted-foreground text-sm">
                                Changed your mind?{" "}
                                <Link to="/study" className="text-primary hover:underline">
                                    Resume studying
                                </Link>
                            </p>
                        
                    </form>
                </div>
            </main>

        </div>
    );
};

export default RefundRequest;
