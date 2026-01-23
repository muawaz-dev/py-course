import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { useToast } from "@/hooks/use-toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom";
import { Layout } from "./Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import Study from "./pages/Study";
import Buy from "./pages/Buy";
import NotFound from "./pages/NotFound";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Refund from "./pages/Refund";
import RefundRequest from "./pages/RefundRequest";
import { useState, useLayoutEffect,useEffect } from "react";
const queryClient = new QueryClient();

const App = () => {
  const [paid, setPaid] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
    const { toast } = useToast();
  useEffect(()=>{
    toast({
      title: "Cannot test all features",
      description: "The Backend is not live so you cannot test all features right now.",
    });
  },[])
useLayoutEffect(() => {
  const fetchStatus = async () => {
    try {
      // First attempt
      let response = await fetch("/api/users/status");
      let data = await response.json();

      if (response.ok) {
        setPaid(data.data.paid);
        setLoggedIn(data.data.loggedIn);
        setLoading(false);
        return;
      }

      // Handle expired token
      if (response.status === 401 && data.type === "TokenExpiredError") {
        const refreshResponse = await fetch("/api/users/refresh-tokens", {
          method: "POST",
        });
        const refreshData = await refreshResponse.json();

        if (!refreshResponse.ok) throw refreshData;

        // Retry status after refreshing
        response = await fetch("/api/users/status");
        data = await response.json();

        if (!response.ok) throw data;

        setPaid(data.data.paid);
        setLoggedIn(data.data.loggedIn);
        setLoading(false);
        return;
      }

      // Other errors
      throw data;
    } catch (err) {
      setLoading(false);
      console.error(err);
    }
  };

  fetchStatus();
}, []);

  if (loading) {
    return null
  }

  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/" element={
          <Layout paid={paid}
            setPaid={setPaid}
            loggedIn={loggedIn}
            setLoggedIn={setLoggedIn} />}>
          <Route index element={<Index />} />
          <Route path="/about" element={<About paid={paid} />} />
          <Route path="/study" element={<Study />} />
          <Route path="/buy" element={<Buy setLoggedIn={setLoggedIn} />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setPaid={setPaid} setLoggedIn={setLoggedIn} />} />
          <Route path="/refund" element={<Refund paid={paid} />} />
          <Route path="/refund-request" element={<RefundRequest paid={paid} setPaid={setPaid} />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </>
    )
  )
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <RouterProvider router={router} />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
export default App;
