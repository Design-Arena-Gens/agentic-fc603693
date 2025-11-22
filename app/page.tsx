"use client";

type KeyMetric = {
  value: string;
  label: string;
};

type Bullet = {
  title: string;
  description: string;
};

type TimelineItem = {
  phase: string;
  description: string;
  horizon: string;
  focus: string[];
};

type ROIItem = {
  impact: string;
  detail: string;
};

type CaseStudy = {
  name: string;
  vessel: string;
  outcome: string;
  savings: string;
};

const keyMetrics: KeyMetric[] = [
  {
    value: "Jan 2023",
    label: "EEXI enforcement date"
  },
  {
    value: "96%",
    label: "World tonnage subject to compliance"
  },
  {
    value: "5–25%",
    label: "Typical gap to required EEXI"
  }
];

const regulatoryDrivers: Bullet[] = [
  {
    title: "IMO Regulation 2023",
    description:
      "Every existing vessel ≥ 400 GT must achieve an Energy Efficiency Existing Ship Index (EEXI) at or below the required limit for its ship type and size."
  },
  {
    title: "CII & EU ETS interplay",
    description:
      "EEXI is the prerequisite for continual operational compliance under the Carbon Intensity Indicator and upcoming EU Emissions Trading obligations."
  },
  {
    title: "Commercial pressure",
    description:
      "Charterers increasingly request EEXI-ready statements and carbon intensity profiles in fixture negotiations."
  }
];

const complianceLevers: Bullet[] = [
  {
    title: "Engine Power Limitation (EPL / SHaPoLi)",
    description:
      "Rapid route to compliance; typically delivers 5–10% index improvement while maintaining override capability for safety."
  },
  {
    title: "Energy Saving Devices",
    description:
      "Propeller boss cap fins, ducts, and rudder bulbs unlock 3–8% energy gains and are CapEx-light for payback under 2 years."
  },
  {
    title: "Operational Optimization",
    description:
      "Speed rationalization, weather routing, and draught optimization provide 2–6% additional efficiency uplift and prepare for CII monitoring."
  }
];

const technicalUpgrades: Bullet[] = [
  {
    title: "Propulsion retrofits",
    description:
      "New-generation propellers, wake equalizing ducts, and high-performance hull coatings collectively offer 8–20% fuel savings."
  },
  {
    title: "Waste Heat Recovery",
    description:
      "Organic Rankine cycle or economizer upgrades recover 2–4% main engine energy, supporting EEXI margin while stabilizing hotel load."
  },
  {
    title: "Hybridization",
    description:
      "Battery-assisted peak shaving on auxiliary loads reduces transient fuel consumption and supports port emission restrictions."
  }
];

const digitalEnablers: Bullet[] = [
  {
    title: "Digital twins",
    description:
      "Hull and propeller performance models forecast index delta per intervention, removing guesswork from retrofit investment planning."
  },
  {
    title: "EM&V Automation",
    description:
      "Sensor fusion plus ESG-ready reporting reduces manual compliance effort by 60% and ensures EEXI certificates stay audit-ready."
  },
  {
    title: "Predictive maintenance",
    description:
      "Machine-learning based machinery analytics limit efficiency drift from fouling and engine degradation, protecting the EEXI margin."
  }
];

const roadmap: TimelineItem[] = [
  {
    phase: "Phase 1 · Technical baseline",
    description:
      "Collect sea trials, noon data, and propulsion configuration; run reference speed power recalculation with conservative correction factors.",
    horizon: "Weeks 1–4",
    focus: ["EEXI gap quantification", "Weather-corrected baseline", "Capital planning"]
  },
  {
    phase: "Phase 2 · Compliance design",
    description:
      "Model candidate measures, simulate index impact, and co-create retrofit stack aligned to dry dock windows and CapEx envelope.",
    horizon: "Weeks 5–10",
    focus: ["Measure prioritisation", "Technical feasibility", "Stakeholder input"]
  },
  {
    phase: "Phase 3 · Execution & certification",
    description:
      "Deploy approved solutions, verify via capacity test, submit revised EEXI technical file, and obtain class statement.",
    horizon: "Weeks 11–24",
    focus: ["Shipyard oversight", "Sea-trial validation", "Class engagement"]
  },
  {
    phase: "Phase 4 · Performance governance",
    description:
      "Embed continuous performance monitoring, integrate CII dashboards, and define corrective action triggers.",
    horizon: "Ongoing",
    focus: ["Digital reporting", "CII readiness", "Commercial narrative"]
  }
];

