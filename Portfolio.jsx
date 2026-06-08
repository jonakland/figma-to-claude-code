import React from 'react';

const projects = [
  {
    url: 'technologyreview.com',
    category: 'Media Website',
    description:
      'System design, information architecture, editorial experience design',
    attribution: '@MIT Technology Review',
    cta: 'Read case study',
    href: '#',
  },
  {
    url: 'knowherenews.ai',
    category: null,
    description: null,
    attribution: null,
    cta: null,
    href: '#',
  },
  {
    url: null,
    category: null,
    description: null,
    attribution: null,
    cta: null,
    href: '#',
  },
  {
    url: null,
    category: null,
    description: null,
    attribution: null,
    cta: null,
    href: '#',
  },
];

function SpeechBubble() {
  return (
    <div className="-rotate-[15deg] w-[175px] h-[175px] relative shrink-0">
      {/* Circle */}
      <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
        <span
          className="rotate-[15deg] text-[80px] font-bold leading-none select-none"
          style={{ fontFamily: "'Caveat', 'Patrick Hand', cursive" }}
        >
          yo
        </span>
      </div>
      {/* Tail */}
      <div
        className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0"
        style={{
          borderLeft: '9px solid transparent',
          borderRight: '9px solid transparent',
          borderTop: '12px solid white',
        }}
      />
    </div>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.98 0H13v2.19h.07C13.85 8.8 15.53 7.7 18 7.7c5.28 0 6.25 3.47 6.25 7.99V24H19.5v-7.44c0-1.77-.03-4.06-2.47-4.06-2.47 0-2.85 1.93-2.85 3.93V24H9.5V8h-.03z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="2,4 12,13 22,4" />
    </svg>
  );
}

function ProjectCard({ url, category, description, attribution, cta, href }) {
  return (
    <div
      className="shrink-0 w-[300px] h-[500px] rounded-[24px] flex flex-col justify-between p-8"
      style={{
        backgroundColor: '#FFCC4B',
        boxShadow: '0 0 0 1.5px rgba(0,0,0,0.10), 0 8px 32px rgba(0,0,0,0.08)',
      }}
    >
      <div className="flex flex-col gap-3">
        {url && (
          <p className="font-mono text-[13px] font-bold text-black leading-tight">
            {url}
          </p>
        )}
        {category && (
          <p className="font-mono text-[11px] text-[#383838] leading-tight">
            {category}
          </p>
        )}
        {description && (
          <p className="font-mono text-[11px] text-[#383838] leading-[16px]">
            {description}
          </p>
        )}
        {attribution && (
          <p className="font-mono text-[11px] text-[#383838] leading-tight">
            {attribution}
          </p>
        )}
      </div>

      {cta && (
        <a
          href={href}
          className="inline-flex items-center justify-center self-start border border-black rounded-full px-6 py-2 font-mono text-[11px] text-black hover:bg-black hover:text-[#FFCC4B] transition-colors"
        >
          {cta}
        </a>
      )}
    </div>
  );
}

export default function Portfolio() {
  return (
    <div
      className="min-h-screen w-full relative"
      style={{ backgroundColor: '#FFCC4B' }}
    >
      <div className="max-w-[1440px] mx-auto px-8 py-12 min-h-screen flex items-start gap-16">

        {/* ── Left bio column ── */}
        <div className="w-[240px] shrink-0 flex flex-col pt-4">
          <SpeechBubble />

          {/* Name + title */}
          <div className="mt-10">
            <p className="text-black text-[18px] leading-snug">Jon Akland</p>
            <p className="text-black text-[18px] font-bold leading-snug">
              Product Design
            </p>
          </div>

          {/* Bio */}
          <p
            className="mt-4 text-[#383838] text-[12px] leading-[18px]"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            I'm a hands-on design leader, running cross-functional product
            development teams from discovery through delivery.
            <br />
            <br />
            On the weekends I'm a flower farmer.
          </p>

          {/* Social links */}
          <div className="mt-6 flex items-center gap-4 text-black">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60 transition-opacity"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href="mailto:hello@example.com"
              className="hover:opacity-60 transition-opacity"
              aria-label="Email"
            >
              <MailIcon />
            </a>
          </div>
        </div>

        {/* ── Project cards ── */}
        <div className="flex gap-5 overflow-x-auto flex-1 pt-4 pb-4">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>

      </div>
    </div>
  );
}
