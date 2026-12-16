import Link from "next/link";
import { ThemeToggle } from "./ui/toggle-theme";

const links = [
  { href: "/", label: "home" },
  { href: "/notes", label: "notes" },
  { href: "/about", label: "about" },
];

export function Header() {
  return (
    <header className="pt-6 flex items-center justify-between w-full">
      <nav aria-label="Main">
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="hover:text-neutral-500 dark:hover:text-neutral-300 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto sm:ml-0 sm:order-2 flex justify-end ">
        <ThemeToggle />
      </div>
    </header>
  );
}
