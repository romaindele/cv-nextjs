import { cvData } from "./lib/data";
import { ThemeToggle } from "./ui/theme-toggle";

export default function CVPage() {
  return (
    <main className="space-y-8 text-sm">
      <header className="border-b pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{cvData.name}</h1>
            <p className="font-semibold">{cvData.title}</p>
          </div>
          <ThemeToggle />
        </div>
        <p className="mt-2">{cvData.bio}</p>
      </header>

      <section>
        <h2 className="mb-2 text-base font-bold uppercase underline">
          Contact
        </h2>
        <ul className="list-disc pl-5">
          {cvData.contact.map((item) => (
            <li key={item.label}>
              <strong>{item.label} :</strong>{" "}
              {item.href ? (
                <a href={item.href} className="underline">
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 text-base font-bold uppercase underline">
          Expériences professionnelles
        </h2>
        <div className="space-y-4">
          {cvData.experiences.map((exp, i) => (
            <article key={i}>
              <h3 className="font-bold">
                {exp.role} — {exp.place} ({exp.period})
              </h3>
              <ul className="list-disc pl-5">
                {exp.tasks.map((task, j) => (
                  <li key={j}>{task}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-base font-bold uppercase underline">
          Diplômes et Formations
        </h2>
        <ul className="list-disc pl-5">
          {cvData.education.map((edu, i) => (
            <li key={i}>
              <strong>{edu.degree}</strong> — {edu.school} ({edu.period})
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 text-base font-bold uppercase underline">
          Compétences & Outils
        </h2>
        <p>
          <strong>Technologies :</strong> {cvData.skills.join(", ")}
        </p>
        <p>
          <strong>Environnements :</strong> {cvData.tools.join(", ")}
        </p>
        <p>
          <strong>Atouts :</strong> {cvData.softSkills.join(", ")}
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-base font-bold uppercase underline">
          Langues & Centres d&apos;intérêt
        </h2>
        <p>
          <strong>Langues :</strong> {cvData.languages.join(", ")}
        </p>
        <p>
          <strong>Intérêts :</strong> {cvData.interests.join(", ")}
        </p>
      </section>

      <footer className="border-t pt-4 text-xs opacity-75">
        Site statique écoresponsable — 0 image, 0 police externe, 0 tracking.
      </footer>
    </main>
  );
}