const roiMetrics: ROIItem[] = [
  {
    impact: "4–7% net fuel cost reduction",
    detail:
      "Typical savings across VLCCs and Capesize vessels post retrofit stack, assuming USD 600/tonne bunker price."
  },
  {
    impact: "12–24 month payback period",
    detail:
      "Combination of low CapEx EPL, energy saving devices, and operational optimization delivers rapid return on capital."
  },
  {
    impact: "2.5–3.2 gCO₂/t-nm intensity drop",
    detail:
      "Validated via ISO 19030-aligned monitoring, positioning fleet in top quartile CII trajectories."
  }
];

const caseStudies: CaseStudy[] = [
  {
    name: "Atlantic Pioneer",
    vessel: "VLCC · 2011 build",
    outcome:
      "EPL plus wake-equalizing duct achieved 18% EEXI reduction; vessel chartered at premium to LNG major for 3-year term.",
    savings: "USD 1.8M annual fuel savings"
  },
  {
    name: "Nordic Horizon",
    vessel: "Capesize · 2010 build",
    outcome:
      "Hull coating renewal and propeller retrofit delivered compliant index and 5% better CII rating in year one.",
    savings: "USD 1.1M avoided EU ETS exposure"
  },
  {
    name: "Pacific Aurora",
    vessel: "Container 8,500 TEU",
    outcome:
      "Hybrid auxiliary system with analytics layer removed EEXI gap and created 4% schedule flexibility for slow steaming.",
    savings: "USD 0.9M cost avoidance"
  }
];

const nextSteps = [
  {
    title: "Diagnostic workshop",
    description: "2-week sprint to capture technical baseline, commercial ambitions, and regulatory exposure."
  },
  {
    title: "Retrofit playbook",
    description: "Ship-specific intervention roadmap with CapEx, downtime, and index uplift forecasts."
  },
  {
    title: "Execution governance",
    description: "Joint PMO with KPI dashboard, supplier management, and class submission cadence."
  }
];

