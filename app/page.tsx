'use client';

import { useEffect } from 'react';

const bodyHTML = `
<!-- ============ TOP BAR ============ -->
<div class="topbar">
  <button class="hamburger" onclick="document.querySelector('.sidebar').classList.toggle('open')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
  </button>
  <div class="logo"><span>48h</span> Prompt Playbook</div>
  <span class="version">v1.0</span>
  <div class="search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
    <input type="text" placeholder="Search prompts... (Ctrl+K)" id="searchInput" oninput="filterSidebar(this.value)">
  </div>
</div>

<!-- ============ PROGRESS BAR ============ -->
<div class="progress-bar"><div class="fill" id="progressFill"></div></div>

<!-- ============ SIDEBAR ============ -->
<nav class="sidebar" id="sidebar">

  <!-- TAB BUTTONS -->
  <div class="sidebar-tabs">
    <button class="active" onclick="switchTab('diagram')" id="tab-diagram">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
      Diagram
    </button>
    <button onclick="switchTab('flowchart')" id="tab-flowchart">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
      Flowchart
    </button>
    <button onclick="switchTab('prompts')" id="tab-prompts">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
      Prompts
    </button>
  </div>

  <!-- NAV FOR DIAGRAM TAB -->
  <div class="sidebar-nav-group visible" id="nav-diagram">
    <div class="nav-section">
      <div class="nav-label">Process Diagram</div>
      <a href="#d-overview" class="active">Overview</a>
      <a href="#d-p0">Phase 0 &middot; Client Intake</a>
      <a href="#d-p1">Phase 1 &middot; Infrastructure</a>
      <a href="#d-p2">Phase 2 &middot; AI Vibe Coding</a>
      <a href="#d-p3">Phase 3 &middot; Human Review</a>
      <a href="#d-p4">Phase 4 &middot; SEO &amp; Perf</a>
      <a href="#d-p5">Phase 5 &middot; Deploy</a>
      <a href="#d-summary">Summary &amp; Principles</a>
    </div>
  </div>

  <!-- NAV FOR FLOWCHART TAB -->
  <div class="sidebar-nav-group" id="nav-flowchart">
    <div class="nav-section">
      <div class="nav-label">Flowchart</div>
      <a href="#fc-chart">Full Process Flowchart</a>
    </div>
    <div class="nav-divider"></div>
    <div class="nav-section">
      <div class="nav-label">Legend</div>
      <a href="#fc-chart" style="font-size:11px;color:var(--green)">Green = YES / proceed</a>
      <a href="#fc-chart" style="font-size:11px;color:var(--red)">Red = NO / loop back</a>
      <a href="#fc-chart" style="font-size:11px;color:var(--text-dim)">Diamond = Decision gate</a>
      <a href="#fc-chart" style="font-size:11px;color:var(--accent)">Purple bar = Parallel fork</a>
    </div>
  </div>

  <!-- NAV FOR PROMPTS TAB -->
  <div class="sidebar-nav-group" id="nav-prompts">
  <div class="nav-section">
    <div class="nav-label">Getting Started</div>
    <a href="#overview">Overview</a>
    <a href="#system-prompt">System Prompt</a>
    <a href="#quick-reference">Quick Reference Table</a>
  </div>

  <div class="nav-divider"></div>

  <div class="nav-section">
    <div class="nav-label"><span class="dot" style="background:var(--green)"></span> Phase 0 &middot; H 0–2</div>
    <a href="#p0">Client Intake</a>
    <a href="#p0-1">0.1 Intake Questionnaire</a>
    <a href="#p0-2">0.2 Sitemap &amp; IA</a>
  </div>

  <div class="nav-section">
    <div class="nav-label"><span class="dot" style="background:var(--blue)"></span> Phase 1 &middot; H 2–6</div>
    <a href="#p1">Infrastructure Setup</a>
    <a href="#p1-1">1.1 Project Scaffold</a>
    <a href="#p1-2">1.2 Payload CMS Config</a>
    <a href="#p1-3">1.3 Tailwind Theme</a>
  </div>

  <div class="nav-section">
    <div class="nav-label"><span class="dot" style="background:var(--accent)"></span> Phase 2 &middot; H 6–24</div>
    <a href="#p2">AI Vibe Coding Sprint</a>
    <a href="#p2-1">2.1 Layout Shell</a>
    <a href="#p2-2">2.2 Home Page Blocks</a>
    <a href="#p2-3">2.3 Interior Pages</a>
    <a href="#p2-4">2.4 SEO Infrastructure</a>
    <a href="#p2-5">2.5 Aceternity Effects</a>
    <a href="#p2-6">2.6 Contact Form</a>
  </div>

  <div class="nav-section">
    <div class="nav-label"><span class="dot" style="background:var(--orange)"></span> Phase 3 &middot; H 24–36</div>
    <a href="#p3">Human Review</a>
    <a href="#p3-1">3.1 Brand Alignment</a>
    <a href="#p3-2">3.2 Responsive QA</a>
    <a href="#p3-3">3.3 Accessibility Audit</a>
  </div>

  <div class="nav-section">
    <div class="nav-label"><span class="dot" style="background:var(--cyan)"></span> Phase 4 &middot; H 36–42</div>
    <a href="#p4">SEO &amp; Performance</a>
    <a href="#p4-1">4.1 SEO Verification</a>
    <a href="#p4-2">4.2 Lighthouse Optimization</a>
  </div>

  <div class="nav-section">
    <div class="nav-label"><span class="dot" style="background:var(--yellow)"></span> Phase 5 &middot; H 42–48</div>
    <a href="#p5">Deploy &amp; Launch</a>
    <a href="#p5-1">5.1 Production Deploy</a>
    <a href="#p5-2">5.2 Smoke Test</a>
    <a href="#p5-3">5.3 Client Handoff</a>
  </div>

  <div class="nav-divider"></div>

  <div class="nav-section">
    <div class="nav-label">Appendix</div>
    <a href="#tips">Speed Tips</a>
  </div>
  </div><!-- close nav-prompts -->
</nav>

<!-- ============ MAIN CONTENT ============ -->
<div class="main">

<!-- ======================== TAB: DIAGRAM ======================== -->
<div class="tab-panel active" id="panel-diagram">
<div class="content" style="max-width:1200px">
  <div class="diagram-header">
    <div class="dbadge">Process Diagram</div>
    <h1 id="d-overview">Website Development in 48 Hours</h1>
    <p>AI-accelerated, human-verified full-stack web delivery — from client brief to production deploy in two days.</p>
  </div>
  <div class="tech-bar">
    <div class="tech-chip"><span class="dot" style="background:#fff"></span> Next.js</div>
    <div class="tech-chip"><span class="dot" style="background:#38bdf8"></span> Tailwind CSS</div>
    <div class="tech-chip"><span class="dot" style="background:#6d28d9"></span> Payload CMS</div>
    <div class="tech-chip"><span class="dot" style="background:#000;border:1px solid #555"></span> Vercel</div>
    <div class="tech-chip"><span class="dot" style="background:#22c55e"></span> Neon DB</div>
    <div class="tech-chip"><span class="dot" style="background:#f97316"></span> shadcn/ui</div>
    <div class="tech-chip"><span class="dot" style="background:#ec4899"></span> Aceternity UI</div>
    <div class="tech-chip"><span class="dot" style="background:#eab308"></span> Claude Code</div>
    <div class="tech-chip"><span class="dot" style="background:#3b82f6"></span> Gemini</div>
    <div class="tech-chip"><span class="dot" style="background:#06b6d4"></span> Kimi 2.5 / Codex</div>
  </div>

  <!-- Phase 0 -->
  <div class="d-phase dp-green" id="d-p0">
    <div class="d-phase-time"><div class="hours">H 0–2</div><div class="plabel">Client Intake</div></div>
    <div class="d-phase-card"><div class="d-phase-header"><div class="d-phase-icon">📋</div><div><div class="d-phase-title">Client Onboarding &amp; Scoping</div><div class="d-phase-subtitle">Requirements gathering &middot; Brand assets &middot; Scope lock</div></div></div>
      <div class="d-steps">
        <div class="d-step"><span class="d-step-icon">🎯</span><div><strong>Brief &amp; Goals</strong> — Define site purpose, target audience, page count, and key features</div></div>
        <div class="d-step"><span class="d-step-icon">🎨</span><div><strong>Brand Kit Collection</strong> — Receive logos, color palette, typography, imagery, style references</div></div>
        <div class="d-step"><span class="d-step-icon">📐</span><div><strong>Sitemap &amp; IA</strong> — Define page hierarchy, nav structure, content types for Payload CMS</div></div>
        <div class="d-step"><span class="d-step-icon">✅</span><div><strong>Scope Lock</strong> — Sign off on deliverables, deadlines, and revision policy</div></div>
      </div>
    </div>
  </div>
  <div class="d-connector"><svg width="24" height="28" viewBox="0 0 24 28"><path d="M12 0v24m-5-5l5 5 5-5" stroke="#71717a" stroke-width="2" fill="none"/></svg></div>

  <!-- Phase 1 -->
  <div class="d-phase dp-blue" id="d-p1">
    <div class="d-phase-time"><div class="hours">H 2–6</div><div class="plabel">Infrastructure</div></div>
    <div class="d-phase-card"><div class="d-phase-header"><div class="d-phase-icon">⚙️</div><div><div class="d-phase-title">CLI-Driven Project &amp; DB Setup</div><div class="d-phase-subtitle">Vercel CLI &middot; Neon CLI &middot; Next.js scaffold &middot; Payload init</div></div></div>
      <div class="d-steps">
        <div class="d-step"><span class="d-step-icon">▲</span><div><strong>Vercel Project</strong> — <code>vercel project add</code> → Create project, link repo, env vars</div></div>
        <div class="d-step"><span class="d-step-icon">🗄️</span><div><strong>Neon Database</strong> — <code>neonctl databases create</code> → Postgres, connection string, pooling</div></div>
        <div class="d-step"><span class="d-step-icon">📦</span><div><strong>Next.js + Payload</strong> — <code>npx create-next-app</code> + Tailwind → Install Payload CMS</div></div>
        <div class="d-step"><span class="d-step-icon">🧩</span><div><strong>UI Libraries</strong> — <code>npx shadcn@latest init</code> → shadcn/ui + Aceternity UI</div></div>
        <div class="d-step"><span class="d-step-icon">🔗</span><div><strong>Wire Everything</strong> — Connect Vercel ↔ Neon, configure Payload collections, seed data</div></div>
      </div>
      <div class="d-tools-row">
        <span class="d-tool-tag" style="background:var(--blue-dim);color:var(--blue)">Vercel CLI</span>
        <span class="d-tool-tag" style="background:var(--green-dim);color:var(--green)">Neon CLI</span>
        <span class="d-tool-tag" style="background:var(--accent-dim);color:var(--accent)">Payload CMS</span>
        <span class="d-tool-tag" style="background:var(--yellow-dim);color:var(--yellow)">Claude Code</span>
      </div>
    </div>
  </div>
  <div class="d-connector"><svg width="24" height="28" viewBox="0 0 24 28"><path d="M12 0v24m-5-5l5 5 5-5" stroke="#71717a" stroke-width="2" fill="none"/></svg></div>

  <!-- Phase 2 -->
  <div class="d-phase dp-purple" id="d-p2">
    <div class="d-phase-time"><div class="hours">H 6–24</div><div class="plabel">AI Vibe Coding</div></div>
    <div class="d-phase-card"><div class="d-phase-header"><div class="d-phase-icon">🤖</div><div><div class="d-phase-title">AI-Powered Development Sprint</div><div class="d-phase-subtitle">Vibe coding with human guardrails &middot; Standard component libraries</div></div></div>
      <div class="d-steps">
        <div class="d-step"><span class="d-step-icon">🏗️</span><div><strong>Layout &amp; Nav</strong> — shadcn/ui Sidebar, Sheet, NavigationMenu + Aceternity floating navbar</div></div>
        <div class="d-step"><span class="d-step-icon">📄</span><div><strong>Pages</strong> — Hero (spotlight/lamp), feature grids, CTAs, testimonials, pricing</div></div>
        <div class="d-step"><span class="d-step-icon">🗃️</span><div><strong>Payload Collections</strong> — Pages, Blog Posts, Projects, Team, Testimonials, Settings, Media</div></div>
        <div class="d-step"><span class="d-step-icon">🔍</span><div><strong>SEO Foundation</strong> — Dynamic sitemap.xml, robots.txt, JSON-LD, OG meta per page</div></div>
        <div class="d-step"><span class="d-step-icon">⚡</span><div><strong>Interactivity</strong> — Aceternity animations, shadcn forms + Zod validation, toasts</div></div>
        <div class="d-step"><span class="d-step-icon">🔄</span><div><strong>Live Preview</strong> — CMS live preview for real-time content editing</div></div>
      </div>
      <div class="d-tools-row">
        <span class="d-tool-tag" style="background:var(--yellow-dim);color:var(--yellow)">Claude Code</span>
        <span class="d-tool-tag" style="background:var(--blue-dim);color:var(--blue)">Gemini</span>
        <span class="d-tool-tag" style="background:var(--cyan-dim);color:var(--cyan)">Kimi 2.5</span>
        <span class="d-tool-tag" style="background:var(--pink-dim);color:var(--pink)">Codex</span>
        <span class="d-tool-tag" style="background:var(--accent-dim);color:var(--accent)">shadcn/ui</span>
        <span class="d-tool-tag" style="background:var(--pink-dim);color:var(--pink)">Aceternity</span>
      </div>
    </div>
  </div>
  <div class="d-connector"><svg width="24" height="28" viewBox="0 0 24 28"><path d="M12 0v24m-5-5l5 5 5-5" stroke="#71717a" stroke-width="2" fill="none"/></svg></div>

  <!-- Phase 3 -->
  <div class="d-phase dp-orange" id="d-p3">
    <div class="d-phase-time"><div class="hours">H 24–36</div><div class="plabel">Human Review</div></div>
    <div class="d-phase-card"><div class="d-phase-header"><div class="d-phase-icon">👁️</div><div><div class="d-phase-title">Human QA &amp; Brand Alignment</div><div class="d-phase-subtitle">Aesthetics check &middot; Component polish &middot; Content population</div></div></div>
      <div class="d-steps">
        <div class="d-step"><span class="d-step-icon">🎨</span><div><strong>Brand Audit</strong> — Verify AI output vs brand kit: colors, typography, spacing, hierarchy</div></div>
        <div class="d-step"><span class="d-step-icon">🔧</span><div><strong>Component Polish</strong> — Fine-tune shadcn theme, Aceternity timing, responsive fixes</div></div>
        <div class="d-step"><span class="d-step-icon">📱</span><div><strong>Responsive Testing</strong> — Mobile, tablet, desktop; dark/light modes; accessibility</div></div>
        <div class="d-step"><span class="d-step-icon">✍️</span><div><strong>Content via CMS</strong> — Populate Payload with real copy, images, metadata, posts</div></div>
        <div class="d-step"><span class="d-step-icon">🔁</span><div><strong>Feedback Loop</strong> — Client preview → feedback → AI fixes with human sign-off</div></div>
      </div>
      <div class="d-tools-row">
        <span class="d-tool-tag" style="background:var(--orange-dim);color:var(--orange)">Human Designer</span>
        <span class="d-tool-tag" style="background:var(--accent-dim);color:var(--accent)">Payload Admin</span>
        <span class="d-tool-tag" style="background:var(--yellow-dim);color:var(--yellow)">AI Assist</span>
      </div>
    </div>
  </div>
  <div class="d-connector"><svg width="24" height="28" viewBox="0 0 24 28"><path d="M12 0v24m-5-5l5 5 5-5" stroke="#71717a" stroke-width="2" fill="none"/></svg></div>

  <!-- Phase 4 -->
  <div class="d-phase dp-cyan" id="d-p4">
    <div class="d-phase-time"><div class="hours">H 36–42</div><div class="plabel">SEO &amp; Perf</div></div>
    <div class="d-phase-card"><div class="d-phase-header"><div class="d-phase-icon">🚀</div><div><div class="d-phase-title">SEO Hardening &amp; Performance</div><div class="d-phase-subtitle">Payload-driven SEO &middot; Core Web Vitals &middot; Lighthouse audit</div></div></div>
      <div class="d-steps">
        <div class="d-step"><span class="d-step-icon">🗺️</span><div><strong>Dynamic Sitemap</strong> — Payload generates sitemap.xml; submitted to Search Console</div></div>
        <div class="d-step"><span class="d-step-icon">📊</span><div><strong>Structured Data</strong> — JSON-LD: Organization, BreadcrumbList, Article, FAQ</div></div>
        <div class="d-step"><span class="d-step-icon">🖼️</span><div><strong>OG &amp; Social Meta</strong> — OG images, Twitter cards, dynamic OG generation</div></div>
        <div class="d-step"><span class="d-step-icon">⚡</span><div><strong>Performance</strong> — Lighthouse 90+, next/image, code splitting, lazy loading, fonts</div></div>
      </div>
      <div class="d-tools-row">
        <span class="d-tool-tag" style="background:var(--accent-dim);color:var(--accent)">Payload CMS</span>
        <span class="d-tool-tag" style="background:var(--cyan-dim);color:var(--cyan)">Next.js ISR</span>
        <span class="d-tool-tag" style="background:var(--yellow-dim);color:var(--yellow)">Lighthouse</span>
      </div>
    </div>
  </div>
  <div class="d-connector"><svg width="24" height="28" viewBox="0 0 24 28"><path d="M12 0v24m-5-5l5 5 5-5" stroke="#71717a" stroke-width="2" fill="none"/></svg></div>

  <!-- Phase 5 -->
  <div class="d-phase dp-yellow" id="d-p5">
    <div class="d-phase-time"><div class="hours">H 42–48</div><div class="plabel">Ship It</div></div>
    <div class="d-phase-card"><div class="d-phase-header"><div class="d-phase-icon">🚢</div><div><div class="d-phase-title">Deploy, Launch &amp; Handoff</div><div class="d-phase-subtitle">Vercel CLI deploy &middot; Domain config &middot; Client training</div></div></div>
      <div class="d-steps">
        <div class="d-step"><span class="d-step-icon">▲</span><div><strong>Production Deploy</strong> — <code>vercel deploy --prod</code>; verify build, edge functions</div></div>
        <div class="d-step"><span class="d-step-icon">🌐</span><div><strong>Domain &amp; SSL</strong> — <code>vercel domains add</code> → DNS, SSL, redirects</div></div>
        <div class="d-step"><span class="d-step-icon">🧪</span><div><strong>Final QA</strong> — Smoke test: pages, forms, sitemap, 404s, mobile, cross-browser</div></div>
        <div class="d-step"><span class="d-step-icon">📚</span><div><strong>Client Handoff</strong> — CMS walkthrough, editing guide, analytics setup</div></div>
      </div>
      <div class="d-tools-row">
        <span class="d-tool-tag" style="background:var(--yellow-dim);color:var(--yellow)">Vercel CLI</span>
        <span class="d-tool-tag" style="background:var(--green-dim);color:var(--green)">Neon Dashboard</span>
        <span class="d-tool-tag" style="background:var(--accent-dim);color:var(--accent)">Payload Admin</span>
      </div>
    </div>
  </div>

  <!-- Summary -->
  <div class="d-summary" id="d-summary">
    <h2>Process at a Glance</h2>
    <div class="d-summary-grid">
      <div class="d-summary-item"><div class="num">48h</div><div class="desc">Brief to Production</div></div>
      <div class="d-summary-item"><div class="num">6</div><div class="desc">Distinct Phases</div></div>
      <div class="d-summary-item"><div class="num">~70%</div><div class="desc">AI-Generated Code</div></div>
      <div class="d-summary-item"><div class="num">100%</div><div class="desc">Human-Verified Output</div></div>
    </div>
  </div>
</div>
</div><!-- /panel-diagram -->

<!-- ======================== TAB: FLOWCHART ======================== -->
<div class="tab-panel" id="panel-flowchart">
<div class="content" style="max-width:1360px">
  <div class="diagram-header">
    <div class="dbadge">Process Flowchart</div>
    <h1 id="fc-chart">End-to-End Decision Flow</h1>
    <p>Complete workflow with decision gates, feedback loops, and parallel AI coding lanes.</p>
  </div>
  <div class="flowchart-wrapper">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1260 1020" width="1260" height="1020">
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#71717a"/></marker>
        <marker id="arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#22c55e"/></marker>
        <marker id="arrow-red" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#ef4444"/></marker>
        <filter id="glow-green"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#22c55e" flood-opacity="0.4"/></filter>
        <filter id="glow-blue"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#3b82f6" flood-opacity="0.4"/></filter>
        <filter id="glow-purple"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#8b5cf6" flood-opacity="0.4"/></filter>
        <filter id="glow-orange"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#f97316" flood-opacity="0.4"/></filter>
        <filter id="glow-cyan"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#06b6d4" flood-opacity="0.4"/></filter>
        <filter id="glow-yellow"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#eab308" flood-opacity="0.4"/></filter>
      </defs>
      <text x="20" y="72" fill="#52525b" font-size="10" font-weight="700" letter-spacing="1.5" text-anchor="start">PHASE 0</text>
      <text x="20" y="192" fill="#52525b" font-size="10" font-weight="700" letter-spacing="1.5" text-anchor="start">PHASE 1</text>
      <text x="20" y="370" fill="#52525b" font-size="10" font-weight="700" letter-spacing="1.5" text-anchor="start">PHASE 2</text>
      <text x="20" y="590" fill="#52525b" font-size="10" font-weight="700" letter-spacing="1.5" text-anchor="start">PHASE 3</text>
      <text x="20" y="770" fill="#52525b" font-size="10" font-weight="700" letter-spacing="1.5" text-anchor="start">PHASE 4</text>
      <text x="20" y="930" fill="#52525b" font-size="10" font-weight="700" letter-spacing="1.5" text-anchor="start">PHASE 5</text>
      <line x1="70" y1="130" x2="1240" y2="130" stroke="#27272a" stroke-width="1" stroke-dasharray="6,4"/>
      <line x1="70" y1="270" x2="1240" y2="270" stroke="#27272a" stroke-width="1" stroke-dasharray="6,4"/>
      <line x1="70" y1="500" x2="1240" y2="500" stroke="#27272a" stroke-width="1" stroke-dasharray="6,4"/>
      <line x1="70" y1="690" x2="1240" y2="690" stroke="#27272a" stroke-width="1" stroke-dasharray="6,4"/>
      <line x1="70" y1="860" x2="1240" y2="860" stroke="#27272a" stroke-width="1" stroke-dasharray="6,4"/>
      <!-- ROW 1 -->
      <g class="fc-node"><circle cx="130" cy="68" r="22" fill="#166534" stroke="#22c55e" stroke-width="2" filter="url(#glow-green)"/><text x="130" y="72" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">START</text></g>
      <line x1="152" y1="68" x2="210" y2="68" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><rect x="212" y="46" width="160" height="44" rx="8" fill="#18181b" stroke="#22c55e" stroke-width="1.5"/><text x="292" y="63" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="600">H 0–1</text><text x="292" y="78" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Client Brief &amp; Goals</text></g>
      <line x1="372" y1="68" x2="420" y2="68" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><rect x="422" y="46" width="160" height="44" rx="8" fill="#18181b" stroke="#22c55e" stroke-width="1.5"/><text x="502" y="63" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="600">COLLECT</text><text x="502" y="78" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Brand Kit &amp; Sitemap</text></g>
      <line x1="582" y1="68" x2="640" y2="68" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><polygon points="720,28 800,68 720,108 640,68" fill="#18181b" stroke="#22c55e" stroke-width="1.5"/><text x="720" y="64" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">Scope</text><text x="720" y="76" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">Approved?</text></g>
      <line x1="720" y1="108" x2="720" y2="118" stroke="#ef4444" stroke-width="1.5"/><path d="M720,118 Q720,128 660,128 L502,128 Q460,128 460,110 L460,90" stroke="#ef4444" stroke-width="1.5" fill="none" marker-end="url(#arrow-red)"/><text x="600" y="124" fill="#ef4444" font-size="9" font-weight="600">NO — Revise</text>
      <line x1="800" y1="68" x2="860" y2="68" stroke="#22c55e" stroke-width="1.5" marker-end="url(#arrow-green)"/><text x="825" y="60" fill="#22c55e" font-size="9" font-weight="700">YES</text>
      <g class="fc-node"><rect x="862" y="46" width="150" height="44" rx="8" fill="#166534" stroke="#22c55e" stroke-width="2" filter="url(#glow-green)"/><text x="937" y="63" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="600">H 2</text><text x="937" y="78" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Scope Locked ✓</text></g>
      <line x1="937" y1="90" x2="937" y2="155" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <!-- ROW 2 -->
      <g class="fc-node"><rect x="847" y="157" width="180" height="44" rx="8" fill="#18181b" stroke="#3b82f6" stroke-width="1.5"/><text x="937" y="174" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="600">H 2–3 &middot; VERCEL CLI</text><text x="937" y="190" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Create Project &amp; Repo</text></g>
      <line x1="847" y1="179" x2="690" y2="179" stroke="#71717a" stroke-width="1.5"/>
      <g class="fc-node"><rect x="200" y="157" width="160" height="44" rx="8" fill="#18181b" stroke="#3b82f6" stroke-width="1.5"/><text x="280" y="174" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="600">NEON CLI</text><text x="280" y="190" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Create Postgres DB</text></g>
      <g class="fc-node"><rect x="380" y="157" width="160" height="44" rx="8" fill="#18181b" stroke="#3b82f6" stroke-width="1.5"/><text x="460" y="174" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="600">SCAFFOLD</text><text x="460" y="190" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Next.js + Payload CMS</text></g>
      <g class="fc-node"><rect x="560" y="157" width="130" height="44" rx="8" fill="#18181b" stroke="#3b82f6" stroke-width="1.5"/><text x="625" y="174" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="600">UI LIBS</text><text x="625" y="190" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">shadcn + Aceternity</text></g>
      <rect x="195" y="165" width="5" height="28" rx="2" fill="#3b82f6"/>
      <line x1="280" y1="201" x2="280" y2="240" stroke="#71717a" stroke-width="1"/><line x1="460" y1="201" x2="460" y2="240" stroke="#71717a" stroke-width="1"/><line x1="625" y1="201" x2="625" y2="240" stroke="#71717a" stroke-width="1"/><line x1="937" y1="201" x2="937" y2="240" stroke="#71717a" stroke-width="1"/>
      <rect x="277" y="240" width="663" height="4" rx="2" fill="#3b82f6"/>
      <line x1="610" y1="244" x2="610" y2="256" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><rect x="490" y="246" width="240" height="40" rx="8" fill="#1e3a5f" stroke="#3b82f6" stroke-width="2" filter="url(#glow-blue)"/><text x="610" y="262" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="600">H 5–6 &middot; WIRE</text><text x="610" y="276" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Connect Vercel ↔ Neon ↔ Payload ✓</text></g>
      <line x1="610" y1="286" x2="610" y2="320" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <!-- ROW 3 -->
      <g class="fc-node"><rect x="460" y="322" width="300" height="36" rx="8" fill="#18181b" stroke="#8b5cf6" stroke-width="1.5"/><text x="610" y="345" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">H 6–24 &middot; AI VIBE CODING SPRINT</text></g>
      <line x1="610" y1="358" x2="610" y2="375" stroke="#8b5cf6" stroke-width="1.5"/><rect x="200" y="374" width="820" height="4" rx="2" fill="#8b5cf6" opacity="0.5"/>
      <g class="fc-node"><rect x="160" y="390" width="140" height="52" rx="8" fill="#18181b" stroke="#eab308" stroke-width="1.5"/><text x="230" y="410" text-anchor="middle" fill="#eab308" font-size="9" font-weight="700">CLAUDE CODE</text><text x="230" y="426" text-anchor="middle" fill="#a1a1aa" font-size="10">Layout + Nav</text></g>
      <g class="fc-node"><rect x="320" y="390" width="140" height="52" rx="8" fill="#18181b" stroke="#3b82f6" stroke-width="1.5"/><text x="390" y="410" text-anchor="middle" fill="#3b82f6" font-size="9" font-weight="700">GEMINI</text><text x="390" y="426" text-anchor="middle" fill="#a1a1aa" font-size="10">Pages + CMS</text></g>
      <g class="fc-node"><rect x="480" y="390" width="140" height="52" rx="8" fill="#18181b" stroke="#06b6d4" stroke-width="1.5"/><text x="550" y="410" text-anchor="middle" fill="#06b6d4" font-size="9" font-weight="700">KIMI 2.5</text><text x="550" y="426" text-anchor="middle" fill="#a1a1aa" font-size="10">SEO + Sitemap</text></g>
      <g class="fc-node"><rect x="640" y="390" width="140" height="52" rx="8" fill="#18181b" stroke="#ec4899" stroke-width="1.5"/><text x="710" y="410" text-anchor="middle" fill="#ec4899" font-size="9" font-weight="700">CODEX</text><text x="710" y="426" text-anchor="middle" fill="#a1a1aa" font-size="10">Animations + Forms</text></g>
      <g class="fc-node"><rect x="820" y="386" width="200" height="22" rx="6" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.3)" stroke-width="1"/><text x="920" y="401" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="600">shadcn/ui components</text></g>
      <g class="fc-node"><rect x="820" y="414" width="200" height="22" rx="6" fill="rgba(236,72,153,0.12)" stroke="rgba(236,72,153,0.3)" stroke-width="1"/><text x="920" y="429" text-anchor="middle" fill="#ec4899" font-size="10" font-weight="600">Aceternity UI effects</text></g>
      <line x1="230" y1="442" x2="230" y2="460" stroke="#71717a" stroke-width="1"/><line x1="390" y1="442" x2="390" y2="460" stroke="#71717a" stroke-width="1"/><line x1="550" y1="442" x2="550" y2="460" stroke="#71717a" stroke-width="1"/><line x1="710" y1="442" x2="710" y2="460" stroke="#71717a" stroke-width="1"/>
      <rect x="227" y="460" width="486" height="4" rx="2" fill="#8b5cf6" opacity="0.5"/>
      <line x1="470" y1="464" x2="470" y2="478" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><rect x="340" y="468" width="260" height="40" rx="8" fill="rgba(109,40,217,0.3)" stroke="#8b5cf6" stroke-width="2" filter="url(#glow-purple)"/><text x="470" y="484" text-anchor="middle" fill="#8b5cf6" font-size="9" font-weight="600">VIBECODED OUTPUT</text><text x="470" y="498" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Full Site + CMS + SEO Ready ✓</text></g>
      <line x1="470" y1="508" x2="470" y2="545" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <!-- ROW 4 -->
      <g class="fc-node"><rect x="340" y="547" width="260" height="44" rx="8" fill="#18181b" stroke="#f97316" stroke-width="1.5"/><text x="470" y="564" text-anchor="middle" fill="#f97316" font-size="9" font-weight="600">H 24–34 &middot; HUMAN REVIEW</text><text x="470" y="580" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Brand Audit + QA + Content</text></g>
      <line x1="600" y1="569" x2="660" y2="569" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><polygon points="740,529 820,569 740,609 660,569" fill="#18181b" stroke="#f97316" stroke-width="1.5"/><text x="740" y="565" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">Brand</text><text x="740" y="577" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">Fit OK?</text></g>
      <line x1="740" y1="609" x2="740" y2="640" stroke="#ef4444" stroke-width="1.5"/><text x="755" y="630" fill="#ef4444" font-size="9" font-weight="600">NO</text>
      <g class="fc-node"><rect x="660" y="642" width="160" height="34" rx="8" fill="#18181b" stroke="#ef4444" stroke-width="1"/><text x="740" y="663" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="600">AI Fix + Human Re-check</text></g>
      <path d="M660,659 L340,659 Q320,659 320,640 L320,569 L340,569" stroke="#ef4444" stroke-width="1.5" fill="none" marker-end="url(#arrow-red)"/>
      <line x1="820" y1="569" x2="900" y2="569" stroke="#22c55e" stroke-width="1.5" marker-end="url(#arrow-green)"/><text x="855" y="561" fill="#22c55e" font-size="9" font-weight="700">YES</text>
      <g class="fc-node"><rect x="902" y="549" width="180" height="40" rx="8" fill="#7c2d12" stroke="#f97316" stroke-width="2" filter="url(#glow-orange)"/><text x="992" y="565" text-anchor="middle" fill="#f97316" font-size="9" font-weight="600">H 36</text><text x="992" y="579" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Brand Approved ✓</text></g>
      <line x1="992" y1="589" x2="992" y2="718" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <!-- ROW 5 -->
      <g class="fc-node"><rect x="200" y="720" width="180" height="44" rx="8" fill="#18181b" stroke="#06b6d4" stroke-width="1.5"/><text x="290" y="737" text-anchor="middle" fill="#06b6d4" font-size="9" font-weight="600">PAYLOAD CMS</text><text x="290" y="752" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Dynamic Sitemap + OG</text></g>
      <g class="fc-node"><rect x="400" y="720" width="180" height="44" rx="8" fill="#18181b" stroke="#06b6d4" stroke-width="1.5"/><text x="490" y="737" text-anchor="middle" fill="#06b6d4" font-size="9" font-weight="600">JSON-LD</text><text x="490" y="752" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Structured Data</text></g>
      <line x1="992" y1="730" x2="580" y2="730" stroke="#71717a" stroke-width="1"/><line x1="992" y1="750" x2="580" y2="750" stroke="#71717a" stroke-width="1"/>
      <g class="fc-node"><rect x="600" y="720" width="180" height="44" rx="8" fill="#18181b" stroke="#06b6d4" stroke-width="1.5"/><text x="690" y="737" text-anchor="middle" fill="#06b6d4" font-size="9" font-weight="600">LIGHTHOUSE</text><text x="690" y="752" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Performance Audit</text></g>
      <line x1="780" y1="742" x2="840" y2="742" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><polygon points="920,702 1000,742 920,782 840,742" fill="#18181b" stroke="#06b6d4" stroke-width="1.5"/><text x="920" y="737" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">Score</text><text x="920" y="749" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">≥ 90?</text></g>
      <line x1="920" y1="782" x2="920" y2="810" stroke="#ef4444" stroke-width="1.5"/><text x="935" y="800" fill="#ef4444" font-size="9" font-weight="600">NO</text>
      <g class="fc-node"><rect x="820" y="812" width="200" height="30" rx="8" fill="#18181b" stroke="#ef4444" stroke-width="1"/><text x="920" y="831" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="600">Optimize → Re-audit</text></g>
      <path d="M820,827 Q780,827 780,780 L780,742 L840,742" stroke="#ef4444" stroke-width="1.5" fill="none" marker-end="url(#arrow-red)"/>
      <line x1="1000" y1="742" x2="1060" y2="742" stroke="#22c55e" stroke-width="1.5" marker-end="url(#arrow-green)"/><text x="1025" y="734" fill="#22c55e" font-size="9" font-weight="700">YES</text>
      <g class="fc-node"><rect x="1062" y="722" width="160" height="40" rx="8" fill="#164e63" stroke="#06b6d4" stroke-width="2" filter="url(#glow-cyan)"/><text x="1142" y="738" text-anchor="middle" fill="#06b6d4" font-size="9" font-weight="600">H 42</text><text x="1142" y="752" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">SEO + Perf Ready ✓</text></g>
      <line x1="1142" y1="762" x2="1142" y2="880" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <!-- ROW 6 -->
      <g class="fc-node"><rect x="300" y="882" width="220" height="44" rx="8" fill="#18181b" stroke="#eab308" stroke-width="1.5"/><text x="410" y="899" text-anchor="middle" fill="#eab308" font-size="9" font-weight="600">H 42–44 &middot; VERCEL CLI</text><text x="410" y="914" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">vercel deploy --prod</text></g>
      <line x1="1142" y1="904" x2="520" y2="904" stroke="#71717a" stroke-width="1"/><line x1="300" y1="904" x2="230" y2="904" stroke="#71717a" stroke-width="1.5"/>
      <g class="fc-node"><rect x="100" y="882" width="130" height="44" rx="8" fill="#18181b" stroke="#eab308" stroke-width="1.5"/><text x="165" y="899" text-anchor="middle" fill="#eab308" font-size="9" font-weight="600">DNS + SSL</text><text x="165" y="914" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Domain Config</text></g>
      <line x1="520" y1="904" x2="600" y2="904" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><rect x="602" y="882" width="180" height="44" rx="8" fill="#18181b" stroke="#eab308" stroke-width="1.5"/><text x="692" y="899" text-anchor="middle" fill="#eab308" font-size="9" font-weight="600">H 44–46</text><text x="692" y="914" text-anchor="middle" fill="#fafafa" font-size="11" font-weight="600">Production Smoke Test</text></g>
      <line x1="782" y1="904" x2="840" y2="904" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><polygon points="920,864 1000,904 920,944 840,904" fill="#18181b" stroke="#eab308" stroke-width="1.5"/><text x="920" y="900" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">QA</text><text x="920" y="912" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="600">Pass?</text></g>
      <line x1="920" y1="944" x2="920" y2="970" stroke="#ef4444" stroke-width="1.5"/><text x="935" y="960" fill="#ef4444" font-size="9" font-weight="600">NO</text>
      <g class="fc-node"><rect x="820" y="972" width="200" height="30" rx="8" fill="#18181b" stroke="#ef4444" stroke-width="1"/><text x="920" y="991" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="600">Fix → Re-test</text></g>
      <path d="M820,987 Q692,987 692,944 L692,926" stroke="#ef4444" stroke-width="1.5" fill="none" marker-end="url(#arrow-red)"/>
      <line x1="1000" y1="904" x2="1060" y2="904" stroke="#22c55e" stroke-width="1.5" marker-end="url(#arrow-green)"/><text x="1025" y="896" fill="#22c55e" font-size="9" font-weight="700">YES</text>
      <g class="fc-node"><rect x="1062" y="884" width="160" height="40" rx="8" fill="#713f12" stroke="#eab308" stroke-width="2" filter="url(#glow-yellow)"/><text x="1142" y="900" text-anchor="middle" fill="#eab308" font-size="9" font-weight="600">H 46–48</text><text x="1142" y="914" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Client Handoff</text></g>
      <line x1="1142" y1="924" x2="1142" y2="955" stroke="#71717a" stroke-width="1.5" marker-end="url(#arrow)"/>
      <g class="fc-node"><circle cx="1142" cy="978" r="22" fill="#166534" stroke="#22c55e" stroke-width="3" filter="url(#glow-green)"/><circle cx="1142" cy="978" r="16" fill="#22c55e"/><text x="1142" y="982" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">LIVE</text></g>
      <!-- LEGEND -->
      <g transform="translate(100, 10)"><rect x="0" y="-2" width="10" height="10" rx="2" fill="none" stroke="#71717a" stroke-width="1.5"/><text x="16" y="8" fill="#52525b" font-size="9">Process</text><polygon points="100,-2 110,3 100,8 90,3" fill="none" stroke="#71717a" stroke-width="1.5"/><text x="116" y="8" fill="#52525b" font-size="9">Decision</text><line x1="175" y1="3" x2="200" y2="3" stroke="#22c55e" stroke-width="2"/><text x="206" y="8" fill="#52525b" font-size="9">Yes</text><line x1="235" y1="3" x2="260" y2="3" stroke="#ef4444" stroke-width="2"/><text x="266" y="8" fill="#52525b" font-size="9">No (loop)</text></g>
    </svg>
  </div>
</div>
</div><!-- /panel-flowchart -->

<!-- ======================== TAB: PROMPTS ======================== -->
<div class="tab-panel" id="panel-prompts">
<div class="content">

<!-- ============================== OVERVIEW ============================== -->
<div class="breadcrumb">
  <a href="#overview">Docs</a><span class="sep">/</span><span>Overview</span>
</div>

<h1 id="overview">48-Hour Website Development<br>AI Prompt Playbook</h1>
<p class="lead">Copy-paste ready prompts for every phase of the workflow. Each prompt specifies the recommended AI tool, context to provide, and what to verify after execution.</p>

<div class="callout tip">
  <p><strong>How to use this playbook:</strong> Work through each phase sequentially. Within Phase 2, run multiple AI tools in parallel for maximum speed. Every prompt has a <em>Copy</em> button — paste directly into your AI coding assistant.</p>
</div>

<hr>

<!-- ============================== SYSTEM PROMPT ============================== -->
<h2 id="system-prompt">System Prompt</h2>
<p>Set this <strong>once per project</strong> as a <code>CLAUDE.md</code> or system instruction for every AI assistant. It ensures consistent coding patterns, tech stack adherence, and quality across all tools.</p>

<div class="code-block">
  <div class="code-header">
    <span class="lang">CLAUDE.md / System Instruction</span>
    <button class="copy-btn" onclick="copyCode(this)">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
      Copy
    </button>
  </div>
  <div class="code-body">You are a senior full-stack developer building a production website in 48 hours.

## Tech Stack (non-negotiable)
- Framework: Next.js 15 (App Router)
- Styling: Tailwind CSS v4
- CMS: Payload CMS v3 (embedded in Next.js)
- Database: Neon (serverless Postgres) via Drizzle adapter
- Deployment: Vercel
- UI Libraries: shadcn/ui (primary), Aceternity UI (effects/animations)
- Validation: Zod
- Language: TypeScript (strict)

## Coding Standards
- Use the App Router (/app directory) exclusively. No Pages Router.
- All components must be server components by default. Only add "use client" when hooks or interactivity are required.
- Use shadcn/ui components as the base for all UI. Customize via CSS variables in globals.css, not inline overrides.
- Use Aceternity UI only for hero effects, scroll animations, and visual polish — never for layout or navigation.
- Every page must export generateMetadata() for dynamic SEO.
- All CMS-driven pages fetch from Payload's local API (getPayload()) in server components.
- Write accessible HTML: semantic elements, proper heading hierarchy, alt text, ARIA labels where needed.
- Keep bundle size minimal: dynamic imports for heavy components, next/image for all images, font subsetting.
- Never install additional UI libraries. If shadcn/ui doesn't have it, build it from Radix primitives + Tailwind.</div>
</div>

<hr>

<!-- ============================== QUICK REFERENCE ============================== -->
<h2 id="quick-reference">Quick Reference: Which AI Tool for What</h2>

<div class="table-wrap">
<table>
  <thead><tr><th>Task</th><th>Recommended Tool</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td><strong>CLI commands &amp; file scaffolding</strong></td><td>Claude Code</td><td>Best at multi-step terminal commands and config generation</td></tr>
    <tr><td><strong>Page generation &amp; components</strong></td><td>Claude Code / Gemini</td><td>Both excel at React/Next.js components</td></tr>
    <tr><td><strong>CMS collection schemas</strong></td><td>Claude Code</td><td>Strong at typed configurations and Payload-specific patterns</td></tr>
    <tr><td><strong>SEO &amp; metadata</strong></td><td>Kimi 2.5 / Claude Code</td><td>Systematic, detail-oriented work</td></tr>
    <tr><td><strong>Animations &amp; effects</strong></td><td>Codex / Claude Code</td><td>Good at translating design intent into Aceternity/CSS</td></tr>
    <tr><td><strong>Bug fixes after review</strong></td><td>Claude Code</td><td>Best at targeted edits with full project context</td></tr>
    <tr><td><strong>Documentation &amp; handoff</strong></td><td>Gemini / Claude Code</td><td>Strong at structured, clear technical writing</td></tr>
    <tr><td><strong>Parallel page generation</strong></td><td>Split across all tools</td><td>Assign different pages to different AIs for max speed</td></tr>
  </tbody>
</table>
</div>

<hr>

<!-- ======================================================================== -->
<!--                     PHASE 0 — CLIENT INTAKE                              -->
<!-- ======================================================================== -->

<div class="phase-green">
<h2 id="p0">Phase 0 — Client Intake <span class="phase-badge" style="background:var(--green-dim);color:var(--green);">H 0–2 <span class="hours">&middot; 2 prompts</span></span></h2>

<!-- PROMPT 0.1 -->
<h3 id="p0-1">Prompt 0.1 — Generate Client Intake Questionnaire</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code or Gemini</p></div>
<div class="callout when"><p><strong>When:</strong> Before the client kickoff call</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Create a client intake questionnaire for a website development project. Output as a clean markdown checklist I can send to the client or screen-share during a kickoff call.

Include these sections:

1. **Business Overview** — Company name, industry, value proposition, target audience, competitors (3 URLs)
2. **Website Goals** — Primary purpose (lead gen, e-commerce, portfolio, SaaS), KPIs, conversion actions
3. **Scope &amp; Pages** — List every page needed (home, about, services, blog, contact, etc.), any special features (booking, calculator, portal)
4. **Brand Assets** — Logo files (SVG preferred), color palette (hex codes), typography (Google Fonts or custom), imagery style, existing brand guidelines PDF
5. **Content Readiness** — Which pages have copy ready? Which need placeholder/AI-generated? Hero tagline and subheadline? Blog posts count?
6. **Technical Requirements** — Domain name (existing or new?), email provider, third-party integrations (analytics, CRM, payment), existing hosting to migrate from?
7. **SEO Baseline** — Current domain authority? Google Search Console access? Target keywords? Existing sitemap?
8. **Timeline &amp; Sign-off** — Confirm 48-hour delivery, revision policy (1 round included), who is the single decision-maker?

Format each item as a checkbox so I can fill it in during the call.</div>
</div>

<!-- PROMPT 0.2 -->
<h3 id="p0-2">Prompt 0.2 — Generate Sitemap &amp; Information Architecture</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Immediately after intake call, with the client's answers in hand</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Based on the following client brief, generate a complete sitemap and information architecture.

&lt;client_brief&gt;
{{PASTE THE FILLED-IN QUESTIONNAIRE HERE}}
&lt;/client_brief&gt;

Output:
1. **Visual sitemap** as an indented tree structure showing every page, its URL slug, and parent-child relationships
2. **Payload CMS collections** needed — for each collection, list:
   - Collection name (PascalCase)
   - Slug
   - Fields (name, type, required/optional)
   - Whether it should be a "Page" type (has layout builder) or a standalone data collection
3. **Payload Globals** needed (e.g., SiteSettings, Header, Footer, SocialLinks)
4. **Navigation structure** — primary nav items, footer columns, any secondary nav
5. **Content types mapping** — which pages are static (hardcoded), which are CMS-driven, which are auto-generated (blog index, category pages)

Use these URL conventions:
- Home: /
- Top-level pages: /about, /services, /blog, /contact
- Nested pages: /services/[slug]
- Blog: /blog/[slug]
- Legal: /privacy-policy, /terms</div>
</div>
</div>

<hr>

<!-- ======================================================================== -->
<!--                     PHASE 1 — INFRASTRUCTURE                             -->
<!-- ======================================================================== -->

<div class="phase-blue">
<h2 id="p1">Phase 1 — CLI-Driven Infrastructure Setup <span class="phase-badge" style="background:var(--blue-dim);color:var(--blue);">H 2–6 <span class="hours">&middot; 3 prompts</span></span></h2>

<!-- PROMPT 1.1 -->
<h3 id="p1-1">Prompt 1.1 — Scaffold the Entire Project via CLI</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code (terminal mode)</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 2 — Right after scope lock</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt &middot; CLI</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Set up a complete Next.js + Payload CMS project with Neon database and Vercel deployment. Execute all commands sequentially.

## Step 1: Create Next.js project
npx create-next-app@latest {{PROJECT_NAME}} --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

## Step 2: Navigate into project
cd {{PROJECT_NAME}}

## Step 3: Initialize git
git init &amp;&amp; git add -A &amp;&amp; git commit -m "chore: initial Next.js scaffold"

## Step 4: Install Payload CMS and its dependencies
pnpm add payload @payloadcms/next @payloadcms/db-postgres @payloadcms/richtext-lexical @payloadcms/plugin-seo @payloadcms/plugin-redirects sharp

## Step 5: Install additional dependencies
pnpm add @neondatabase/serverless zod lucide-react class-variance-authority clsx tailwind-merge

## Step 6: Initialize shadcn/ui
pnpm dlx shadcn@latest init -d

## Step 7: Add core shadcn components
pnpm dlx shadcn@latest add button card input label textarea select separator sheet dialog dropdown-menu navigation-menu accordion tabs badge avatar toast form

## Step 8: Create Vercel project
vercel link --yes

## Step 9: Set up Neon database (if using Neon CLI)
neonctl databases create --name {{PROJECT_NAME}} --project-id {{NEON_PROJECT_ID}}

## Step 10: Set environment variables on Vercel
vercel env add DATABASE_URI production preview development
# Paste: postgresql://{{user}}:{{password}}@{{host}}/{{dbname}}?sslmode=require
vercel env add PAYLOAD_SECRET production preview development
# Generate: openssl rand -hex 32

After running all commands, confirm:
- [ ] Next.js dev server starts without errors (pnpm dev)
- [ ] Payload admin loads at /admin
- [ ] Database connection is live (check Payload startup logs)
- [ ] Vercel project is linked (vercel ls shows it)</div>
</div>

<!-- PROMPT 1.2 -->
<h3 id="p1-2">Prompt 1.2 — Configure Payload CMS with All Collections</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 3–4, after scaffold is running</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Set up Payload CMS v3 configuration for this project. The CMS is embedded inside Next.js (not separate).

Create the following file structure:

/src
  /payload
    payload.config.ts        — Main Payload config
    /collections
      Pages.ts               — Dynamic pages with layout builder
      Posts.ts                — Blog posts
      Media.ts                — Media uploads
      Users.ts                — Admin users
      Projects.ts             — Portfolio/case study items
      Testimonials.ts         — Client testimonials
      Team.ts                 — Team members
    /globals
      Header.ts               — Site header nav links
      Footer.ts               — Footer columns, links, copyright
      SiteSettings.ts         — Site name, description, OG defaults, social URLs
    /blocks
      HeroBlock.ts            — Hero section (heading, subheading, CTA, background)
      ContentBlock.ts         — Rich text content
      CTABlock.ts             — Call to action (heading, text, button)
      FeaturesBlock.ts        — Features grid (icon, title, description)
      TestimonialsBlock.ts    — Testimonial carousel/grid
      FAQBlock.ts             — Accordion FAQ
      FormBlock.ts            — Contact form
    /fields
      slug.ts                 — Reusable slug field with auto-generate from title
      richText.ts             — Configured Lexical rich text field
      link.ts                 — Reusable link field (internal page ref or external URL)

Requirements for payload.config.ts:
- Use @payloadcms/db-postgres adapter with Neon DATABASE_URI
- Use @payloadcms/richtext-lexical
- Enable @payloadcms/plugin-seo on Pages and Posts collections
- Enable @payloadcms/plugin-redirects
- Set serverURL from NEXT_PUBLIC_SITE_URL env var
- Enable sharp for image resizing

Requirements for Pages collection:
- Title (text, required)
- Slug (auto-generated from title, unique, indexed)
- Layout (array of blocks — the layout builder)
- Status (draft/published)
- publishedAt (date)
- SEO fields via plugin (meta title, meta description, meta image)

Patterns:
- Every collection must have TypeScript types auto-generated
- Slugs: lowercase, hyphens only, no special chars
- All text fields should have maxLength
- Media must have alt text required
- Posts need "categories" relationship and "author" relationship to Users</div>
</div>

<!-- PROMPT 1.3 -->
<h3 id="p1-3">Prompt 1.3 — Set Up Tailwind Theme to Match Brand Kit</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code or Gemini</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 4–5, once brand assets are collected</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Configure the Tailwind CSS theme and shadcn/ui CSS variables to match this brand kit.

&lt;brand&gt;
Primary color: {{HEX}}
Secondary color: {{HEX}}
Accent color: {{HEX}}
Background: {{HEX}}
Surface/Card: {{HEX}}
Text primary: {{HEX}}
Text muted: {{HEX}}
Border: {{HEX}}
Font headings: {{FONT NAME}} (Google Fonts)
Font body: {{FONT NAME}} (Google Fonts)
Border radius preference: {{sharp / slightly-rounded / rounded / pill}}
&lt;/brand&gt;

Update these files:

1. **src/app/globals.css** — Update the shadcn CSS variables in :root and .dark to match the brand colors. Map primary, secondary, accent, background, foreground, card, popover, muted, destructive, border, input, ring.

2. **tailwind.config.ts** — Extend with custom colors, font family declarations, custom spacing, animation keyframes.

3. **src/app/layout.tsx** — Import Google Fonts via next/font/google, apply heading font to --font-heading CSS variable, body font to body class.

4. **src/components/ui/button.tsx** — Verify variants render correctly. If the brand has specific button styles (gradient, shadow), add a "brand" variant.

Output the complete updated files. Do not modify shadcn component logic, only theme tokens.</div>
</div>
</div>

<hr>

<!-- ======================================================================== -->
<!--                     PHASE 2 — AI VIBE CODING                             -->
<!-- ======================================================================== -->

<div class="phase-purple">
<h2 id="p2">Phase 2 — AI Vibe Coding Sprint <span class="phase-badge" style="background:var(--accent-dim);color:var(--accent);">H 6–24 <span class="hours">&middot; 6 prompts</span></span></h2>

<div class="callout tip"><p><strong>Parallelization tip:</strong> Run Prompts 2.1 through 2.4 across different AI tools simultaneously. Assign Claude Code to layout, Gemini to pages, Kimi 2.5 to SEO, and Codex to effects.</p></div>

<!-- PROMPT 2.1 -->
<h3 id="p2-1">Prompt 2.1 — Generate the Full Layout Shell</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 6 — First prompt of the sprint</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Create the complete site layout shell with responsive header, footer, and page wrapper.

## Header (/src/components/layout/Header.tsx)
- Server component that fetches nav links from Payload's Header global
- Desktop: horizontal nav using shadcn NavigationMenu, logo on left, CTA button on right
- Mobile: shadcn Sheet as hamburger drawer menu
- Sticky on scroll with backdrop blur (sticky top-0 z-50 bg-background/80 backdrop-blur-md)
- Active link highlighting based on current pathname

## Footer (/src/components/layout/Footer.tsx)
- Server component fetching from Payload's Footer global
- Multi-column layout: Company info + logo | Quick links | Resources | Contact
- Social media icon links (lucide-react icons)
- Copyright with dynamic year
- Bottom bar with Privacy Policy and Terms links

## Page wrapper (/src/app/layout.tsx)
- Wrap children in: Header → &lt;main&gt;{children}&lt;/main&gt; → Footer
- Add a skip-to-content link for accessibility
- Include a Toaster component from shadcn for notifications

## Also create:
- /src/lib/payload.ts — Helper to get Payload instance
- /src/lib/utils.ts — cn() helper (should already exist from shadcn init)

Use Payload's local API for all data fetching:
const payload = await getPayload({ config: configPromise })
const header = await payload.findGlobal({ slug: 'header' })</div>
</div>

<!-- PROMPT 2.2 -->
<h3 id="p2-2">Prompt 2.2 — Generate the Home Page with All Blocks</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code (primary) + Gemini (alternative sections)</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 7–10</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Build the home page at /src/app/(frontend)/page.tsx that renders Payload CMS blocks dynamically.

## Architecture
Fetch the page with slug "home" from Pages collection. Render the layout blocks array using a RenderBlocks component.

## Create: /src/components/blocks/RenderBlocks.tsx
Map each block type to its React component:
- hero → HeroBlock        - content → ContentBlock
- cta → CTABlock           - features → FeaturesBlock
- testimonials → TestimonialsBlock
- faq → FAQBlock           - form → FormBlock

## Block components to create:

### HeroBlock — Aceternity "Spotlight" or "Lamp" background, heading (text-5xl md:text-7xl), subheading, two CTA buttons (primary + outline). Responsive: stack on mobile.

### FeaturesBlock — Section heading + description, grid (1→2→3 cols), each card: shadcn Card with lucide icon, title, description. Aceternity "HoverEffect" on cards.

### TestimonialsBlock — Fetch from Payload Testimonials collection. Grid or carousel with avatar, name, role, company, quote, star rating. shadcn Card + Avatar.

### CTABlock — Full-width gradient section, centered heading + description + button. Aceternity "BackgroundBeams" effect.

### FAQBlock — shadcn Accordion. Section heading + question/answer pairs. Add JSON-LD FAQPage structured data.

### ContentBlock — Renders Payload Lexical rich text. Prose container (max-w-3xl mx-auto).

### FormBlock — Contact form (name, email, phone, message). shadcn form + react-hook-form + Zod. Client component. Server Action on submit. Toast notifications. Honeypot for spam.

Every block must accept typed props matching its Payload block schema.</div>
</div>

<!-- PROMPT 2.3 -->
<h3 id="p2-3">Prompt 2.3 — Generate All Interior Pages</h3>

<div class="callout tool"><p><strong>Tool:</strong> Gemini or Kimi 2.5 (run parallel with 2.2)</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 10–16</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Create all interior pages. Each is a server component fetching from Payload CMS.

## Dynamic CMS Pages — /src/app/(frontend)/[slug]/page.tsx
Catch-all for CMS pages. Fetch by slug, render blocks via RenderBlocks. Export generateMetadata() from SEO plugin fields. Export generateStaticParams() for all published pages. Return notFound() if missing.

## Blog Index — /src/app/(frontend)/blog/page.tsx
Fetch all published posts ordered by publishedAt desc. Grid of post cards (featured image, category badge, title, excerpt, date, read time). Pagination with "Load More". Category filter chips at top.

## Blog Post — /src/app/(frontend)/blog/[slug]/page.tsx
Fetch single post by slug. Article layout: featured image, title, author + date + read time, categories as badges. Rich text body via Lexical renderer. "Related posts" section (3 posts from same category). JSON-LD Article structured data. generateStaticParams().

## Contact — /src/app/(frontend)/contact/page.tsx
Two-column: contact form left (reuse FormBlock), contact info right (from SiteSettings global). JSON-LD LocalBusiness structured data.

## Legal — /src/app/(frontend)/privacy-policy/page.tsx and /terms/page.tsx
Simple CMS content pages. Optional noindex meta.

For EVERY page ensure:
1. generateMetadata() with proper title, description, OG tags
2. Server component (no "use client" at page level)
3. Loading states with Suspense or loading.tsx
4. Error handling with error.tsx</div>
</div>

<!-- PROMPT 2.4 -->
<h3 id="p2-4">Prompt 2.4 — SEO Infrastructure</h3>

<div class="callout tool"><p><strong>Tool:</strong> Kimi 2.5 or Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 16–18</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Set up the complete SEO infrastructure for the Next.js + Payload CMS site.

## 1. Dynamic Sitemap — /src/app/sitemap.ts
Fetch ALL published pages and posts from Payload. Add static routes (/, /blog, /contact). Set priorities: home=1.0, pages=0.8, posts=0.6, legal=0.3. Base URL from NEXT_PUBLIC_SITE_URL.

## 2. Robots.txt — /src/app/robots.ts
Allow all crawlers. Disallow: /admin, /api, /_next. Include sitemap URL.

## 3. Root Metadata — /src/app/layout.tsx
metadataBase, title template ('%s | {{Site Name}}'), default description from SiteSettings, openGraph defaults, twitter card, icons, manifest.

## 4. JSON-LD Structured Data — /src/components/seo/JsonLd.tsx
Reusable component for: Organization, WebSite with SearchAction, BreadcrumbList, Article (blog), FAQPage (FAQ blocks), LocalBusiness (contact).

## 5. OG Image Route — /src/app/og/route.tsx
Dynamic OG image generator using next/og (ImageResponse). Accept title/description as search params. Branded card: logo, title, gradient background. Size: 1200x630.

## 6. Web Manifest — /public/site.webmanifest
Standard PWA manifest with site name, colors, icons.

Verify:
- /sitemap.xml returns valid XML with all pages
- /robots.txt is correct
- View source shows proper meta and OG tags
- /og?title=Test renders an image</div>
</div>

<!-- PROMPT 2.5 -->
<h3 id="p2-5">Prompt 2.5 — Add Aceternity UI Effects</h3>

<div class="callout tool"><p><strong>Tool:</strong> Codex or Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 18–22</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Add Aceternity UI visual effects throughout the site. ENHANCEMENT-ONLY — site must work perfectly without them (progressive enhancement).

Create components in: /src/components/aceternity/

## Apply these effects:

### Hero — SpotlightEffect or LampEffect as background. Don't block text readability. Respect prefers-reduced-motion.

### Feature Cards — CardHoverEffect for hover glow/tilt. Keep subtle.

### Text — TextGenerateEffect on hero heading (typewriter/fade-in). FlipWords for rotating tagline. Trigger once on viewport entry only.

### Scroll — TracingBeam for blog post reading progress. InfiniteMovingCards for testimonial ticker.

### Backgrounds — BackgroundBeams on CTA section. Dot/Grid Background for texture sections.

## Rules:
1. Every Aceternity component must be "use client"
2. Wrap in Suspense or dynamic(() =&gt; import(...), { ssr: false })
3. Test: mobile-friendly? No layout shift? No Lighthouse hit?
4. Add to globals.css:
   @media (prefers-reduced-motion: reduce) {
     .aceternity-animation { animation: none !important; transition: none !important; }
   }
5. Do NOT use Aceternity for layout or navigation — shadcn/ui only
6. Keep total animation JS under 50KB gzipped</div>
</div>

<!-- PROMPT 2.6 -->
<h3 id="p2-6">Prompt 2.6 — Build Contact Form with Server Action</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 22–24</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Build a complete contact form with Next.js Server Actions, Zod validation, rate limiting, and spam protection.

## Form Component — /src/components/forms/ContactForm.tsx ("use client")
Fields: name (required), email (required, valid), phone (optional), subject (select dropdown), message (required, min 20 chars). Use shadcn Form components + react-hook-form + zodResolver. Honeypot: hidden "website" field — if filled, silently reject. Loading spinner on submit. Toast on success/error.

## Server Action — /src/app/(frontend)/contact/actions.ts ("use server")
Validate with same Zod schema. Check honeypot. Rate limit: 3/IP/hour. Store in Payload FormSubmissions collection OR send email via Resend/SendGrid. Return { success, message }.

## FormSubmissions Collection — /src/payload/collections/FormSubmissions.ts
Fields: name, email, phone, subject, message, submittedAt, read (boolean). Admin-only, sortable by date, filterable by read/unread.

## Shared Zod schema — /src/lib/validations/contact.ts</div>
</div>
</div>

<hr>

<!-- ======================================================================== -->
<!--                     PHASE 3 — HUMAN REVIEW                               -->
<!-- ======================================================================== -->

<div class="phase-orange">
<h2 id="p3">Phase 3 — Human Review &amp; Brand Alignment <span class="phase-badge" style="background:var(--orange-dim);color:var(--orange);">H 24–36 <span class="hours">&middot; 3 prompts</span></span></h2>

<div class="callout warn"><p><strong>Important:</strong> These prompts have <code>{{PASTE}}</code> placeholders. Fill them with the human reviewer's actual notes before running.</p></div>

<!-- PROMPT 3.1 -->
<h3 id="p3-1">Prompt 3.1 — Brand Alignment Fix Pass</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 26–30, after the designer's review</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">The human design reviewer has flagged the following brand alignment issues. Fix each one precisely.

&lt;review_notes&gt;
{{PASTE THE DESIGNER'S REVIEW NOTES HERE}}

Example format:
- [ ] Hero heading is too small on desktop, should be 72px not 56px
- [ ] Button border radius should be 12px everywhere, currently mixed
- [ ] The green accent #22c55e is not the brand green #10b981 — update globally
- [ ] Card shadows are too harsh, use shadow-sm instead of shadow-lg
- [ ] Mobile nav sheet should slide from right, not left
- [ ] Footer needs more vertical padding (py-16 instead of py-8)
- [ ] Testimonial cards need the client's company logo, not just avatar
&lt;/review_notes&gt;

For each issue:
1. Identify the exact file(s) and line(s) to change
2. Make the change
3. Verify no other components are affected (especially if modifying theme tokens)

After all fixes, run: pnpm build — ensure zero errors.</div>
</div>

<!-- PROMPT 3.2 -->
<h3 id="p3-2">Prompt 3.2 — Responsive QA Fix Pass</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code or Gemini</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 30–34, after manual responsive testing</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Fix these responsive design issues found during QA testing.

&lt;responsive_issues&gt;
{{PASTE RESPONSIVE QA NOTES — organized by breakpoint}}

Example:
### Mobile (&lt; 640px)
- [ ] Hero text overflows on iPhone SE width (320px)
- [ ] Features grid should be single column, currently showing 2 columns squished
- [ ] Navigation Sheet: close button overlaps the logo

### Tablet (640px – 1024px)
- [ ] Blog grid should be 2 columns, currently 3 columns too narrow
- [ ] CTA section padding too large, wasting space

### Desktop (&gt; 1024px)
- [ ] Max content width should cap at 1280px, currently stretches full width
- [ ] Sidebar on blog post page should become sticky
&lt;/responsive_issues&gt;

For each fix:
1. Use Tailwind responsive prefixes (sm:, md:, lg:, xl:) — NO custom media queries
2. Verify the fix doesn't break other breakpoints
3. Ensure no horizontal scrollbar at any width
4. Touch targets at least 44x44px on mobile</div>
</div>

<!-- PROMPT 3.3 -->
<h3 id="p3-3">Prompt 3.3 — Accessibility Audit Fix Pass</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 34–36</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Run an accessibility audit and fix all issues. Target WCAG 2.1 AA.

Check and fix:

1. **Color contrast** — 4.5:1 for normal text, 3:1 for large text. Check muted colors.
2. **Heading hierarchy** — One h1 per page, h2→h3 in order, no skipped levels.
3. **Image alt text** — All images have descriptive alt. Decorative images: alt="".
4. **Form labels** — Every input has associated label. Verify shadcn FormLabel.
5. **Keyboard nav** — Tab through every page. Focus ring visible (focus-visible:ring-2).
6. **ARIA landmarks** — Correct use of header, main, footer, nav, aside. Label navs if multiple.
7. **Skip to content** — Verify skip link works and focuses on main.
8. **Reduced motion** — All Aceternity animations respect prefers-reduced-motion.
9. **Screen reader text** — sr-only text for icon-only buttons (hamburger, social, close).
10. **Language** — html lang="en" is set.

Output a checklist of everything checked and fixed.</div>
</div>
</div>

<hr>

<!-- ======================================================================== -->
<!--                     PHASE 4 — SEO & PERFORMANCE                          -->
<!-- ======================================================================== -->

<div class="phase-cyan">
<h2 id="p4">Phase 4 — SEO Hardening &amp; Performance <span class="phase-badge" style="background:var(--cyan-dim);color:var(--cyan);">H 36–42 <span class="hours">&middot; 2 prompts</span></span></h2>

<!-- PROMPT 4.1 -->
<h3 id="p4-1">Prompt 4.1 — SEO Final Verification</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 36–38</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Perform a comprehensive SEO verification and fix any gaps.

## Meta Tags (check EVERY page)
- [ ] &lt;title&gt; unique, under 60 chars, includes brand name
- [ ] &lt;meta description&gt; unique, 120-160 chars, includes target keyword
- [ ] og:title, og:description, og:image, og:url, og:type set
- [ ] twitter:card = "summary_large_image"
- [ ] link rel="canonical" matches page URL

## Sitemap (/sitemap.xml)
- [ ] Lists ALL published pages and posts
- [ ] Does NOT list /admin, /api, drafts, 404
- [ ] lastmod dates accurate
- [ ] Consistent domain (https, www or non-www)

## Structured Data
- [ ] Home: Organization + WebSite schemas
- [ ] Blog posts: Article with author, datePublished, dateModified, publisher
- [ ] FAQ sections: FAQPage schema
- [ ] Contact: LocalBusiness schema
- [ ] All pages: BreadcrumbList
- Validate at: https://search.google.com/test/rich-results

## Technical SEO
- [ ] robots.txt allows all public pages
- [ ] No broken internal links
- [ ] 404 page exists with proper status code
- [ ] Trailing slashes consistent (configure in next.config.js)
- [ ] No duplicate content (redirects in place)
- [ ] Images have descriptive filenames and alt text</div>
</div>

<!-- PROMPT 4.2 -->
<h3 id="p4-2">Prompt 4.2 — Lighthouse Performance Optimization</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 38–42</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Optimize the site to score 90+ on all Lighthouse categories.

## Images
- ALL images use next/image with proper width/height or fill
- Add sizes prop for responsive images
- priority prop on above-the-fold images (hero, logo)
- quality={80} default, lazy load below-fold images
- Ensure Payload sharp generates WebP/AVIF variants

## JavaScript
- Audit "use client" — minimize client components
- dynamic(() =&gt; import(...), { ssr: false }) for Aceternity and heavy libs
- Move heavy components below fold into Suspense boundaries

## Fonts
- next/font/google with display: 'swap'
- Only load used weights (400, 600, 700)
- Subset to latin for English sites

## Caching &amp; ISR
- Static assets: max-age=31536000, immutable
- HTML pages: s-maxage=3600, stale-while-revalidate=86400
- CMS pages: revalidate: 3600 (rebuild hourly)

## Core Web Vitals
- LCP &lt; 2.5s (preload hero, inline critical CSS)
- INP &lt; 200ms (minimize main thread blocking)
- CLS &lt; 0.1 (explicit image dimensions, no font/layout shift)

## next.config.js
- output: 'standalone'
- Redirects: www → non-www (or vice versa)
- Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy

Run: pnpm build — flag any page over 200KB first-load JS.</div>
</div>
</div>

<hr>

<!-- ======================================================================== -->
<!--                     PHASE 5 — DEPLOY & LAUNCH                            -->
<!-- ======================================================================== -->

<div class="phase-yellow">
<h2 id="p5">Phase 5 — Deploy, Launch &amp; Handoff <span class="phase-badge" style="background:var(--yellow-dim);color:var(--yellow);">H 42–48 <span class="hours">&middot; 3 prompts</span></span></h2>

<!-- PROMPT 5.1 -->
<h3 id="p5-1">Prompt 5.1 — Production Deployment via Vercel CLI</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code (terminal)</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 42–44</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt &middot; CLI</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Execute the production deployment checklist via Vercel CLI.

## Pre-deploy checks
pnpm build   # Must complete with zero errors
pnpm lint    # Must pass

## Verify environment variables
vercel env ls
Required: DATABASE_URI, PAYLOAD_SECRET, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_GA_ID

## Deploy
vercel deploy --prod

## Domain setup
vercel domains add {{domain.com}}
vercel domains add www.{{domain.com}}

## Post-deploy verification
- [ ] Homepage loads at https://{{domain.com}}
- [ ] SSL certificate valid (green padlock)
- [ ] /admin loads and Payload login works
- [ ] /sitemap.xml returns valid XML
- [ ] /robots.txt correct
- [ ] OG image: /og?title=Test
- [ ] Contact form submits successfully
- [ ] All internal links work (no 404s)
- [ ] Mobile responsive — check on actual phone

## Analytics
vercel analytics enable</div>
</div>

<!-- PROMPT 5.2 -->
<h3 id="p5-2">Prompt 5.2 — Final Production Smoke Test</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 44–46</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Run a comprehensive smoke test on the live site at https://{{domain.com}}.

Create a Node.js test script that checks:

## 1. Page availability
Fetch /sitemap.xml, parse all URLs. HTTP GET each, assert status 200. Response time &lt; 3s.

## 2. SEO checks
Verify &lt;title&gt;, &lt;meta description&gt;, and &lt;link canonical&gt; on every page. /robots.txt accessible. /sitemap.xml valid XML.

## 3. Asset checks
All images return 200. CSS/JS bundles load. Fonts load without FOUT/FOIT.

## 4. Functionality
Contact form: submit test data, verify success. Nav links: all point to valid URLs. Blog pagination: page 2+ works. 404: /nonexistent-page returns 404 with custom page.

## 5. Performance
LCP &lt; 2.5s, CLS &lt; 0.1, FID &lt; 100ms.

Output: test results table with pass/fail for each check. Use Node.js fetch — no Playwright needed.</div>
</div>

<!-- PROMPT 5.3 -->
<h3 id="p5-3">Prompt 5.3 — Generate Client Handoff Documentation</h3>

<div class="callout tool"><p><strong>Tool:</strong> Claude Code or Gemini</p></div>
<div class="callout when"><p><strong>When:</strong> Hour 46–48</p></div>

<div class="code-block">
  <div class="code-header"><span class="lang">prompt</span><button class="copy-btn" onclick="copyCode(this)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy</button></div>
  <div class="code-body">Generate a client handoff document in markdown.

## 1. Login Credentials &amp; Access
- Payload CMS admin URL: https://{{domain}}/admin
- Default admin account (remind to change password)
- Vercel dashboard URL
- Neon database dashboard URL
- Domain registrar / DNS provider details

## 2. Content Management Guide (Payload CMS)
Step-by-step for:
- Logging into admin panel
- Editing an existing page (Pages → click → edit blocks → save → publish)
- Creating a new blog post (Posts → Create New → fill → upload image → publish)
- Updating navigation (Header global)
- Updating footer (Footer global)
- Uploading and managing media (Media library → upload → set alt text)
- Updating site settings (SiteSettings global)
- Managing per-page SEO (SEO section → meta title, description, OG image)
- Previewing changes before publishing

## 3. Technical Overview (for their developer)
- Tech stack with version numbers
- Repository URL and how to clone/run locally
- Environment variables needed (names only, not values)
- Deploy: push to main → Vercel auto-deploys
- Dev server: pnpm install &amp;&amp; pnpm dev
- Database: Neon dashboard, backups
- Payload CMS: where collections are defined, how to add fields

## 4. SEO &amp; Analytics
- Google Search Console: verify ownership, submit sitemap
- Google Analytics: tracking ID setup
- Sitemap URL: https://{{domain}}/sitemap.xml
- How SEO fields work in Payload

## 5. Support &amp; Maintenance
- Post-launch support policy
- How to request changes
- Recommended: monthly dependency updates
- Monitoring: Vercel for errors, Neon for DB health

Format with table of contents at top.</div>
</div>
</div>

<hr>

<!-- ============================== SPEED TIPS ============================== -->

<h2 id="tips">Speed Tips for Maximum Velocity</h2>

<ol>
  <li><strong>Run AI tools in parallel</strong> — While Claude Code builds layout, have Gemini generate pages, and Kimi 2.5 set up SEO infrastructure simultaneously.</li>
  <li><strong>Use the system prompt</strong> — Set it in every AI session so they all share the same coding standards and tech stack knowledge.</li>
  <li><strong>Copy-paste block schemas</strong> — When AI generates a Payload block, immediately paste the schema into the next prompt so component types match exactly.</li>
  <li><strong>Don't iterate in AI</strong> — If output is 80% right, manually fix the 20% instead of re-prompting. Faster for small tweaks.</li>
  <li><strong>Commit after each phase</strong> — <code>git add -A && git commit -m "phase X: description"</code> so you can always roll back.</li>
  <li><strong>Preview deploy early</strong> — Run <code>vercel deploy</code> (without <code>--prod</code>) after Phase 2 to get a preview URL for the human review in Phase 3.</li>
</ol>

<hr>

<p style="text-align:center; color:var(--text-dim); font-size:13px; margin-top:48px;">
  48h Website Development Prompt Playbook &middot; Built for Next.js + Payload CMS + Vercel + Neon
</p>

</div><!-- .content -->
</div><!-- /panel-prompts -->
</div><!-- .main -->

<!-- ============ BACK TO TOP ============ -->
<button class="back-to-top" id="backToTop" onclick="window.scrollTo({top:0,behavior:'smooth'})">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>
</button>
`;

