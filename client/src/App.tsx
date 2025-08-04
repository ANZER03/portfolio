import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import ProjectDetails from "@/pages/project-details";
import Navbar from "@/components/navbar";
import { Footer } from "@/components/ui/large-name-footer";
import LandingPage from "@/pages/landing-page";
import BlogPostPage from "@/pages/blog-post";
import { ThemeProvider } from "@/components/theme-provider";
import AuroraDemo from "@/pages/AuroraDemo";
import { AuroraBackground } from "./components/ui/aurora-background";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/projects/:id" component={ProjectDetails} />
      <Route path="/blog/:id" component={BlogPostPage} />
      {/* <Route path="/aurora" component={AuroraDemo} /> */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Smooth scroll when clicking anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      
      if (anchor) {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        const targetElement = document.querySelector(targetId!);
        
        if (targetElement) {
          window.scrollTo({
            top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <ThemeProvider defaultTheme="light" storageKey="theme">
      <QueryClientProvider client={queryClient}>
        <div className="relative flex flex-col min-h-screen font-sans antialiased bg-background text-foreground">
          <Navbar />
          <main className="flex-grow relative z-10">
            <Router />
          </main>
          <Footer />
          <Toaster />
        </div>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
