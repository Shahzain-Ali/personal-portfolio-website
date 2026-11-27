"use client";
import React, { useState } from "react";

type Tool = {
  label: string;
  /** Projects on this site that use the tool. Empty = hands-on outside the showcased work. */
  usedIn?: string;
};

type Layer = {
  title: string;
  tools: Tool[];
};

/**
 * Ordered the way an agentic system is built: tooling first, interfaces last.
 *
 * Every tool listed is hands-on. A tool gets `usedIn` only when a project on
 * this site actually uses it; that adds the dot and the "Used in" tooltip.
 * When a new project ships, add its name to `usedIn` here. The design never
 * needs to change: a new tool is one entry, a new layer is one object.
 */
const layers: Layer[] = [
  {
    title: "BUILD TOOLING",
    tools: [
      { label: "Claude Code", usedIn: "Every project on this site" },
      { label: "Codex CLI" },
      { label: "Gemini CLI" },
      { label: "Kiro CLI" },
      { label: "Qwen Code" },
      { label: "SpecKit Plus" },
    ],
  },
  {
    title: "MODELS & GATEWAY",
    tools: [
      { label: "OpenAI", usedIn: "Receptionist · AI Tutor · Instagram · AutoInvoice" },
      { label: "Google Gemini" },
      { label: "Anthropic Claude" },
      { label: "LiteLLM", usedIn: "Receptionist" },
      { label: "OpenRouter" },
      { label: "Ollama" },
    ],
  },
  {
    title: "AGENT FRAMEWORKS",
    tools: [
      { label: "OpenAI Agents SDK", usedIn: "AI Tutor · AutoInvoice" },
      { label: "Google ADK", usedIn: "Receptionist" },
      { label: "Claude Agent SDK" },
      { label: "LangChain" },
    ],
  },
  {
    title: "TOOLS & PROTOCOLS",
    tools: [
      { label: "MCP", usedIn: "AI Employee" },
      { label: "Function calling", usedIn: "Receptionist · AI Tutor" },
    ],
  },
  {
    title: "KNOWLEDGE & MEMORY",
    tools: [{ label: "Qdrant", usedIn: "AI Tutor" }, { label: "pgvector" }],
  },
  {
    title: "WORKFLOW AUTOMATION",
    tools: [{ label: "n8n", usedIn: "Instagram · AutoInvoice" }, { label: "Make" }],
  },
  {
    title: "BACKEND & DATA",
    tools: [
      { label: "Python", usedIn: "Receptionist · AI Tutor · AutoInvoice · AI Employee" },
      { label: "FastAPI", usedIn: "Receptionist · AI Tutor · AutoInvoice" },
      { label: "Pydantic" },
      { label: "PostgreSQL", usedIn: "AI Tutor · Instagram · AI Employee" },
    ],
  },
  {
    title: "EVALUATION",
    tools: [
      { label: "RAGAS", usedIn: "AI Tutor" },
      { label: "OpenAI Evals", usedIn: "AI Employee" },
      { label: "DeepEval" },
    ],
  },
  {
    title: "OBSERVABILITY",
    tools: [{ label: "Langfuse", usedIn: "Receptionist" }, { label: "OpenAI Traces" }, { label: "LangSmith" }],
  },
  {
    title: "GUARDRAILS & SAFETY",
    tools: [
      { label: "Human approval", usedIn: "Receptionist · Instagram" },
      { label: "SDK guardrails", usedIn: "AI Tutor · AutoInvoice" },
      { label: "HMAC verification", usedIn: "Instagram" },
      { label: "Rate limits", usedIn: "AI Tutor" },
    ],
  },
  {
    title: "DEPLOYMENT",
    tools: [
      { label: "Docker", usedIn: "Receptionist · Instagram · AI Employee" },
      { label: "GitHub Actions", usedIn: "AI Tutor" },
      { label: "Render", usedIn: "Receptionist" },
      { label: "Oracle Cloud", usedIn: "Instagram" },
      { label: "Vercel", usedIn: "This site" },
      { label: "HF Spaces" },
    ],
  },
  {
    title: "INTERFACES",
    tools: [
      { label: "WhatsApp", usedIn: "Receptionist" },
      { label: "Slack", usedIn: "Instagram" },
      { label: "Next.js", usedIn: "This site" },
      { label: "Streamlit", usedIn: "AutoInvoice · AI Employee" },
      { label: "Chainlit" },
      { label: "Vercel AI SDK" },
    ],
  },
];

const chip =
  "inline-flex items-center gap-[7px] font-mono text-[12px] leading-none text-[#ffb37a] bg-[rgba(253,111,0,0.05)] border border-[#5c3516] px-2.5 py-[7px] rounded-[5px]";

