import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
// import Footer from "../components/Footer";
// import Header from "../components/Header";

import appCss from "../styles.css?url";
import { THEME_INIT_SCRIPT } from "#/lib/theme-init-script";
import { NotFound } from "./-not-found";
import { Toaster } from "#/components/toast/toaster";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "TanStack Start Starter",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="font-sans antialiased">
        {/* <Header /> */}
        {children}
        {/* <Footer /> */}
        <Toaster />

        <Scripts />
      </body>
    </html>
  );
}
