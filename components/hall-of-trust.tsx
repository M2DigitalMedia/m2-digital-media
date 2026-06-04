type ClientLogo = {
  name: string
  mark: string
  tone: string
  tracking?: string
}

const clientLogos: ClientLogo[] = [
  { name: "Junk Professionals", mark: "JP", tone: "#02474F" },
  { name: "Realty", mark: "RY", tone: "#FF9702" },
  { name: "FundooTutor", mark: "FT", tone: "#0E7490" },
  { name: "Institute of Media", mark: "IM", tone: "#02474F" },
  { name: "DreamDecor", mark: "DD", tone: "#B45309" },
  { name: "Achievers", mark: "AC", tone: "#FF9702" },
  { name: "Urban", mark: "UR", tone: "#0F766E" },
  { name: "Wemee", mark: "WE", tone: "#02474F" },
  { name: "EduSquadz", mark: "ES", tone: "#2563EB" },
  { name: "Atlas", mark: "AT", tone: "#FF9702" },
  { name: "Dhamman Buds", mark: "DB", tone: "#15803D" },
  { name: "Campus", mark: "CP", tone: "#02474F" },
  { name: "Ourwin", mark: "OW", tone: "#9333EA" },
  { name: "NLP Tech", mark: "NT", tone: "#FF9702" },
  { name: "Grace", mark: "GR", tone: "#BE123C" },
  { name: "Mojestic", mark: "MJ", tone: "#02474F" },
  { name: "Pack Shirts", mark: "PS", tone: "#64748B" },
  { name: "PK & PK", mark: "PK", tone: "#FF9702" },
  { name: "Bakhla", mark: "BK", tone: "#0891B2" },
  { name: "VASV", mark: "VA", tone: "#02474F", tracking: "tracking-[0.18em]" },
  { name: "Skillshort", mark: "SS", tone: "#7C3AED" },
  { name: "Login Wood", mark: "LW", tone: "#92400E" },
  { name: "Bada Business", mark: "BB", tone: "#FF9702" },
  { name: "The Phoenix", mark: "TP", tone: "#DC2626" },
  { name: "Wscube Tech", mark: "WT", tone: "#02474F" },
  { name: "WellSpring", mark: "WS", tone: "#16A34A" },
  { name: "Growth Hive", mark: "GH", tone: "#FF9702" },
  { name: "Creative Hub", mark: "CH", tone: "#0369A1" },
]

export function HallOfTrust() {
  return (
    <section
      className="relative isolate overflow-hidden bg-white py-10 text-[#02474f] dark:bg-[#031f25] sm:py-12 lg:py-14"
      aria-labelledby="hall-of-trust-heading"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(2,71,79,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(2,71,79,0.045)_1px,transparent_1px)] bg-[size:34px_34px] opacity-70 dark:bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)]" />
      <div className="absolute left-1/2 top-0 -z-10 h-40 w-[min(720px,90vw)] -translate-x-1/2 rounded-full bg-[#ff9702]/0 blur-3xl dark:bg-[#ff9702]/14" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-6 max-w-3xl text-center sm:mb-7">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#ff9702]">
            Trusted by growth-minded brands
          </p>
          <h2
            id="hall-of-trust-heading"
            className="font-['XSpace',var(--font-poppins),sans-serif] text-3xl font-black leading-tight tracking-normal text-[#02474f] dark:text-white sm:text-4xl"
          >
            Hall of Trust
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-sans text-sm font-medium leading-6 text-[#47676d] dark:text-white/72 sm:text-base">
            We aren&apos;t just your agency — we are your partner in growth.
          </p>
        </header>

        <ul className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:grid-cols-7 lg:gap-3" aria-label="M2 Digital Media client logos">
          {clientLogos.map((client, index) => (
            <li
              key={client.name}
              className={index === clientLogos.length - 1 ? "hidden lg:block" : undefined}
            >
              <div
                className="group/logo flex h-16 w-full items-center justify-center rounded-md border border-[#02474f]/10 bg-white/88 px-2.5 shadow-[0_1px_0_rgba(2,71,79,0.05)] outline-none backdrop-blur-sm transition-[border-color,box-shadow,transform,background-color] duration-300 ease-out hover:scale-[1.035] hover:border-[#ff9702]/35 hover:bg-white hover:shadow-[0_14px_34px_rgba(2,71,79,0.12)] focus-visible:scale-[1.035] focus-visible:border-[#ff9702] focus-visible:shadow-[0_0_0_3px_rgba(255,151,2,0.22),0_14px_34px_rgba(2,71,79,0.12)] dark:border-white/10 dark:bg-white/[0.055] dark:shadow-none dark:hover:border-[#ff9702]/45 dark:hover:bg-white/[0.08] dark:hover:shadow-[0_16px_42px_rgba(0,0,0,0.24),0_0_26px_rgba(255,151,2,0.12)] dark:focus-visible:border-[#ff9702] dark:focus-visible:shadow-[0_0_0_3px_rgba(255,151,2,0.24),0_0_30px_rgba(255,151,2,0.14)] sm:h-[70px] lg:h-[74px]"
                role="img"
                aria-label={`${client.name} client logo`}
                tabIndex={0}
              >
                <div className="flex max-w-full items-center gap-2 opacity-70 grayscale transition-[filter,opacity,transform] duration-300 ease-out group-hover/logo:opacity-100 group-hover/logo:grayscale-0 group-focus-visible/logo:opacity-100 group-focus-visible/logo:grayscale-0">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-[10px] font-black text-white shadow-sm sm:h-8 sm:w-8 sm:text-[11px]"
                    style={{ backgroundColor: client.tone }}
                    aria-hidden="true"
                  >
                    {client.mark}
                  </span>
                  <span
                    className={`min-w-0 text-center font-['XSpace',var(--font-poppins),sans-serif] text-[10px] font-black uppercase leading-[1.05] text-[#02474f] dark:text-white sm:text-[11px] ${client.tracking ?? "tracking-[0.08em]"}`}
                    style={{ color: client.tone }}
                    aria-hidden="true"
                  >
                    {client.name}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
