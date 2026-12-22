export const company = {
  name: 'IT Band',
  descriptor: 'Cloud Architecture, Networking & DevOps',
  location: 'Stockholm, Sweden',
  email: 'info@it-band.net',
};

export const proofPoints = [
  '20+ years of professional IT experience',
  '10+ years DevOps, cloud and automation',
  'Azure, AWS and Oracle Cloud',
  'Kubernetes, Terraform and CI/CD',
  'Banking, public sector and enterprise delivery',
];

export const overviewCards = [
  {
    href: '/services/',
    label: 'Design & build',
    title: 'Cloud, Networking & DevOps',
    description: 'Architecture and hands-on delivery across Azure, AWS, OCI and on-prem. Explore the cloud, network and platform expertise.',
    action: 'Explore services',
  },
  {
    href: '/advisory/',
    label: 'Independent investigation',
    title: 'Technical Advisory',
    description: 'Get an independent technical opinion on complex application, database and infrastructure questions.',
    action: 'Explore tailored engagements',
  },
  {
    href: '/work/',
    label: 'Experience & capabilities',
    title: 'Work & Technical Range',
    description: 'Enterprise cloud, regulated environments, networks and application delivery. See the experience map and technologies behind the work.',
    action: 'View experience',
  },
  {
    href: '/approach/',
    label: 'Engagement models',
    title: 'Ways to Work Together',
    description: 'Choose how much ownership and ongoing capacity you need, from assessment to implementation.',
    action: 'Choose an approach',
  },
];

export const cloudPlatforms = [
  {
    name: 'Microsoft Azure',
    abbreviation: 'Azure',
    summary:
      'Cloud foundations and enterprise integration for workloads that need to connect with existing Microsoft and on-prem environments.',
    focus: ['Landing zones and governance', 'Networking, identity and private access', 'AKS, Azure PaaS and infrastructure automation'],
  },
  {
    name: 'Amazon Web Services',
    abbreviation: 'AWS',
    summary:
      'Architecture and delivery for AWS environments, from secure foundations and network design to automated infrastructure and Kubernetes platforms.',
    focus: ['Account structure and IAM', 'VPC design and hybrid connectivity', 'EKS, Terraform and delivery pipelines'],
  },
  {
    name: 'Oracle Cloud Infrastructure',
    abbreviation: 'OCI',
    summary:
      'Cloud architecture for enterprise and regulated workloads, with clear governance, network boundaries and integration with existing systems.',
    focus: ['Compartments, IAM and landing zones', 'VCN design and on-prem connectivity', 'OKE, Terraform and OCI DevOps'],
  },
];

export const services = [
  {
    eyebrow: 'Architecture first',
    title: 'Cloud & Solution Architecture',
    summary:
      'Design cloud foundations and target architectures across Azure, AWS, OCI and on-prem, with explicit technical and operational trade-offs.',
    deliverables: ['Target architecture and decision records', 'Landing-zone and governance design', 'Workload and environment design', 'Migration implementation plan'],
  },
  {
    eyebrow: 'Hybrid reality',
    title: 'Hybrid Cloud & Network Architecture',
    summary:
      'Design how cloud and data-center environments communicate: address space, routing, private connectivity, VPNs, DNS, segmentation, firewalls and identity. Integrate the infrastructure you already have instead of treating it as an afterthought.',
    deliverables: ['Network topology and connectivity design', 'Routing, VPN and segmentation plan', 'DNS, firewall and identity integration', 'Resilient on-prem to cloud transition'],
  },
  {
    eyebrow: 'Delivery systems',
    title: 'DevOps, CI/CD & GitOps',
    summary:
      'Repeatable delivery pipelines for infrastructure and applications using GitHub Actions, GitLab CI, Azure DevOps, Jenkins and OCI DevOps.',
    deliverables: ['Pipeline architecture', 'Promotion and rollback flows', 'Policy gates', 'Release automation'],
  },
  {
    eyebrow: 'Platform layer',
    title: 'Kubernetes & Platform Engineering',
    summary:
      'Design and implementation support for managed and self-managed Kubernetes, with Helm, ingress, secrets, multi-tenancy and team enablement.',
    deliverables: ['Cluster architecture', 'Helm delivery model', 'Ingress and secrets setup', 'Golden paths for teams'],
  },
  {
    eyebrow: 'Automation',
    title: 'Infrastructure as Code',
    summary:
      'Terraform, Terragrunt, Terramate, Bicep and Ansible practices that make infrastructure auditable, reusable and safer to change.',
    deliverables: ['Terraform modules', 'State strategy', 'Import and drift controls', 'IaC review workflows'],
  },
  {
    eyebrow: 'Operations',
    title: 'Observability, Reliability & Security',
    summary:
      'Monitoring, logging, alerting, secrets, certificates and SLO practices for systems that must be operated under real production pressure.',
    deliverables: ['Dashboards and alerts', 'Runbooks', 'Vault and Key Vault patterns', 'Logging for audit evidence'],
  },
];