export default function Page() {
  return (
    <div className="page-shell">
      <header className="inner-hero">
        <span className="hero-topline">Executive Briefing</span>
        <h1 className="hero-heading">
          Accelerating <span className="hero-highlight">Energy Efficiency</span> for Existing Ships (EEXI)
        </h1>
        <p className="section-description">
          A board-grade narrative aligning regulatory urgency, technical pathways, and investment returns to
          unlock compliant, future-fit fleets by 2025.
        </p>
        <div className="hero-metrics">
          {keyMetrics.map((metric) => (
            <div className="metric-card" key={metric.label}>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </div>
        <div className="hero-footer">
          <span>
            <strong>Audience:</strong> Ship owners · Charterers · PE investors · Technical management
          </span>
          <span>
            <strong>Outcome:</strong> Clear investment case and execution roadmap for EEXI-aligned retrofits
          </span>
        </div>
      </header>

      <main>
        <section className="grid-layout">
          <div className="grid-span-7 content-card">
            <span className="section-label">1 · Regulatory signal</span>
            <h2 className="section-title">Why EEXI now defines the competitiveness baseline</h2>
            <ul className="list">
              {regulatoryDrivers.map((item) => (
                <li className="list-item" key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <div className="section-description">{item.description}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid-span-5 content-card">
            <span className="section-label">Signal to noise</span>
            <h2 className="section-title">Market momentum</h2>
            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-impact">68% retrofit backlog</div>
                <div className="stat-detail">Share of non-EEXI compliant tonnage with planned upgrades before 2026.</div>
              </div>
              <div className="stat-box">
                <div className="stat-impact">+12% charter premium</div>
                <div className="stat-detail">Average rate uplift for compliant vessels on time-charter renewal.</div>
              </div>
              <div className="stat-box">
                <div className="stat-impact">2040 net-zero corridor</div>
                <div className="stat-detail">Bilateral agreements accelerating green shipping corridors, prioritising compliant fleets.</div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid-layout">
          <div className="grid-span-5 content-card">
            <span className="section-label">2 · Compliance levers</span>
            <h2 className="section-title">Fast-track measures to close the EEXI gap</h2>
            <ul className="list">
              {complianceLevers.map((item) => (
                <li className="list-item" key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <div className="section-description">{item.description}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid-span-7 content-card">
            <span className="section-label">Technology stack</span>
            <h2 className="section-title">High-impact retrofit pathways</h2>
            <ul className="list">
              {technicalUpgrades.map((item) => (
                <li className="list-item" key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <div className="section-description">{item.description}</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="pill-group">
              <span className="badge">Dry-dock aligned</span>
              <span className="badge">Class approved</span>
              <span className="badge">Fuel agnostic</span>
            </div>
          </div>
        </section>

        <section className="grid-layout">
          <div className="grid-span-7 content-card">
            <span className="section-label">3 · Digital enablement</span>
            <h2 className="section-title">Analytics that keep the fleet compliant</h2>
            <ul className="list">
              {digitalEnablers.map((item) => (
                <li className="list-item" key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <div className="section-description">{item.description}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid-span-5 content-card">
            <span className="section-label">Financial lens</span>
            <h2 className="section-title">Investment case at a glance</h2>
            <div className="stats-grid">
              {roiMetrics.map((metric) => (
                <div className="stat-box" key={metric.impact}>
                  <div className="stat-impact">{metric.impact}</div>
                  <div className="stat-detail">{metric.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid-layout">
          <div className="grid-span-12 content-card grid-full">
            <span className="section-label">4 · Roadmap</span>
            <h2 className="section-title">Execution timeline from baseline to certification</h2>
            <div className="timeline">
              {roadmap.map((item) => (
                <div className="timeline-item" key={item.phase}>
                  <div className="timeline-heading">{item.phase}</div>
                  <div className="section-description">{item.description}</div>
                  <div className="pill-group">
                    <span className="pill">{item.horizon}</span>
                    {item.focus.map((focus) => (
                      <span className="pill" key={focus}>
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid-layout">
          <div className="grid-span-7 content-card">
            <span className="section-label">5 · Proof points</span>
            <h2 className="section-title">Demonstrated performance across vessel classes</h2>
            <div className="timeline">
              {caseStudies.map((study) => (
                <div className="timeline-item" key={study.name}>
                  <div className="timeline-heading">
                    {study.name} · {study.vessel}
                  </div>
                  <div className="section-description">{study.outcome}</div>
                  <span className="pill">{study.savings}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid-span-5 content-card">
            <span className="section-label">Change story</span>
            <h2 className="section-title">Narrative for stakeholders</h2>
            <ul className="list">
              {[
                "Owners: Secure asset longevity, protect charter revenue, and avoid stranded tonnage.",
                "Charterers: Access compliant liftings, meet scope 3 targets, and de-risk supply chains.",
                "Financiers: Align portfolios with Poseidon Principles trajectories and ESG mandates."
              ].map((text) => (
                <li className="list-item" key={text}>
                  <div className="section-description">{text}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <h3>Activation plan</h3>
          <p>Three moves to launch the EEXI upgrade programme across the fleet.</p>
        </div>
        <div className="footer-actions">
          {nextSteps.map((step) => (
            <div className="footer-step" key={step.title}>
              <span className="badge">{step.title}</span>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
