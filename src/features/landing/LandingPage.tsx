
import { profile } from "../../app/config/profile";
import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import { StatusIndicator } from "../../components/ui/StatusIndicator";

const expertise = [
  {
    number: "01",
    title: "Frontend",
    description:
      "Building responsive and maintainable user interfaces.",
    technologies: ["React", "TypeScript", "JavaScript"],
  },
  {
    number: "02",
    title: "Backend",
    description:
      "Designing APIs and application logic with clear boundaries.",
    technologies: [".NET", "REST APIs", "Databases"],
  },
  {
    number: "03",
    title: "Infrastructure",
    description:
      "Working with containers and reproducible environments.",
    technologies: ["Docker", "Kubernetes", "CI/CD"],
  },
  {
    number: "04",
    title: "Engineering",
    description:
      "Applying principles that keep software structured and evolvable.",
    technologies: ["Clean Architecture", "DDD", "OOP"],
  },
];

export function LandingPage() {
  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section
          id="home"
          className="relative mx-auto grid min-h-[calc(100svh-68px)] w-[calc(100%-36px)] max-w-[1120px] grid-cols-1 items-center gap-12 py-16 md:min-h-[690px] md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:py-20"
        >
          <div className="min-w-0">
            <div className="mb-9 flex flex-wrap items-center gap-5">
              <span className="font-mono text-xs text-portfolio-green">
                root@portfolio:~$
              </span>
              <StatusIndicator />
            </div>

            <p className="mb-2 font-mono text-sm text-portfolio-muted">
              Hello, world. I'm
            </p>

            <h1 className="text-[clamp(3.5rem,12vw,6.5rem)] leading-[0.94] font-semibold tracking-[-0.065em] text-white">
              Gaetano
              <br />
              <span className="text-portfolio-green">Napoli.</span>
            </h1>

            <h2 className="mt-6 font-mono text-sm text-[#b6c1b8]">
              {profile.role}
            </h2>

            <p className="mt-4 max-w-[480px] text-sm leading-8 text-portfolio-muted sm:text-base">
              I build software with a focus on clean architecture,
              reliable systems and security-conscious engineering.
            </p>

            <p className="mt-6 font-mono text-[11px] tracking-wider text-portfolio-green">
              {profile.motto}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-4 border border-[#78b987] bg-[#142019] px-5 font-mono text-[11px] font-semibold !text-[#b8e6c1] transition-colors hover:border-[#a0d8aa] hover:bg-[#1c3023] hover:!text-white"
              >
                Let's connect <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#about"
                className="inline-flex min-h-12 items-center justify-center gap-4 border border-portfolio-border px-5 font-mono text-[11px] text-white transition hover:border-portfolio-green hover:text-portfolio-green"
              >
                Explore profile ↓
              </a>
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="relative mx-auto w-full max-w-[390px] min-w-0">
            <div className="relative border border-portfolio-border bg-surface p-3 before:absolute before:-top-2 before:-left-2 before:h-9 before:w-9 before:border-t-2 before:border-l-2 before:border-portfolio-green after:absolute after:-right-2 after:-bottom-2 after:h-9 after:w-9 after:border-r-2 after:border-b-2 after:border-portfolio-green">
              <div className="flex justify-between gap-3 px-1 pb-3 font-mono text-[9px] tracking-wider text-portfolio-muted">
                <span>PROFILE_IMAGE.PNG</span>
                <span>01 / 01</span>
              </div>

              <img
                src={profile.imageUrl}
                alt={`Portrait of ${profile.name}`}
                className="aspect-[4/5] w-full object-cover object-center grayscale transition duration-500 hover:grayscale-0"
              />

              <div className="flex justify-between gap-3 px-1 pt-3 font-mono text-[9px] tracking-wider text-portfolio-muted">
                <span>GAETANO_NAPOLI</span>
                <span className="text-portfolio-green">● ONLINE</span>
              </div>
            </div>

            <span className="absolute -top-5 right-0 font-mono text-[11px] text-portfolio-green/60 sm:-right-5">
              {"{ code }"}
            </span>

            <span className="absolute -bottom-6 left-0 font-mono text-[9px] text-portfolio-green/60 sm:-left-6">
              01001000 01001001
            </span>
          </div>

          {/* SECTION INDEX */}
          <div className="absolute bottom-5 left-0 hidden items-center gap-4 font-mono text-[10px] tracking-wider text-portfolio-muted md:flex">
            <span className="text-portfolio-green">01</span>
            <span className="h-px w-12 bg-portfolio-green/50" />
            <span>INTRODUCTION</span>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="mx-auto w-[calc(100%-36px)] max-w-[1120px] border-t border-portfolio-border py-20 md:py-28"
        >
          <span className="font-mono text-[11px] tracking-wider text-portfolio-green">
            01 / PROFILE
          </span>

          <h2 className="mt-6 mb-10 text-4xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
            Engineering with{" "}
            <span className="text-portfolio-green">purpose.</span>
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-16">
            <p className="text-lg leading-relaxed text-white">
              Software development is about more than making things
              work. It's about building systems that are understandable,
              maintainable and designed to evolve.
            </p>

            <p className="text-sm leading-8 text-portfolio-muted">
              I've worked as a Full-Stack Developer on generative AI
              applications, contributing across frontend and backend
              development. My approach combines structured engineering
              principles with an interest in application security and
              dependable software.
            </p>
          </div>
        </section>

        {/* EXPERTISE */}
        <section
          id="expertise"
          className="mx-auto w-[calc(100%-36px)] max-w-[1120px] border-t border-portfolio-border py-20 md:py-28"
        >
          <span className="font-mono text-[11px] tracking-wider text-portfolio-green">
            02 / EXPERTISE
          </span>

          <h2 className="mt-6 mb-10 text-4xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
            Tools &amp;{" "}
            <span className="text-portfolio-green">principles.</span>
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {expertise.map((item) => (
              <article
                key={item.number}
                className="min-w-0 border border-portfolio-border bg-surface p-6 transition duration-200 hover:-translate-y-1 hover:border-portfolio-green/50 sm:p-7"
              >
                <span className="font-mono text-[11px] text-portfolio-green">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-portfolio-muted">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="bg-surface-light px-2.5 py-2 font-mono text-[10px] text-[#a7b3a9]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mx-auto mt-5 w-[calc(100%-36px)] max-w-[1120px] border-t border-portfolio-border py-20 md:py-28"
        >
          <span className="font-mono text-[11px] tracking-wider text-portfolio-green">
            03 / CONTACT
          </span>

          <h2 className="mt-6 max-w-[650px] text-4xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
            Have something{" "}
            <span className="text-portfolio-green">in mind?</span>
          </h2>

          <p className="mt-6 mb-8 max-w-[520px] text-sm leading-8 text-portfolio-muted">
            Interested in discussing software, engineering or potential
            collaborations? Feel free to reach out.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-3 break-all border border-[#78b987] bg-[#142019] px-5 py-3 font-mono text-xs font-semibold !text-[#b8e6c1] transition-colors hover:border-[#a0d8aa] hover:bg-[#1c3023] hover:!text-white"
          >
            {profile.email} ↗
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}
