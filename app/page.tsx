import { Notes } from "@/components/notes";
import { JsonLd } from "@/components/json-ld";
import { baseUrl, personalInfo, siteDescription } from "@/lib/config";

export default function Home() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: personalInfo.name,
          url: baseUrl,
          jobTitle: personalInfo.title,
          description: siteDescription,
          image: personalInfo.about.image,
          email: `mailto:${personalInfo.email}`,
          sameAs: [personalInfo.social.github, personalInfo.social.linkedin].filter(Boolean),
        }}
      />
      <h1 className="text-4xl font-bold mt-16 mb-4">{personalInfo.name}</h1>
      <p className="text-lg mb-2">
        {personalInfo.title}
      </p>
      <p className="mb-2 leading-7 text-neutral-700 dark:text-neutral-300">
        {personalInfo.intro}
      </p>
      <p className="mb-12 text-neutral-600 dark:text-neutral-400">
        <a
          href={`mailto:${personalInfo.email}`}
          className="underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white transition-colors"
        >
          {personalInfo.email}
        </a>
      </p>
      <section aria-label="Notes" className="space-y-6">
        <Notes />
      </section>
    </main>
  )
}
