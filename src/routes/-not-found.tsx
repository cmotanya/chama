import ThemeToggle from "#/components/theme/theme-toggle";

export const NotFound = () => {
  return (
    <section className="relative mx-auto flex min-h-dvh max-w-6xl flex-col items-center justify-center gap-10 px-8 lg:flex-row lg:gap-16">
      <div className="text-center">
        <span className="bg-error-surface text-error inline-block rounded-full px-3 py-1 font-medium tracking-wider uppercase">
          Error 404
        </span>
        <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="text-muted-foreground mt-2 leading-snug sm:text-lg">
          We couldn&apos;t find the page you were looking for. It may have moved
          or the address may be incorrect.
        </p>

        <a
          href="/"
          className="bg-primary text-primary-foreground mt-8 inline-flex items-center justify-center rounded-2xl px-6 py-3 font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Return Home
        </a>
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
