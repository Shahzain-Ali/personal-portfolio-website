import React from "react";

type Cert = {
  issuer: string;
  name: string;
  meta: string;
  action: "Verify" | "View certificate";
  href: string;
};

// Ordered by weight, not date. Only credentials with a record behind them.
const certs: Cert[] = [
  {
    issuer: "Google · Coursera",
    name: "Google AI Professional Certificate",
    meta: "Nov 2026 · 8 courses",
    action: "Verify",
    href: "https://coursera.org/verify/professional-cert/KJ0IE8X13N23",
  },
  {
    issuer: "Anthropic",
    name: "Introduction to Model Context Protocol",
    meta: "May 2026 · ID 2mcwx8ducf8j",
    action: "Verify",
    href: "https://verify.skilljar.com/c/2mcwx8ducf8j",
  },
  {
    issuer: "Simplilearn",
    name: "n8n: No Code AI Agent Builder",
    meta: "May 2026 · Code 10260101",
    action: "View certificate",
    href: "/certificates/simplilearn-n8n-ai-agent-builder.pdf",
  },
  {
    issuer: "DigiSkills.pk",
    name: "Data Analytics & Business Intelligence",
    meta: "Oct 2024 · ID 3YUPKWUMK",
    action: "Verify",
    href: "https://digiskills.pk/verify",
  },
];

const Certifications = () => {
  return (
    <div className="pt-10 pb-10 customsm:px-2 smm:px-2 overflow-x-hidden" id="certifications-sec">
      <h1 className="mx-auto my-0 text-gray-300 text-center w-fit border-b border-[#FD6F00] text-lg smm:text-xl sm:text-xl md:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl">
        Certifications
      </h1>
      <p className="text-center text-gray-500 text-[13px] mt-4 max-w-[640px] mx-auto px-4 leading-relaxed">
        Verified credentials, linked to their issuers.
      </p>

      <section className="mt-8 w-[90%] md:w-[85%] lg:w-[85%] xl:w-[85%] 2xl:w-[85%] max-w-[1072px] mx-auto">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-3.5 list-none p-0 m-0">
          {certs.map((c) => (
            <li key={c.name} className="bg-[#1a1919] border border-[#2a2929] rounded-[10px] px-[22px] py-5 flex flex-col gap-1">
              <span className="text-[13.5px] font-semibold text-[#ffb37a]">{c.issuer}</span>
              <h2 className="m-0 text-[17px] font-semibold text-gray-200 leading-snug">{c.name}</h2>
              <span className="font-mono text-[11.5px] text-gray-500 mt-0.5">{c.meta}</span>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start mt-2.5 inline-flex items-center gap-1.5 min-h-[36px] font-mono text-[12px] text-[#ffb37a] border border-[#5c3516] bg-[rgba(253,111,0,0.05)] hover:bg-[rgba(253,111,0,0.12)] px-3 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
                aria-label={`${c.action}: ${c.name}`}
              >
                {c.action}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <h2 className="mt-9 mb-2.5 font-mono text-[11px] font-medium text-gray-500 tracking-[0.08em]">COURSES</h2>
        <div className="border-y border-line py-3.5 flex flex-wrap justify-between items-baseline gap-x-5 gap-y-1">
          <div className="flex flex-col gap-0.5">
            <span className="text-[15px] font-medium text-gray-300">5-Day AI Agents: Intensive Vibe Coding</span>
            <span className="text-[13px] text-gray-500">Google × Kaggle · self-paced Learn Guide</span>
          </div>
          <span className="font-mono text-[11.5px] text-gray-500">Completed 2026</span>
        </div>
      </section>
    </div>
  );
};

export default Certifications;
