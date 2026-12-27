import { Button } from "#/components/ui/button";
import { welcomeFn } from "#/server/auth.functions";
import { cn } from "#/lib/utils";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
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
    body: "Bring contributions and group updates together, so your chama can work toward shared goals.",
    imgSrc: "/group.svg",
    imgAlt: "Chama members working together",
  },
  {
    id: "records",
    title: "Keep every record clear",
    body: "Give members one place to review group records and understand the latest updates.",
    imgSrc: "/records.svg",
    imgAlt: "Organized records for a chama",
  },
  {
    id: "security",
    title: "Your PIN keeps access simple",
    body: "Sign in quickly with your PIN and keep your account protected.",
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

  const handleSkip = async () => {
    await welcomeFn();
    await router.navigate({ to: "/sign-in" });
  };

  const handleNext = async () => {
    if (lastSlide) {
      await welcomeFn();
      await router.navigate({ to: "/sign-in" });
      return;
    }
    setActiveIndex((prev) => Math.min(prev + 1, slides.length - 1));
  };

  return (
    <section className="bg-background text-foreground relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center space-y-10 px-6 pt-10 pb-5">
      <button
        type="button"
        onClick={handleSkip}
        className={cn("ml-auto font-medium", lastSlide && "hidden")}
      >
        Skip
      </button>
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
        {buttonLabel} <FontAwesomeIcon icon={faArrowRight} className={cn(lastSlide && "hidden")} />
      </Button>
    </section>
  );
}
