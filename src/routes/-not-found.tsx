import ThemeToggle from "#/components/theme/theme-toggle";
import { Button } from "#/components/ui/button";
import { Link } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export const NotFound = () => {
  return (
    <section className="relative mx-auto flex min-h-dvh max-w-6xl flex-col items-center justify-center gap-10 px-8 lg:flex-row lg:gap-16">
      <div className="space-y-10 text-center">
        <div>
          <span className="bg-error-surface text-error inline-block rounded-full px-3 py-1 font-medium tracking-wider uppercase">
            Error 404
          </span>
          <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-4xl">
            Page not found
          </h1>
          <p className="text-muted-foreground mt-2 leading-snug sm:text-lg">
            We couldn't find the page you were looking for. It may have moved or
            the address may be incorrect.
          </p>
        </div>

        <Button asChild>
          <Link to="/sign-in">
            Sign in <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </Button>
      </div>

      <img
        src="/not-found.svg"
        alt="Illustration indicating page not found"
        className="h-full w-full max-w-sm object-contain sm:max-w-md lg:max-w-md"
      />

      <ThemeToggle className="absolute right-4 bottom-4" />
    </section>
  );
};