export const projectCategories = [
  {
    title: 'Enterprise Cloud & Migration',
    items: [
      'Cloud foundations and migration work for retail, logistics, manufacturing and financial environments',
      'Landing zones, reusable infrastructure modules and integration with existing data centers',
      'Architecture reviews, network dependencies and staged migration planning',
    ],
    technologies: ['Azure', 'OCI', 'Terraform', 'Bicep', 'Hybrid networking'],
  },
  {
    title: 'Public Sector & Regulated Platforms',
    items: [
      'Engineering experience in taxation, government administration and public-safety environments',
      'Cloud infrastructure, Kubernetes application platforms and repeatable VM provisioning',
      'Identity boundaries, secrets management and controlled deployment workflows',
    ],
    technologies: ['OCI', 'OKE', 'Terraform', 'Argo CD', 'WebLogic', 'OCI Vault'],
  },
  {
    title: 'Business Applications & Release Automation',
    items: [
      'Architecture and delivery workflows for business applications and enterprise integrations',
      'CI/CD pipelines, release orchestration, environment promotion and customization workflows',
      'Self-hosted build agents and infrastructure execution patterns for repeatable delivery',
    ],
    technologies: ['Azure DevOps', 'Power Platform', '.NET', 'Terraform', 'VM Scale Sets'],
  },
  {
    title: 'Cloud-Native Products & Platforms',
    items: [
      'Infrastructure and deployment work for SaaS, gaming and data-driven application platforms',
      'Kubernetes foundations, application delivery pipelines and environment configuration',
      'Secrets, monitoring and operational practices for teams running containerized workloads',
    ],
    technologies: ['AWS', 'Azure', 'Kubernetes', 'Docker', 'Helm', 'HashiCorp Vault'],
  },
  {
    title: 'Network & Security Infrastructure',
    items: [
      'Cloud networking and platform integration for network-access and security applications',
      'Private connectivity, VPNs, DNS, routing, firewalls and application load balancing',
      'Infrastructure automation across cloud resources and existing network components',
    ],
    technologies: ['F5 BIG-IP', 'Azure', 'AKS', 'Terraform', 'Ansible', 'VPN'],
  },
  {
    title: 'IoT & Connected Systems',
    items: [
      'Device simulation, telemetry flows and supporting application infrastructure',
      'Cloud-backed data ingestion, APIs and visualization components',
      'Development and test environments for validating connected-system behavior',
    ],
    technologies: ['Python', 'Docker', 'Telemetry', 'REST APIs', 'Azure Storage'],
  },
  {
    title: 'Cloud Assessment & Cost Visibility',
    items: [
      'Structured reviews of infrastructure, delivery workflows, reliability and security posture',
      'Automated cloud-cost analysis, reporting and distribution across subscriptions',
      'Prioritized improvement roadmaps and infrastructure-as-code monitoring configuration',
    ],
    technologies: ['Azure Cost Management', 'Azure Functions', 'Power Automate', 'Pulumi', 'Python'],
  },
  {
    title: 'Systems & On-Prem Foundations',
    items: [
      'Mixed Linux and Windows environments, virtualization and infrastructure operations',
      'Identity integration, backups, patching and operational monitoring',
      'Connecting legacy services to cloud-native delivery and platform practices',
    ],
    technologies: ['VMware ESXi', 'vCenter', 'Linux', 'Windows Server', 'DNS', 'Monitoring'],
  },
];

