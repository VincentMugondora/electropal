import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F2F2]">
      <div className="text-center px-4">
        <h1 className="text-8xl md:text-9xl font-bold text-[#0072CE] mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl text-[#0A0A0A] mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="bg-[#0072CE] hover:bg-[#005ba3] text-white">
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
