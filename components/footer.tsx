import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/lib/config";

const linkClass = "hover:text-neutral-800 dark:hover:text-white transition-colors";

export function Footer() {

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 ">
      <div className="order-2 sm:order-1">
        {personalInfo.name} - {currentYear}
      </div>
      <div className="flex gap-4 order-1 sm:order-2">
        <a href={personalInfo.social.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Github size={24} aria-hidden="true" />
        </a>
        <a href={personalInfo.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Linkedin size={24} aria-hidden="true" />
        </a>
        <a href={`mailto:${personalInfo.email}`} aria-label="Email" className={linkClass}>
          <Mail size={24} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
