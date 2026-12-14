import Image from "next/image";
import { Arrow } from "./icons";

const shots = [
  {
    src: "/images/readguard-demo-report.png",
    alt: "ReadGuard live demo report: a real scan of a test AWS account read 100 items in 23 seconds and flagged a base64-encoded resource tag as high risk, with the exact text the agent would read, the rule hits and the Claude Haiku 4.5 judge's verdict",
    caption: "Live demo report · readguard.amplify.app",
    width: 1960,
    height: 1530,
  },
  {
    src: "/images/readguard-benchmark.png",
    alt: "ReadGuard results on the public LogJack benchmark: version 2 caught 29 of 32 attacks with 0 of 10 false alarms in each of three runs, with the caveat and the three missed cases listed",
    caption: "LogJack benchmark results, caveat included",
    width: 1960,
    height: 1660,
  },
] as const;

export function ReadGuardShowcase({ compact = false }: { compact?: boolean }) {
  const list = compact ? shots.slice(0, 1) : shots;
  return (
    <>
      {list.map((shot) => (
        <figure className="gemini-showcase readguard-showcase" key={shot.src}>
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
              width={shot.width}
              height={shot.height}
              sizes={compact ? "(max-width:900px) 90vw, 600px" : "(max-width:900px) 90vw, 850px"}
            />
          </a>
          <figcaption>
            <span>{shot.caption}</span>
            <a href="https://readguard.amplify.app" target="_blank" rel="noreferrer">
              Open the live site <Arrow diagonal />
            </a>
          </figcaption>
        </figure>
      ))}
    </>
  );
}
