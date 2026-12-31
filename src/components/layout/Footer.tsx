
import { profile } from "../../app/config/profile";

export function Footer() {
  const linkClass =
    "font-mono text-[11px] text-portfolio-muted transition-colors hover:text-portfolio-green";

  return (
    <footer className="w-full border-t border-portfolio-border bg-[#0b100c] px-[18px] pt-10 pb-6 sm:px-6 sm:pt-14">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-9 pb-9 md:flex-row md:justify-between md:gap-12 md:pb-12">
        <div>
          <a
            href="#home"
            aria-label="Gaetano Napoli - Home"
            className="font-mono text-2xl font-medium tracking-tight"
          >
            <span className="text-portfolio-green">{"<"}</span>
            GN
            <span className="text-portfolio-green">{"/>"}</span>
          </a>

          <p className="mt-4 text-sm leading-7 text-portfolio-muted">
            Building software with purpose.
            <br />
            Thinking security by design.
          </p>
        </div>

        <div className="flex gap-12 sm:gap-20">
          <div className="flex flex-col items-start gap-3">
            <h3 className="mb-2 font-mono text-[10px] tracking-wider text-portfolio-green">
              NAVIGATION
            </h3>

            <a href="#about" className={linkClass}>
              About
            </a>

            <a href="#expertise" className={linkClass}>
              Expertise
            </a>

            <a href="#contact" className={linkClass}>
              Contact
            </a>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h3 className="mb-2 font-mono text-[10px] tracking-wider text-portfolio-green">
              CONNECT
            </h3>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub ↗
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn ↗
            </a>

            <a href={`mailto:${profile.email}`} className={linkClass}>
              Email ↗
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-4 border-t border-portfolio-border pt-6 font-mono text-[10px] text-portfolio-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>

        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-[6px] w-[6px] rounded-full bg-portfolio-green shadow-[0_0_8px_#9cff57]"
          />
          SYSTEM OPERATIONAL
        </span>

        <a
          href="#home"
          className="transition-colors hover:text-portfolio-green"
        >
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}
