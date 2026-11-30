import Image from "next/image";
import { Arrow } from "./icons";

const shots = [
  {
    src: "/images/orkaos-home.png",
    alt: "OrkaOS start page: a Google Workspace-first app suite with a sidebar for the 20-app catalog, rollout planning, and badges for Built for Google Workspace and Powered by AWS",
    caption: "OrkaOS · orkaos.com",
    href: "https://orkaos.com",
  },
  {
    src: "/images/orka-sonar-home.png",
    alt: "Orka Sonar landing page: AI utilization coaching for Google Workspace, showing realized versus unrealized value of a team's AI tokens",
    caption: "Orka Sonar · built with AWS's engineering team",
    href: "https://orkasonar.vercel.app/",
  },
] as const;

export function OrkaShowcase({ compact = false }: { compact?: boolean }) {
  const list = compact ? shots.slice(0, 1) : shots;
  return (
    <>
      {list.map((shot) => (
        <figure className="gemini-showcase" key={shot.src}>
          <a
            className="gemini-dashboard-preview"
            href={shot.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full-size screenshot: ${shot.caption}`}
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={2880}
              height={1800}
              sizes={compact ? "(max-width:900px) 90vw, 560px" : "(max-width:900px) 90vw, 850px"}
            />
          </a>
          <figcaption>
            <span>{shot.caption}</span>
            <a href={shot.href} target="_blank" rel="noreferrer">
              Visit live site <Arrow diagonal />
            </a>
          </figcaption>
        </figure>
      ))}
    </>
  );
}