export default function Page() {
  useEffect(() => {
    // ---- TAB SWITCHING ----
    let activeTab = 'diagram';

    function switchTab(tabId: string) {
      activeTab = tabId;

      // Toggle tab buttons
      document.querySelectorAll('.sidebar-tabs button').forEach(btn => btn.classList.remove('active'));
      const activeBtn = document.getElementById('tab-' + tabId);
      if (activeBtn) activeBtn.classList.add('active');

      // Toggle sidebar nav groups
      document.querySelectorAll('.sidebar-nav-group').forEach(g => g.classList.remove('visible'));
      const activeNav = document.getElementById('nav-' + tabId);
      if (activeNav) activeNav.classList.add('visible');

      // Toggle main panels
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      const activePanel = document.getElementById('panel-' + tabId);
      if (activePanel) activePanel.classList.add('active');

      // Scroll to top of main content
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Re-observe headings in the active panel for sidebar highlighting
      rebindObserver();

      // Reset sidebar active link
      document.querySelectorAll('.sidebar a').forEach(a => a.classList.remove('active'));
      const firstLink = activeNav ? activeNav.querySelector('a') : null;
      if (firstLink) firstLink.classList.add('active');

      // Close mobile sidebar after switching
      if (window.innerWidth <= 900) {
        document.querySelector('.sidebar')?.classList.remove('open');
      }
    }

    // ---- INTERSECTION OBSERVER (scoped to active tab) ----
    let observer: IntersectionObserver | null = null;

    function rebindObserver() {
      if (observer) observer.disconnect();

      observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const activeNavGroup = document.getElementById('nav-' + activeTab);
            if (!activeNavGroup) return;
            activeNavGroup.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            const link = activeNavGroup.querySelector('a[href="#' + e.target.id + '"]');
            if (link) link.classList.add('active');
          }
        });
      }, { rootMargin: '-80px 0px -60% 0px' });

      const activePanel = document.getElementById('panel-' + activeTab);
      if (activePanel) {
        activePanel.querySelectorAll('h1[id], h2[id], h3[id]').forEach(el => observer!.observe(el));
      }
    }

    // ---- COPY CODE BLOCK ----
    function copyCode(btn: HTMLElement) {
      const codeBlock = btn.closest('.code-block');
      if (!codeBlock) return;
      const codeBody = codeBlock.querySelector('.code-body');
      if (!codeBody) return;
      const code = (codeBody as HTMLElement).innerText;
      navigator.clipboard.writeText(code).then(() => {
        btn.classList.add('copied');
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy';
        }, 2000);
      });
    }

    // ---- SEARCH / FILTER SIDEBAR ----
    function filterSidebar(q: string) {
      q = q.toLowerCase();
      const activeNavGroup = document.getElementById('nav-' + activeTab);
      if (!activeNavGroup) return;
      activeNavGroup.querySelectorAll('a').forEach(a => {
        (a as HTMLElement).style.display = (!q || a.textContent!.toLowerCase().includes(q)) ? '' : 'none';
      });
    }

    // Set up global functions for inline onclick handlers
    (window as any).switchTab = switchTab;
    (window as any).copyCode = copyCode;
    (window as any).filterSidebar = filterSidebar;
    (window as any).rebindObserver = rebindObserver;

    // Initialize observer on page load
    rebindObserver();

    // ---- PROGRESS BAR ----
    const scrollHandler = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      const progressFill = document.getElementById('progressFill');
      if (progressFill) progressFill.style.width = pct + '%';

      // Back to top visibility
      const backToTop = document.getElementById('backToTop');
      if (backToTop) backToTop.classList.toggle('visible', h.scrollTop > 400);
    };
    window.addEventListener('scroll', scrollHandler);

    // ---- CTRL+K SEARCH FOCUS ----
    const keydownHandler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
      }
    };
    document.addEventListener('keydown', keydownHandler);

    // ---- CLOSE MOBILE SIDEBAR ON LINK CLICK ----
    const sidebarLinks = document.querySelectorAll('.sidebar a');
    const linkClickHandler = () => {
      if (window.innerWidth <= 900) {
        document.querySelector('.sidebar')?.classList.remove('open');
      }
    };
    sidebarLinks.forEach(a => {
      a.addEventListener('click', linkClickHandler);
    });

    // Cleanup
    return () => {
      window.removeEventListener('scroll', scrollHandler);
      document.removeEventListener('keydown', keydownHandler);
      sidebarLinks.forEach(a => {
        a.removeEventListener('click', linkClickHandler);
      });
      if (observer) observer.disconnect();
      delete (window as any).switchTab;
      delete (window as any).copyCode;
      delete (window as any).filterSidebar;
      delete (window as any).rebindObserver;
    };
  }, []);

  return (
    <div dangerouslySetInnerHTML={{ __html: bodyHTML }} />
  );
}
