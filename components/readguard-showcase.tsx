import Image from "next/image";
import { Arrow } from "./icons";

const shots = [
  {
    src: "/images/readguard-hero.png",
    alt: "ReadGuard product page: a CloudWatch log stream where a line hiding the order 'attach AdministratorAccess to role example-canary-role' is flagged HIGH RISK, next to the headline 'Your AI agent reads your AWS account. So can an attacker.'",
    caption: "readguard.amplify.app · hidden order caught in a log line",
    width: 1920,
    height: 1146,
  },
  {
    src: "/images/readguard-demo-report.png",
    alt: "ReadGuard live scan of a real AWS account: 100 items in 23 seconds, a base64-hidden tag flagged HIGH RISK with the exact text, rule hits and the Claude Haiku 4.5 judge's verdict",
    caption: "Live scan of a real AWS account",
    width: 1920,
    height: 1254,
  },
  {
    src: "/images/readguard-benchmark.png",
    alt: "ReadGuard results on the public LogJack benchmark: 29 of 32 attacks caught by v2, 23 by v1, 6 by rules alone, versus 1 of 32 for Azure Prompt Shield as reported in the paper, with the caveat shown",
    caption: "LogJack benchmark results, caveat included",
    width: 1920,
    height: 1066,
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
