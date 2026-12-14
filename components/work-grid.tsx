import Link from "next/link";
import Image from "next/image";
import { work } from "@/lib/content";
import { Arrow } from "./icons";
import { WorkLinkButton } from "./work-links";
import { CopilotShowcase } from "./copilot-showcase";
import { GymShowcase } from "./gym-showcase";
import { GeminiShowcase } from "./gemini-showcase";
import { OrkaShowcase } from "./orka-showcase";
import { ReadGuardShowcase } from "./readguard-showcase";
import { Reveal } from "./ui/reveal";
export function WorkGrid() {
  const [copilot, gym, stock, gemini, orka, readguard] = work;
  return (
    <div className="work-collection">
      <Reveal>
        <article className="feature-project readguard-feature">
          <div className="readguard-visual">
            <ReadGuardShowcase compact />
          </div>
          <div className="project-story">
            <p className="eyebrow accent-mint">NEW / AI SECURITY ON AWS</p>
            <h3>{readguard.title}</h3>
            <p className="project-deck">
              Agents read your account.
              <br />
              So does ReadGuard.
            </p>
            <p className="project-description">
              A read-only scanner that finds instructions hidden in AWS tags,
              logs and parameter values before an AI agent reads them and acts.
            </p>
            <ul className="feature-points">
              <li>29/32 attacks caught, 0/10 false alarms on LogJack</li>
              <li>Fixed rules + Claude Haiku 4.5 judge on Bedrock</li>
              <li>Read-only IAM policy; never reads secrets</li>
            </ul>
            <p className="stack-line">
              Python / boto3 / Amazon Bedrock / Amplify Gen 3
            </p>
            <div className="project-actions">
              <WorkLinkButton link={readguard.links[0]} />
              <WorkLinkButton link={readguard.links[1]} />
              <Link className="text-link" href={`/work/${readguard.slug}`}>
                Read case study <Arrow />
              </Link>
            </div>
            <a
              href={readguard.links[2].href}
              target="_blank"
              rel="noreferrer"
              className="quiet-link"
            >
              Watch the 1:42 demo <Arrow diagonal />
            </a>
          </div>
        </article>
      </Reveal>
      <Reveal>
        <article className="feature-project copilot-feature">
          <div className="project-story">
            <p className="eyebrow accent-iris">FEATURED / APPLIED AI</p>
            <h3>{copilot.title}</h3>
            <p className="project-deck">
              Ask a question.
              <br />
              Follow the evidence.
            </p>
            <p className="project-description">
              An analytics assistant that routes business questions to SQL,
              document search, or both — with the results and sources attached.
            </p>
            <ul className="feature-points">
              <li>RAG + text-to-SQL routing</li>
              <li>Read-only SQL guardrails</li>
              <li>Routing and number-accuracy evaluations</li>
            </ul>
            <p className="stack-line">
              Python / FastAPI / PostgreSQL / pgvector
            </p>
            <div className="project-actions">
              <WorkLinkButton link={copilot.links[0]} />
              <Link className="text-link" href={`/work/${copilot.slug}`}>
                Read case study <Arrow />
              </Link>
            </div>
          </div>
          <CopilotShowcase />
        </article>
      </Reveal>
      <Reveal>
        <article className="feature-project gym-feature">
          <div className="gym-visual">
            <GymShowcase />
          </div>
          <div className="project-story">
            <p className="eyebrow accent-mint">SHIPPED / IOS PRODUCT</p>
            <div className="gym-project-title">
              <Image src="/images/gym-os-icon.webp" alt="Gym OS app icon" width={48} height={48} />
              <h3>The Gym Buddy OS</h3>
            </div>
            <p className="project-deck">
              From backend
              <br />
              to the App Store.
            </p>
            <p className="project-description">
              One gym-management product for owners, trainers, and members.
              Built across the API, mobile app, and release pipeline.
            </p>
            <ul className="feature-points">
              <li>Owner analytics: revenue, renewals & memberships</li>
              <li>Per-record tenant isolation</li>
              <li>Public release on the Apple App Store</li>
            </ul>
            <p className="stack-line">
              React Native / Prisma / PostgreSQL / Docker
            </p>
            <div className="project-actions">
              <WorkLinkButton link={gym.links[0]} />
              <Link className="text-link" href={`/work/${gym.slug}`}>
                Behind the build <Arrow />
              </Link>
            </div>
            <a
              href={gym.links[1].href}
              target="_blank"
              rel="noreferrer"
              className="quiet-link"
            >
              Visit thegymbuddy.in <Arrow diagonal />
            </a>
          </div>
        </article>
      </Reveal>
      <Reveal>
        <article className="impact-project">
          <div className="impact-copy">
            <p className="eyebrow accent-mint">PROFESSIONAL IMPACT / PROJXON</p>
            <h3>Making AI adoption visible.</h3>
            <p>
              Google Workspace logs became a daily reporting pipeline, an
              executive dashboard, and a 30/60/90-day adoption plan.
            </p>
            <Link href={`/work/${gemini.slug}`} className="text-link">
              Explore the Gemini adoption system <Arrow />
            </Link>
            <small>Internal work · illustrated dashboard & architecture</small>
          </div>
          <div className="impact-evidence">
            <GeminiShowcase compact />
            <div className="impact-facts">
              <div>
                <strong>29</strong>
                <span>licenses tracked</span>
              </div>
              <div>
                <strong>6</strong>
                <span>teams covered</span>
              </div>
              <p>
                Admin Reports API <span>→</span> Apps Script <span>→</span> Looker
                Studio
              </p>
            </div>
          </div>
        </article>
      </Reveal>
      <Reveal>
        <article className="impact-project impact-flip">
          <div className="impact-copy">
            <p className="eyebrow accent-iris">PROFESSIONAL IMPACT / PROJXON × AWS</p>
            <h3>Completing Google Workspace.</h3>
            <p>
              OrkaOS builds the apps small teams are missing on top of
              Workspace. Orka Sonar, built with AWS&rsquo;s engineering team,
              shows whether the AI they pay for is actually used.
            </p>
            <Link href={`/work/${orka.slug}`} className="text-link">
              Explore OrkaOS & Orka Sonar <Arrow />
            </Link>
            <small>Company product · live sites shown</small>
          </div>
          <div className="impact-evidence">
            <OrkaShowcase compact />
            <div className="impact-facts">
              <div>
                <strong>20</strong>
                <span>apps in the suite</span>
              </div>
              <div>
                <strong>AWS</strong>
                <span>partner engineering</span>
              </div>
              <p>
                Apps Script <span>→</span> clasp <span>→</span> Next.js portal
              </p>
            </div>
          </div>
        </article>
      </Reveal>
      <Reveal>
        <article className="research-project">
          <div>
            <p className="eyebrow">RESEARCH / AGENT ORCHESTRATION</p>
            <h3>{stock.title}</h3>
            <p>
              Quantitative screening, an analyst council, and a separate
              challenge-and-rebuttal loop. Follow each decision—or see why the
              system produces no signal.
            </p>
            <Link href={`/work/${stock.slug}`} className="text-link">
              Explore the decision flow <Arrow />
            </Link>
          </div>
          <div className="research-flow stock-home-flow">
            <div aria-label="Nifty 100 screened to up to five shortlisted candidates and zero or one signal per briefing">
              <span>
                <strong>100</strong>
                <small>Universe</small>
              </span>
              <Arrow />
              <span>
                <strong>≤5</strong>
                <small>Shortlist</small>
              </span>
              <Arrow />
              <span>
                <strong>0–1</strong>
                <small>Signal</small>
              </span>
            </div>
            <p>Nifty 100 · Paper-trading only · Private repository</p>
          </div>
        </article>
      </Reveal>
    </div>
  );
}