// Phone: the six layers that weigh most come first; the rest sit behind "Show all".
const PHONE_FIRST = [
  "AGENT FRAMEWORKS",
  "MODELS & GATEWAY",
  "KNOWLEDGE & MEMORY",
  "EVALUATION",
  "OBSERVABILITY",
  "GUARDRAILS & SAFETY",
];
const phoneLayers: Layer[] = [
  ...PHONE_FIRST.map((t) => layers.find((l) => l.title === t)).filter((l): l is Layer => Boolean(l)),
  ...layers.filter((l) => !PHONE_FIRST.includes(l.title)),
];

const desktopOnly = "hidden md:block lg:block xl:block 2xl:block";
const phoneOnly = "block md:hidden lg:hidden xl:hidden 2xl:hidden";

const TechStack = () => {
  // One open tooltip at a time. Hover and keyboard focus open it; a tap toggles it on touch screens.
  const [open, setOpen] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const renderLayers = (list: Layer[], variant: "d" | "m", numbered: boolean) =>
    list.map((layer) => (
      <div
        key={layer.title}
        className="grid grid-cols-1 md:grid-cols-[210px_minmax(0,1fr)] lg:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[210px_minmax(0,1fr)] 2xl:grid-cols-[210px_minmax(0,1fr)] gap-x-7 gap-y-3 border-b border-line py-4"
      >
        <div className="flex items-baseline gap-2.5 font-mono md:pt-[5px] lg:pt-[5px] xl:pt-[5px] 2xl:pt-[5px]">
          {numbered && (
            <span className="text-[10.5px] text-dim">
              {String(layers.indexOf(layer) + 1).padStart(2, "0")}
            </span>
          )}
          <h2 className="m-0 text-[12px] font-medium text-gray-300 tracking-[0.04em]">{layer.title}</h2>
        </div>
        <ul className="flex flex-wrap gap-[7px] list-none p-0 m-0">
          {layer.tools.map((tool) => {
            const id = `${variant}-${layer.title}-${tool.label}`.replace(/[^a-zA-Z0-9-]/g, "-");
            if (!tool.usedIn) {
              return (
                <li key={id} className={chip}>
                  {tool.label}
                </li>
              );
            }
            const isOpen = open === id;
            return (
              <li
                key={id}
                className="relative"
                onMouseEnter={() => setOpen(id)}
                onMouseLeave={() => setOpen((cur) => (cur === id ? null : cur))}
              >
                <button
                  type="button"
                  className={`${chip} cursor-help focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground`}
                  aria-expanded={isOpen}
                  aria-describedby={isOpen ? `${id}-tip` : undefined}
                  onClick={() => setOpen(isOpen ? null : id)}
                  onFocus={() => setOpen(id)}
                  onBlur={() => setOpen((cur) => (cur === id ? null : cur))}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {tool.label}
                </button>
                {isOpen && (
                  <span
                    id={`${id}-tip`}
                    role="tooltip"
                    className="absolute left-0 bottom-[calc(100%+8px)] z-20 w-max max-w-[260px] rounded-md leading-snug bg-gray-200 px-2.5 py-1.5 text-[12px] text-[#141413] shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                  >
                    <span className="font-mono text-[10.5px] text-[#6b6a6a]">USED IN&nbsp;&nbsp;</span>
                    {tool.usedIn}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    ));

  return (
    <div className="pt-10 pb-10 customsm:px-2 smm:px-2 overflow-x-hidden" id="stack-sec">
      <h1 className="mx-auto my-0 text-gray-300 text-center w-fit border-b border-[#FD6F00] text-lg smm:text-xl sm:text-xl md:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl">
        Tech Stack
      </h1>
      <p className="text-center text-gray-500 text-[13px] mt-4 max-w-[640px] mx-auto px-4 leading-relaxed">
        Everything I use to build an agentic system, from first prompt to production.
      </p>

      <section className="mt-8 w-[90%] md:w-[85%] lg:w-[85%] xl:w-[85%] 2xl:w-[85%] max-w-[1072px] mx-auto">
        {/* Tablet and up: all 12 layers, in the order a system is built. */}
        <div className={`${desktopOnly} border-t border-line`}>{renderLayers(layers, "d", true)}</div>

        {/* Phone: the six heaviest layers, then the rest on request. */}
        <div className={phoneOnly}>
          <div id="stack-phone-list" className="border-t border-line">
            {renderLayers(showAll ? phoneLayers : phoneLayers.slice(0, PHONE_FIRST.length), "m", false)}
          </div>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            aria-controls="stack-phone-list"
            className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-[#5c3516] bg-[rgba(253,111,0,0.05)] font-mono text-[12.5px] text-[#ffb37a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
          >
            {showAll ? "Show fewer ↑" : `Show all ${layers.length} layers ↓`}
          </button>
        </div>

        <p className="mt-4 mb-0 text-[12.5px] text-gray-500">
          Every tool here is hands-on.{" "}
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent align-middle mx-1 mb-[2px]" aria-hidden="true" />
          = used in a project on this site. Hover or tap it to see which.
        </p>
      </section>
    </div>
  );
};

export default TechStack;
