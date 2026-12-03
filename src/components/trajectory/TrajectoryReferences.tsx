import type { TrajectoryDataset } from "@/lib/trajectory";

interface TrajectoryReferencesProps {
  references: NonNullable<TrajectoryDataset["references"]>;
  sourcesTitle: string;
}

export function TrajectoryReferences({ references, sourcesTitle }: TrajectoryReferencesProps) {
  const { contexts, notes, glossary, sources } = references;
  return (
    <div className="mt-5 space-y-4 border-t pt-3 text-xs leading-relaxed text-sena-gray-dark/90">
      <details>
        <summary className="cursor-pointer font-semibold text-sena-blue">Alcance y notas</summary>
        <div className="mt-2 space-y-2">
          {contexts.map(({ title, subtitle, horizon, description }) => (
            <section key={title}>
              <h4 className="font-semibold">{title}</h4>
              <p>{subtitle} · {horizon}</p>
              <p>{description}</p>
            </section>
          ))}
          <ul className="list-disc space-y-1 pl-4">
            {notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </div>
      </details>
      <details>
        <summary className="cursor-pointer font-semibold text-sena-blue">Glosario</summary>
        <dl className="mt-2 grid gap-2 sm:grid-cols-2">
          {glossary.map(({ term, definition }) => (
            <div key={JSON.stringify([term, definition])}>
              <dt className="font-semibold">{term}</dt>
              <dd>{definition}</dd>
            </div>
          ))}
        </dl>
      </details>
      <section>
        <h4 className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
          {sourcesTitle}
        </h4>
        <ul className="space-y-1.5 text-[11px]">
          {sources.map(({ text, url }) => (
            <li key={JSON.stringify([text, url])}>
              {text}{" "}
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-sena-blue underline underline-offset-2 hover:text-sena-green"
                >
                  {url}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
