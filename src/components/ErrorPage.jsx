// src/components/ErrorPage.jsx
import { Link, useRouteError } from "react-router";
import { Globe2, Compass, EarthIcon } from "lucide-react";

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <main className="w-full h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 text-center px-6">
      {/* Fun Icon */}
      <div className="animate-bounce mb-6">
        <Globe2 size={72} className="text-primary drop-shadow-md" />
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-3">
        Oops... You’ve wandered off the trail! 🏕️
      </h1>

      {/* Subtitle */}
      <p className="text-muted-foreground max-w-lg mb-6">
        Looks like this page got lost somewhere between Bali and the Himalayas.  
        <br /> Don’t worry — our compass is still pointing home.
      </p>

      {/* Error Details (optional in dev mode) */}
      {process.env.NODE_ENV === "development" && error && (
        <pre className="bg-muted text-left rounded-md p-3 mb-6 max-w-lg overflow-x-auto text-sm text-muted-foreground border">
          {error.statusText || error.message}
        </pre>
      )}

      {/* Redirect Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
      >
        <EarthIcon size={20} />
        Take me home ✈️
      </Link>

      {/* Footer Fun Text */}
      <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Compass size={16} />
        <span>Pro tip: Next time, bring snacks for the journey.</span>
      </div>
    </main>
  );
}
