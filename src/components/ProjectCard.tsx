import Image from "next/image";
import type { Project } from "@/lib/content";
import { Arrow } from "./icons";
import ProjectArt from "./ProjectArt";

// Projects without a screen of their own show what using them looks like.
const CODE: Partial<Record<Project["id"], string>> = {
  devdrop: `$ curl -X POST your-domain.com/upload \\
    -H "Authorization: Bearer ···" \\
    -H "x-filename: photo.png" \\
    --data-binary @photo.png

{ "url": "your-domain.com/files/photo.png" }`,
  djs14: `new Command({
  name: "ping",
  category: "General",
  runSlash: async (client, interaction) => {
    await new CreateMessage({
      embeds: [{ title: "Pong" }],
    }).send(interaction);
  },
});`,
};

export default function ProjectCard({ project, number }: { project: Project; number: number }) {
  const { id, name, kind, summary, status, tags, link, image, color } = project;
  const code = CODE[id];
  return (
    <article id={id} className="card" style={{ "--color": color } as React.CSSProperties}>
      <div className="card-head label">
        <span className="card-number">{String(number).padStart(2, "0")}</span>
        <span>{kind}</span>
      </div>
      <div className="card-media" data-reveal="">
        {image ? (
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
        ) : code ? (
          <pre>{code}</pre>
        ) : (
          <div className="card-art">
            <ProjectArt id={id} />
          </div>
        )}
      </div>
      <div className="card-body">
        <span className="tile">
          <ProjectArt id={id} />
        </span>
        <h3>
          {name[0]}
          <span>{name[1]}</span>
        </h3>
        <p>{summary}</p>
        <ul className="tags">
          <li className="tag-status">{status}</li>
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {link && (
          <a className="card-link label" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label} <Arrow size={13} />
          </a>
        )}
      </div>
    </article>
  );
}
