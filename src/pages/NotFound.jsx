import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const NotFound = () => {
  return (
    <>
      <SEO
        title="404 - Page Not Found | ShilshaTech"
        description="The page you are looking for does not exist or has been moved."
        keywords="404, page not found, error"
        canonical="https://www.shilshatech.com/404"
      />
      <main
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-slate-50
          text-slate-900
          dark:bg-[#050b14]
          dark:text-white
          px-4
        "
      >
        <div className="text-center">
          <h1 className="text-9xl font-bold text-[#276ea5] dark:text-[#60a5fa] mb-4">
            404
          </h1>
          <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="
              inline-block
              px-6
              py-3
              bg-[#276ea5]
              hover:bg-[#1f5a8a]
              text-white
              rounded-lg
              transition-colors
              duration-200
              dark:bg-[#60a5fa]
              dark:hover:bg-[#3b82f6]
            "
          >
            Go to Homepage
          </Link>
        </div>
      </main>
    </>
  );
};

export default NotFound;
