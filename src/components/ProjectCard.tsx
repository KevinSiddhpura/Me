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
  "techno-bot": `/setup         every feature on one page
/moderation    warn, time out, ban
/ticket        add people, rename, close
/giveaway      start, end, reroll
/applications  build forms, see answers
/voicerooms    temporary rooms to talk
/automod       stop spam and invites`,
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

export default function ProjectCard({ project }: { project: Project }) {
  const { id, name, kind, summary, status, tags, link, image, color, wide } = project;
  const code = CODE[id];
  return (
    <article
      id={id}
      className={wide ? "card card-wide" : "card"}
      style={{ "--color": color } as React.CSSProperties}
      data-linked={link ? "" : undefined}
    >
      <div className="card-head">
        <span className="tile">
          <ProjectArt id={id} />
        </span>
        <div>
          <h3>{name}</h3>
          <p className="label">{kind}</p>
        </div>
      </div>
      <p className="card-summary">{summary}</p>
      <ul className="tags">
        <li className="tag-status">{status}</li>
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="card-media" data-reveal="">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={wide ? "(max-width: 1240px) 100vw, 50vw" : "(max-width: 700px) 100vw, (max-width: 1240px) 50vw, 25vw"}
          />
        ) : code ? (
          <pre>{code}</pre>
        ) : (
          <div className="card-art">
            <ProjectArt id={id} />
          </div>
        )}
      </div>
      {link && (
        <a className="card-link" href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
          <Arrow size={16} />
        </a>
      )}
    </article>
  );
}
