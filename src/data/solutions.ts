// Productized consulting engagements. Keep promises scoped and evidence-based.
export type SolutionMascot = 'relay' | 'fox' | 'whale' | 'octopus' | 'drone';
export interface Solution { slug: string; name: string; label: string; headline: string; summary: string; pain: string; review: string[]; deliverables: string[]; evidence: string; mascot: SolutionMascot; note?: string }
export const solutions: Solution[] = [
  {
    "slug": "finops",
    "name": "Cloud Cost Optimization & FinOps",
    "label": "Cost control",
    "headline": "Understand where your cloud budget goes.",
    "summary": "Identify cost-saving opportunities while accounting for reliability and operational risk.",
    "pain": "Cloud bills grow faster than product usage, shared costs have no owner, or teams cannot explain what changed.",
    "review": [
      "Cost and usage by account, environment and workload",
      "Idle capacity, sizing, storage and data-transfer drivers",
      "Cost allocation, budgets and ownership across clouds"
    ],
    "deliverables": [
      "Cost baseline and prioritized opportunities with assumptions",
      "Estimated impact, effort and operational risk for each change",
      "A practical optimization roadmap and validation criteria"
    ],
    "evidence": "Cloud-cost visibility and assessment across Azure environments; infrastructure-as-code and reporting automation experience.",
    "mascot": "whale"
  },
  {
    "slug": "delivery-optimization",
    "name": "Delivery & Release Optimization",
    "label": "Faster delivery",
    "headline": "Make releases predictable, not painful.",
    "summary": "Find what slows releases down and reduce manual handoffs without weakening production controls.",
    "pain": "CI/CD exists, but slow approvals, fragile pipelines or inconsistent environments still delay releases.",
    "review": [
      "Release flow from commit to production, including queues and manual steps",
      "Pipeline, artifact, promotion, approval and rollback design",
      "Delivery metrics and deployment failure recovery"
    ],
    "deliverables": [
      "Baseline of the release path and its bottlenecks",
      "Prioritized automation and guardrail improvements",
      "A pilot plan with agreed validation and rollback criteria"
    ],
    "evidence": "Experience with Azure DevOps, GitHub Actions, infrastructure pipelines and cross-team release orchestration.",
    "mascot": "relay"
  },
  {
    "slug": "devsecops",
    "name": "Cloud Security & DevSecOps",
    "label": "Security",
    "headline": "Find security gaps before they become delivery risks.",
    "summary": "Review infrastructure security and release controls with a clear, actionable remediation plan.",
    "pain": "Access has accumulated over time, secrets are scattered, or security reviews arrive late and block delivery.",
    "review": [
      "Cloud IAM, workload identities and privilege boundaries",
      "Network segmentation, private endpoints, secrets and certificate practices",
      "IaC, dependency and CI/CD security controls; logging and ownership"
    ],
    "deliverables": [
      "Evidence-based findings ranked by business impact",
      "Remediation options with owners and dependencies",
      "Guardrail and access-review plan for agreed improvements"
    ],
    "evidence": "Cloud governance, hybrid connectivity, private access, secrets management and controlled deployment workflow experience.",
    "mascot": "fox",
    "note": "This is a scoped infrastructure and delivery review, not penetration testing or a certification."
  },
  {
    "slug": "multi-cloud",
    "name": "Multi-Cloud & Hybrid Architecture",
    "label": "Architecture",
    "headline": "Connect your environments without adding unnecessary complexity.",
    "summary": "Review cloud and on-prem dependencies, operating boundaries and migration choices.",
    "pain": "Azure, AWS, OCI or data-center environments have grown separately and are difficult to connect, govern or change.",
    "review": [
      "Current network topology, routing, DNS, identity and hybrid dependencies",
      "Landing zones, governance and infrastructure ownership",
      "Workload placement, migration paths, cost and resilience trade-offs"
    ],
    "deliverables": [
      "Current-state map and target architecture options",
      "Decision record and sequenced migration roadmap",
      "Access, dependency and validation plan for a low-risk pilot"
    ],
    "evidence": "Hands-on Azure, AWS and OCI architecture, hybrid networking, Terraform foundations and migration planning.",
    "mascot": "octopus"
  },
  {
    "slug": "platform-engineering",
    "name": "Platform Engineering & Automation",
    "label": "Less manual work",
    "headline": "Give delivery teams a reliable path to self-service.",
    "summary": "Reduce recurring infrastructure requests with clear standards and reusable automation.",
    "pain": "Engineers repeat setup work, environments diverge, and delivery relies on individual specialists.",
    "review": [
      "Infrastructure provisioning, state ownership and drift",
      "Existing developer workflows, reusable components and team handoffs",
      "Kubernetes and CI/CD guardrails, onboarding and documentation"
    ],
    "deliverables": [
      "Platform maturity and workflow assessment",
      "One prioritized self-service or standardization pilot",
      "Reusable patterns, ownership and adoption measures"
    ],
    "evidence": "Experience with Terraform/Terragrunt, Azure and OCI landing-zone patterns, Kubernetes and CI/CD self-service.",
    "mascot": "drone"
  },
  {
    "slug": "reliability",
    "name": "Reliability, Observability & Recovery",
    "label": "Operational resilience",
    "headline": "Know what fails, and be ready to recover.",
    "summary": "Make monitoring, recovery and operational ownership useful before the next incident.",
    "pain": "Alerts create noise, recurring incidents consume engineering time, or backup and recovery readiness are unclear.",
    "review": [
      "Monitoring, logs, alerts, critical customer journeys and escalation paths",
      "Incident patterns, runbooks and ownership",
      "Backup and restore evidence, recovery objectives and validation gaps"
    ],
    "deliverables": [
      "Operational risk map and prioritized findings",
      "Monitoring and runbook improvement plan",
      "Proposed recovery validation drill and agreed readiness measures"
    ],
    "evidence": "Experience with monitoring, operational reviews, infrastructure and recovery-readiness planning across Azure and OCI.",
    "mascot": "relay"
  },
  {
    "slug": "crisis-management",
    "name": "IT Crisis Management & Stabilization",
    "label": "Stabilization",
    "headline": "Stabilize a troubled IT initiative.",
    "summary": "Regain control of a troubled technical initiative with a focused stabilization plan.",
    "pain": "A stalled migration, unstable release programme or troubled platform initiative is putting business commitments at risk.",
    "review": [
      "Business-critical commitments, current blockers and recent changes",
      "Decision-making, dependencies and technical ownership",
      "Immediate stabilization priorities and recovery options"
    ],
    "deliverables": [
      "Stabilization priorities and a shared decision briefing",
      "Sequenced recovery plan with owners and checkpoints",
      "Options for client-led or approved hands-on implementation"
    ],
    "evidence": "Cross-discipline cloud, networking, DevOps and technical advisory experience in enterprise environments.",
    "mascot": "fox",
    "note": "Not a 24/7 emergency response service. For an active outage or suspected breach, use your incident-response process first."
  }
];
