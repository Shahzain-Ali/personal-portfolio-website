import React from "react";

type Entry = {
  qualification: string;
  institution: string;
  period: string;
  inProgress?: boolean;
  note?: string;
  milestones?: string[];
};

// Most recent first. A new program is one more entry.
const education: Entry[] = [
  {
    qualification: "Agentic AI Architect",
    institution: "Governor Initiative for AI & Computing (GIAIC)",
    period: "2024 — present",
    inProgress: true,
    note: "Agentic AI, multi-agent systems and modern Python for production services.",
    milestones: [
      "Modern Python",
      "Fundamentals of Agentic AI, Level 1",
      "Panaversity Certified Associate: Foundations",
    ],
  },
  {
    qualification: "BS Computer Science",
    institution: "Virtual University of Pakistan",
    period: "2024 — expected 2028",
  },
];

const Education = () => {
  return (
    <div className="pt-10 pb-10 customsm:px-2 smm:px-2 overflow-x-hidden" id="education-sec">
      <h1 className="mx-auto my-0 text-gray-300 text-center w-fit border-b border-[#FD6F00] text-lg smm:text-xl sm:text-xl md:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl">
        Education
      </h1>

      <ul className="mt-8 w-[90%] md:w-[85%] lg:w-[85%] xl:w-[85%] 2xl:w-[85%] max-w-[1072px] mx-auto list-none p-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-3.5 items-start">
        {education.map((e) => (
          <li
            key={e.qualification}
            className="flex flex-col gap-2.5 bg-[#1a1919] border border-[#2a2929] rounded-[10px] px-[18px] py-5 md:px-[26px] lg:px-[26px] xl:px-[26px] 2xl:px-[26px] md:py-6 lg:py-6 xl:py-6 2xl:py-6"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[12.5px] text-gray-500">{e.period}</span>
              {e.inProgress && (
                <span className="font-mono text-[10.5px] font-medium text-[#e9b45a] bg-[#2a2317] border border-[#4a3c22] px-2 py-0.5 rounded-full">
                  In progress
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[13.5px] font-semibold text-[#ffb37a]">{e.institution}</span>
              <h2 className="m-0 text-[19px] font-semibold text-gray-200">{e.qualification}</h2>
              {e.note && <p className="m-0 mt-1 text-[14.5px] leading-relaxed text-gray-400">{e.note}</p>}
              {e.milestones && (
                <div className="mt-3 flex flex-col items-start gap-2">
                  <span className="font-mono text-[10.5px] font-medium text-gray-500 tracking-[0.08em]">MILESTONES PASSED</span>
                  {e.milestones.map((m) => (
                    <span key={m} className="inline-flex items-center gap-2 text-[14px] text-gray-300">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FD6F00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Education;
