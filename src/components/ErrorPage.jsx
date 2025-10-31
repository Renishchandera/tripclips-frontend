// src/components/ErrorPage.jsx
import { Link, useRouteError, useNavigate } from "react-router";
import { Globe2, Home, ArrowLeft, Map, Mountain, Compass, Camera, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();
  
  console.error(error);

  const funnyMessages = [
    "Even the best travelers sometimes take wrong turns!",
    "This page is on a coffee break ☕ - let's find another adventure!",
    "Lost? Don't worry, even Columbus got lost and found something amazing!",
    "This path seems to have wandered off without a map...",
    "Adventure is out there! (Just not on this page)",
    "Looks like this destination is still under construction by mountain goats 🐐",
    "The trail disappeared! Time to blaze a new one!",
    "This page went on a hike and forgot to leave breadcrumbs..."
  ];

  const randomMessage = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];

  return (
    <main className="w-full h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background to-muted/50 dark:from-gray-900 dark:to-gray-800 text-center px-6">
      
      {/* Animated Icon */}
      <div className="animate-bounce mb-8">
        <Globe2 size={72} className="text-primary drop-shadow-md" />
      </div>

      {/* Error Code */}
      <div className="mb-6">
        <span className="inline-block bg-muted text-foreground px-4 py-2 rounded-full text-sm font-medium border mb-4">
          Error {error?.status || "404"} • Lost & Found
        </span>
      </div>

      {/* Main Title */}
      <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-4 leading-tight">
        Oops... You've Wandered 
        <span className="block text-primary mt-2">
          Off the Trail! 🏕️
        </span>
      </h1>

      {/* Funny Message */}
      <p className="text-muted-foreground text-lg max-w-lg mb-8 leading-relaxed">
        {randomMessage}
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
        <Button
          onClick={() => navigate(-1)}
          size="lg"
          className="px-8 py-3 rounded-full font-semibold group"
        >
          <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Go Back
        </Button>
        
        <Button
          asChild
          size="lg"
          variant="outline"
          className="px-8 py-3 rounded-full font-semibold group"
        >
          <Link to="/">
            <Home className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            Take Me Home
          </Link>
        </Button>
      </div>

      {/* Quick Navigation */}
      <div className="bg-card border rounded-xl p-6 mb-8 shadow-sm max-w-md">
        <h3 className="font-semibold text-foreground mb-4 flex items-center justify-center gap-2">
          <Map className="h-5 w-5 text-muted-foreground" />
          Quick Navigation
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: "Explore", path: "/", icon: Compass },
            { name: "Places", path: "/places", icon: Camera },
            { name: "Trails", path: "/subscriptions", icon: Mountain },
            { name: "Saved", path: "/saved", icon: Coffee },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className="flex flex-col items-center gap-2 p-3 rounded-lg bg-background border hover:bg-muted/50 transition-all duration-200 group"
              >
                <Icon className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
                <span className="text-sm font-medium text-foreground">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Error Details (Development Only) */}
      {process.env.NODE_ENV === "development" && error && (
        <div className="bg-muted border rounded-xl p-4 mb-6 text-left max-w-lg">
          <h4 className="font-semibold text-foreground mb-2">
            Developer Details
          </h4>
          <pre className="text-sm text-muted-foreground overflow-x-auto whitespace-pre-wrap text-xs">
            {error.statusText || error.message}
            {error.data && `\nData: ${JSON.stringify(error.data, null, 2)}`}
          </pre>
        </div>
      )}

      {/* Footer */}
      <div className="text-muted-foreground text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Compass size={16} />
          <span>Pro tip: Next time, bring snacks for the journey.</span>
        </div>
        <p className="italic">
          "Not all those who wander are lost, but this page definitely is!"
        </p>
      </div>
    </main>
  );
}