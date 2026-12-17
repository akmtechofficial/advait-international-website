import React from 'react';

export function EcosystemDiagramSvg() {
  return (
    <svg
      viewBox="0 0 520 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ADVAIT Multidisciplinary Ecosystem Diagram connecting Research, Skill Development, Recruitment, and Field Execution"
      className="w-full h-auto"
    >
      {/* Background Architectural Grid */}
      <defs>
        <pattern id="advait-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M 26 0 L 0 0 0 26" fill="none" stroke="#E2E8F0" strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect width="520" height="260" rx="6" fill="#F4F6F8" />
      <rect width="520" height="260" rx="6" fill="url(#advait-grid)" />

      {/* Connecting Lines */}
      <line x1="260" y1="130" x2="110" y2="58" stroke="#087E8B" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="260" y1="130" x2="410" y2="58" stroke="#087E8B" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="260" y1="130" x2="110" y2="202" stroke="#087E8B" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="260" y1="130" x2="410" y2="202" stroke="#087E8B" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Outer Ring */}
      <circle cx="260" cy="130" r="88" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />

      {/* Top-Left Node */}
      <rect x="24" y="28" width="166" height="54" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="42" cy="55" r="5" fill="#087E8B" />
      <text x="56" y="51" fill="#10243A" fontSize="12" fontWeight="600" fontFamily="sans-serif">
        Applied Research
      </text>
      <text x="56" y="67" fill="#64748B" fontSize="10" fontFamily="sans-serif">
        Surveys &amp; Feasibility
      </text>

      {/* Top-Right Node */}
      <rect x="330" y="28" width="166" height="54" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="348" cy="55" r="5" fill="#087E8B" />
      <text x="362" y="51" fill="#10243A" fontSize="12" fontWeight="600" fontFamily="sans-serif">
        Skill Development
      </text>
      <text x="362" y="67" fill="#64748B" fontSize="10" fontFamily="sans-serif">
        BFSI, IT &amp; Workplace
      </text>

      {/* Bottom-Left Node */}
      <rect x="24" y="178" width="166" height="54" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="42" cy="205" r="5" fill="#10243A" />
      <text x="56" y="201" fill="#10243A" fontSize="12" fontWeight="600" fontFamily="sans-serif">
        Workforce Solutions
      </text>
      <text x="56" y="217" fill="#64748B" fontSize="10" fontFamily="sans-serif">
        Sourcing &amp; Screening
      </text>

      {/* Bottom-Right Node */}
      <rect x="330" y="178" width="166" height="54" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="348" cy="205" r="5" fill="#10243A" />
      <text x="362" y="201" fill="#10243A" fontSize="12" fontWeight="600" fontFamily="sans-serif">
        Field &amp; CSR Execution
      </text>
      <text x="362" y="217" fill="#64748B" fontSize="10" fontFamily="sans-serif">
        District &amp; Block Reach
      </text>

      {/* Center Hub */}
      <rect x="196" y="100" width="128" height="60" rx="5" fill="#10243A" />
      <text x="260" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
        ADVAIT
      </text>
      <text x="260" y="143" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontFamily="sans-serif">
        Integrated Platform
      </text>
    </svg>
  );
}

export function PartnershipHierarchySvg() {
  return (
    <svg
      viewBox="0 0 460 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Regional Partnership Network: State, District, and Block Coordination"
      className="w-full h-auto"
    >
      {/* Connector Lines */}
      <path d="M 85 75 H 375" stroke="#087E8B" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Node 1: State */}
      <rect x="12" y="34" width="120" height="82" rx="4" fill="#16314F" stroke="#264B73" />
      <text x="72" y="60" textAnchor="middle" fill="#087E8B" fontSize="10" fontWeight="700" fontFamily="monospace">
        TIER 01
      </text>
      <text x="72" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">
        State Level
      </text>
      <text x="72" y="97" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
        Franchise Oversight
      </text>

      {/* Node 2: District */}
      <rect x="170" y="34" width="120" height="82" rx="4" fill="#16314F" stroke="#087E8B" />
      <text x="230" y="60" textAnchor="middle" fill="#087E8B" fontSize="10" fontWeight="700" fontFamily="monospace">
        TIER 02
      </text>
      <text x="230" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">
        District Level
      </text>
      <text x="230" y="97" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
        Vendor &amp; Delivery
      </text>

      {/* Node 3: Block */}
      <rect x="328" y="34" width="120" height="82" rx="4" fill="#16314F" stroke="#264B73" />
      <text x="388" y="60" textAnchor="middle" fill="#087E8B" fontSize="10" fontWeight="700" fontFamily="monospace">
        TIER 03
      </text>
      <text x="388" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">
        Block Level
      </text>
      <text x="388" y="97" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
        Outreach &amp; Surveys
      </text>
    </svg>
  );
}