export const advisoryFocus = [
  { title: 'Application & database behavior', description: 'Determine whether performance or incorrect behavior originates in code, queries, data flows or runtime configuration.' },
  { title: 'Integration dependencies', description: 'Trace failures across application interfaces and infrastructure boundaries when individual components appear healthy.' },
  { title: 'Independent architecture opinion', description: 'Evaluate competing technical options, inherited design decisions and trade-offs before a major investment.' },
  { title: 'Engineering effectiveness', description: 'Examine ownership boundaries and decision-making across disciplines when the cause of repeated technical difficulties is uncertain.' },
];

export const recoveryLevels = [
  {
    title: 'Diagnose',
    scope: 'Independent assessment',
    outcome: 'Understand the current state, bottlenecks and highest-value improvements.',
    deliverables: ['Evidence-backed findings and known limitations', 'Risk and business-impact priorities', 'Practical recommendations and a decision briefing'],
    engagement: 'Initial assessment target: 1–2 weeks',
  },
  {
    title: 'Shape the solution',
    scope: 'Diagnosis + implementation options',
    outcome: 'Choose a realistic route forward before committing to changes.',
    deliverables: ['Everything in Diagnose', 'Solution options with trade-offs and effort estimates', 'Sequenced roadmap, owners, validation and rollback approach'],
    engagement: 'Assessment + an agreed planning phase',
  },
  {
    title: 'Implement together',
    scope: 'Diagnosis + plan + hands-on support',
    outcome: 'Give your team the expertise to execute the agreed plan.',
    deliverables: ['Everything in Shape the solution', 'Pairing, implementation help and technical reviews', 'Validation, knowledge transfer and operational guidance'],
    engagement: 'Agreed hours or delivery milestones',
  },
  {
    title: 'Lead the delivery',
    scope: 'End-to-end delivery within an agreed scope',
    outcome: 'One technical lead from discovery through implementation and handover.',
    deliverables: ['Everything in Implement together', 'Coordination of the agreed specialist team and delivery', 'Approved changes, acceptance checks, runbooks and handover'],
    engagement: 'Scoped milestones with acceptance criteria',
  },
];

export const recoverySteps = [
  { title: 'Scope & access', description: 'Agree the goal, business impact, specialist roles, access boundaries, baseline and expected outputs.' },
  { title: 'Investigate', description: 'Review the relevant code, release history, data flows, platform, network and security controls.' },
  { title: 'Decide', description: 'Walk through the evidence, uncertainties and improvement options. Agree what happens next.' },
  { title: 'Implement & verify', description: 'If commissioned, deliver approved changes, compare results against the agreed baseline and hand over what your team needs.' },
];

export const engagementModels = [
  {
    title: 'Fractional Cloud & Platform Architect',
    duration: 'Ongoing',
    description:
      'Senior architecture guidance, reviews, delivery acceleration, team mentoring and production-readiness support.',
  },
  {
    title: 'Hourly & Part-Time DevOps',
    duration: 'Hourly / reserved capacity',
    description:
      'Senior hands-on help with cloud, pipelines, Terraform, Kubernetes and day-to-day delivery. Agree an hourly budget or recurring part-time capacity, priorities and reporting before work starts.',
  },
];

export const technologies = [
  'Azure',
  'OCI',
  'AWS',
  'Kubernetes',
  'AKS',
  'OKE',
  'EKS',
  'Terraform',
  'Terragrunt',
  'Terramate',
  'Bicep',
  'Ansible',
  'GitHub Actions',
  'GitLab CI',
  'Azure DevOps',
  'Jenkins',
  'OCI DevOps',
  'Docker',
  'Helm',
  'VMware ESXi',
  'vCenter',
  'Linux',
  'Windows Server',
  'VPN',
  'DNS',
  'Prometheus',
  'Grafana',
  'ELK',
  'Dynatrace',
  'Datadog',
  'Key Vault',
  'OCI Vault',
];
