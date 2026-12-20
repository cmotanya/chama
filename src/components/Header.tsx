import ThemeToggle from "./theme/theme-toggle";

export default function Header() {
  return (
    <header className="px-4">
      <nav>
        <a href="/about">about</a>
      </nav>
      <ThemeToggle />
    </header>
  );
}
