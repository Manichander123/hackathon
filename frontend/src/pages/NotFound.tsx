import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="text-center px-4 max-w-2xl">
          <div className="mb-8">
            <Search className="h-24 w-24 mx-auto text-muted-foreground/50 mb-4" />
            <h1 className="text-8xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">404</h1>
            <h2 className="text-3xl font-bold text-foreground mb-2">Page Not Found</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>
          </div>
          <div className="flex gap-4 justify-center">
            <Link to="/">
              <Button className="bg-gradient-primary hover:opacity-90 transition-all duration-200 gap-2">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
