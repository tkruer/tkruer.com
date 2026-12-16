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
          sameAs: [personalInfo.social.github, personalInfo.social.linkedin].filter(Boolean),
        }}
      />
      <h1 className="text-4xl font-bold mt-16 mb-4">{personalInfo.name}</h1>
      <p className="text-lg mb-12">
        {personalInfo.title}
      </p>
      <section aria-label="Notes" className="space-y-6">
        <Notes />
      </section>
    </main>
  )
}
