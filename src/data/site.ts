export const SITE = {
  name: "Jinto Josan",
  role: "Solution Architect & Systems Engineer",
  location: "Bengaluru / Kerala, India · Available for Remote Contracts",
  linkedin: "https://www.linkedin.com/in/jinto-josan",
  githubPersonal: "https://github.com/jinto-josan",
  githubOrg: "https://github.com/jmjlabs",
  tagline:
    "I help engineering teams untangle legacy architectures, ship high-throughput cloud backends, and build grounded AI & data workflows.",
  subcopy:
    "6+ years architecting production systems across payments, B2B identity, banking FX, and connected hardware. Every architecture decision starts with the operational constraint—not the hype cycle.",
};

export const OUTCOMES = [
  { metric: "2w → 3d", label: "B2B partner onboarding cycle via cloud-native IAM redesign" },
  { metric: "-70%", label: "Cloud infrastructure setup effort through declarative IaC automation" },
  { metric: "200K+/day", label: "Financial transactions migrated across databases with zero downtime" },
  { metric: "-20%", label: "End-to-end payment transaction failures across settlement workflows" },
];

export const PRACTICES = [
  {
    code: "01",
    title: "Cloud Modernization & Distributed Backends",
    summary:
      "Decomposing brittle monoliths into resilient, event-driven services. API boundaries, high-volume settlement/FX pipelines, B2B IAM, and declarative IaC across Azure and AWS.",
    stack: ["Java", "Spring Boot", ".NET", "Go", "Kafka / Event Hubs", "Azure & AWS", "Bicep / Docker"],
  },
  {
    code: "02",
    title: "Agentic AI & Production RAG Workflows",
    summary:
      "Moving LLM prototypes into deterministic production tools: MCP servers, domain-grounded RAG pipelines, evaluation harnesses, and automated agentic testing.",
    stack: ["Claude", "MCP Protocol", "Python", "RAG Architecture", "Workflow Evaluation"],
  },
  {
    code: "03",
    title: "Lakehouse & Data Engineering",
    summary:
      "Fault-tolerant ingestion pipelines, Spark transformations, and governed lakehouse analytics built for operational reliability rather than brittle notebook scripts.",
    stack: ["Databricks", "Apache Spark", "PySpark", "Lakehouse", "SQL / Cosmos DB"],
  },
  {
    code: "04",
    title: "Systems Engineering & Full-Stack Delivery",
    summary:
      "Low-overhead CLIs, custom parsers, network servers, and clean browser interfaces—choosing the least verbose, right-sized runtime for each problem.",
    stack: ["Rust", "Java", "Go", "TypeScript", "Angular / React"],
  },
];

export const CREDENTIALS: Array<{ title: string; issuer: string; url?: string }> = [
  {
    title: "Claude Certified Architect — Professional",
    issuer: "Anthropic",
    url: "https://www.credly.com/badges/c436fd41-1b7f-449e-ac1e-f7af9a643670/linked_in?t=tpi0e4",
  },
  {
    title: "Claude Certified Developer — Foundations",
    issuer: "Anthropic",
    url: "https://www.credly.com/badges/288df559-e9c3-4f34-9493-7af923d7fa53/",
  },
  {
    title: "Databricks Certified Data Engineer Associate",
    issuer: "Databricks",
    url: "https://credentials.databricks.com/b6310da1-ba1a-4039-af20-bbcad41a4cff",
  },
  {
    title: "Microsoft Certified: Azure Administrator Associate",
    issuer: "Microsoft",
    url: "https://drive.google.com/file/d/14ocxBafDoSQv6HJWtByXKF6J2XzjM1Vv/view",
  }
];

export const ROBOTICS_BENCH = {
  heading: "After-Hours Workbench: Robotics & Connected Hardware",
  background: "B.Tech in Mechatronics, Robotics & Automation Engineering",
  blurb:
    "Before enterprise cloud systems, I started out wiring microcontrollers, edge vision pipelines, and telemetry dashboards. Outside client contracts, I use @jmjlabs (robo-*) to document hobby builds across embedded Rust/C++, SBC kinematics, sensor fusion, and local hardware control.",
  focusAreas: ["Embedded Rust / C++", "Raspberry Pi & ESP32", "Edge Vision & Telemetry", "Actuators & Kinematics"],
};
