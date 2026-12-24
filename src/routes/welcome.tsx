import { Button } from "#/components/ui/button";
import { cn } from "#/lib/utils";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/welcome")({
  component: WelcomePage,
});

type slide = {
  id: string;
  title: string;
  body: string;
  imgSrc: string;
  imgAlt: string;
};
const slides: slide[] = [
  {
    id: "savings",
    title: "Save together, stay aligned",
    body: "   Keep contributions and group updates organized in one shared space, so everyone stays in the loop.",
    imgSrc: "/group.svg",
    imgAlt: "Chama members working together",
  },
  {
    id: "records",
    title: "Clear records for everyone",
    body: "See real-time balances, payouts, and history anytime so every member knows where the group stands.",
    imgSrc: "/records.svg",
    imgAlt: "Organized records for a chama",
  },
  {
    id: "security",
    title: "Protected by your PIN",
    body: "Sign in fast and keep your chama’s finances secure with quick, reliable PIN protection.",
    imgSrc: "/security.svg",
    imgAlt: "Secure sign-in with a PIN",
  },
];

function WelcomePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  const router = useRouter();

  const lastSlide = activeIndex === slides.length - 1;
  const currentSlide = slides[activeIndex];
  const buttonLabel =
    activeIndex === 0 ? "Get Started" : lastSlide ? "Finish" : "Next";

  const handleNext = () => {
    if (lastSlide) {
      router.navigate({ to: "/sign-in" });
      return;
    }
    setActiveIndex((prev) => Math.min(prev + 1, slides.length));
  };

  return (
    <section className="bg-background text-foreground relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center space-y-10 px-6 pt-10 pb-5">
      <Link
        to="/sign-in"
        className={cn(
          "ml-auto flex items-center font-medium",
          lastSlide && "hidden",
        )}
      >
        {" "}
        {lastSlide ? "" : "Skip"}
      </Link>
      <img
        src={currentSlide.imgSrc}
        className="bg-card border-border rounded-xl border p-2"
      />

      <div className="space-y-1 px-4">
        <h1 className="text-center text-[32px] leading-tight font-semibold tracking-tight text-balance">
          {currentSlide.title}
        </h1>

        <p className="text-muted-foreground">{currentSlide.body}</p>
      </div>

      <div className="flex items-center justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            type="button"
            key={slide.id}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeIndex ? "step" : undefined}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "bg-primary h-2.5 rounded-full transition-all duration-200 ease-in-out",
              index === activeIndex
                ? "bg-primary ring-offset-background ring-primary w-8 ring-2 ring-offset-2"
                : "w-2.5",
            )}
          />
        ))}
      </div>

      <Button onClick={handleNext} className="mt-auto w-full">
        {buttonLabel} <ArrowRight className={cn(lastSlide && "hidden")} />
      </Button>
    </section>
  );
}
