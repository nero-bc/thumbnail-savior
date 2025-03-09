
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center py-20">
        <div className="text-center max-w-md px-4">
          <h1 className="text-8xl font-bold text-red-500 mb-4">404</h1>
          <div className="p-6 glass border-red-100 rounded-xl mb-6">
            <h2 className="text-2xl font-semibold mb-2">Page not found</h2>
            <p className="text-muted-foreground mb-6">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <Link to="/" className="py-3 px-6 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-all inline-block">
              Return to Home
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            Try checking the URL or navigating using the menu above.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
