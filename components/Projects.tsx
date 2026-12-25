
"use client";

import { useState } from "react";

type Project = {
  number: string;
  title: string;
  category: string;
  role: string;
  short: string;
  description: string;
  architecture: string[];
  tools: Record<string, string[]>;
  highlights: string[];
  github?: string;
  linkedin?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Healthcare ERP Platform",
    category: "CLOUD NATIVE • DEVOPS",
    role: "DevOps Engineering",
    short:
      "Microservices-based Healthcare ERP platform using React, Spring Boot, MongoDB Atlas, and AWS EKS.",
    description:
      "Developed and supported a microservices-based Healthcare ERP platform consisting of Product, Order, and User Services. Managed AWS infrastructure with a focus on cost optimization, scalability, high availability, and security. Hosted the frontend using S3, CloudFront, Route 53, and ACM. Automated CI/CD pipelines using Jenkins, Maven, Git, and Docker for builds, testing, image creation, ECR publishing, and EKS deployments. Provisioned infrastructure using Terraform and managed Kubernetes workloads using Deployments, Services, ConfigMaps, Secrets, Ingress, and Helm. Monitored performance using CloudWatch and Datadog and supported troubleshooting in an Agile team.",
    architecture: [
      "React Frontend",
      "Spring Boot Microservices",
      "MongoDB Atlas",
      "AWS EKS",
      "Jenkins CI/CD",
      "Terraform Infrastructure",
    ],
    tools: {
      "Cloud & Infrastructure": [
        "AWS EKS",
        "ECR",
        "S3",
        "CloudFront",
        "Route 53",
        "ACM",
        "VPC",
        "IAM",
        "CloudWatch",
      ],
      "DevOps & Automation": [
        "Terraform",
        "Jenkins",
        "Git",
        "GitHub",
        "Docker",
        "Kubernetes",
        "Helm",
        "Maven",
      ],
      "Development & Monitoring": [
        "Spring Boot",
        "React",
        "MongoDB Atlas",
        "Datadog",
        "Linux",
        "Bash",
      ],
    },
    highlights: [
      "AWS infrastructure management and cost optimization",
      "CI/CD automation using Jenkins, Maven, and Docker",
      "Infrastructure provisioning using Terraform",
      "Kubernetes workload management using EKS",
      "Frontend delivery using S3 and CloudFront",
      "Monitoring using CloudWatch and Datadog",
      "Product, Order, and User microservices",
      "Agile team collaboration and troubleshooting",
    ],
    linkedin:
      "https://www.linkedin.com/in/atharv-dange-03960a3b8/details/projects/edit/forms/1285401923/",
  },

  {
    number: "02",
    title: "EBS Backup Automation",
    category: "AWS • AUTOMATION",
    role: "Cloud & DevOps Engineering",
    short:
      "Automated AWS EBS volume backup operations using serverless services and scheduled workflows.",
    description:
      "Built an AWS EBS Backup Automation solution using Lambda, API Gateway, S3, CloudFront, IAM, and EBS Snapshots. Implemented automated snapshot creation, scheduled backups, and simplified snapshot management to improve backup consistency and disaster recovery.",
    architecture: [
      "Amazon EBS",
      "AWS Lambda",
      "API Gateway",
      "Amazon S3",
      "CloudFront",
      "IAM",
    ],
    tools: {
      "AWS Services": [
        "Lambda",
        "API Gateway",
        "EBS",
        "S3",
        "CloudFront",
        "IAM",
      ],
      Automation: [
        "Serverless Architecture",
        "Scheduled Backups",
        "AWS CLI",
      ],
      "Version Control": ["Git", "GitHub"],
    },
    highlights: [
      "Automated EBS snapshot creation",
      "Implemented scheduled backup workflows",
      "Integrated AWS serverless services",
      "Simplified snapshot management",
      "Designed for backup and disaster recovery",
    ],
    github:
      "https://github.com/atharvdange70-maker/EduBlitz-EBS-Backup-Automation",
  },

  {
    number: "03",
    title: "3-Tier Architecture Deployment",
    category: "AWS • CLOUD INFRASTRUCTURE",
    role: "Cloud Infrastructure Engineering",
    short:
      "Designed and deployed a secure three-tier AWS web application using EC2, RDS, VPC, and S3.",
    description:
      "Designed and deployed a three-tier AWS web application where users can submit enquiry forms. Hosted the frontend on Amazon S3 and CloudFront, deployed the Java backend on EC2, and integrated Amazon RDS MySQL. Configured VPC networking, public and private subnets, security groups, and infrastructure connectivity.",
    architecture: [
      "Frontend: S3 + CloudFront",
      "Application: EC2",
      "Database: RDS MySQL",
      "Networking: VPC",
      "Public & Private Subnets",
      "Security Groups",
    ],
    tools: {
      "AWS Services": [
        "EC2",
        "VPC",
        "RDS",
        "S3",
        "CloudFront",
      ],
      Networking: [
        "Public Subnets",
        "Private Subnets",
        "Security Groups",
      ],
      Infrastructure: [
        "Linux",
        "AWS CLI",
        "Git",
        "GitHub",
      ],
    },
    highlights: [
      "Implemented three-tier cloud architecture",
      "Hosted frontend using S3 and CloudFront",
      "Deployed Java backend on EC2",
      "Integrated Amazon RDS MySQL",
      "Configured secure VPC networking",
      "Separated application and database layers",
    ],
    github:
      "https://github.com/atharvdange70-maker/edublitz-3tier-web-application",
  },

  {
    number: "04",
    title: "Highly Available Web Application",
    category: "AWS • HIGH AVAILABILITY",
    role: "Cloud Infrastructure Engineering",
    short:
      "Built a highly available AWS application using Load Balancer and EC2 Auto Scaling.",
    description:
      "Designed and deployed a highly available AWS web application using an Application Load Balancer and EC2 Auto Scaling across multiple Availability Zones. Configured launch templates, VPC networking, security groups, IAM, and CloudWatch to support automated scaling, traffic distribution, and reliable application availability.",
    architecture: [
      "Application Load Balancer",
      "EC2 Auto Scaling",
      "Multiple Availability Zones",
      "Launch Templates",
      "Amazon VPC",
      "CloudWatch Monitoring",
    ],
    tools: {
      "AWS Services": [
        "EC2",
        "VPC",
        "IAM",
        "CloudWatch",
      ],
      Networking: [
        "Application Load Balancer",
        "Security Groups",
      ],
      Scaling: [
        "Auto Scaling",
        "Launch Templates",
        "Availability Zones",
      ],
    },
    highlights: [
      "Configured Application Load Balancer",
      "Implemented EC2 Auto Scaling",
      "Distributed instances across Availability Zones",
      "Configured launch templates",
      "Monitored infrastructure using CloudWatch",
      "Designed for high availability and scalability",
    ],
    github:
      "https://github.com/atharvdange70-maker/Highly-Available-Web-Application-using-Auto-Scaling",
  },
];

const cardThemes = [
  {
    accent: "bg-blue-600",
    text: "text-blue-400",
    number: "text-blue-400",
    border: "hover:border-blue-500",
    glow: "bg-blue-500",
  },
  {
    accent: "bg-violet-600",
    text: "text-violet-400",
    number: "text-violet-400",
    border: "hover:border-violet-500",
    glow: "bg-violet-500",
  },
  {
    accent: "bg-cyan-600",
    text: "text-cyan-400",
    number: "text-cyan-400",
    border: "hover:border-cyan-500",
    glow: "bg-cyan-500",
  },
  {
    accent: "bg-emerald-600",
    text: "text-emerald-400",
    number: "text-emerald-400",
    border: "hover:border-emerald-500",
    glow: "bg-emerald-500",
  },
];

export default function Projects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Safe project navigation
  const goToProject = (index: number) => {
    const safeIndex =
      ((index % projects.length) + projects.length) % projects.length;

    setSelectedIndex(safeIndex);
  };

  const selected: Project | null =
    selectedIndex === null ? null : projects[selectedIndex] ?? null;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-transparent px-5 py-20 text-white sm:px-8 lg:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-blue-400">
            ENGINEERING PORTFOLIO / 2026
          </p>

          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Featured <span className="text-blue-500">Projects.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Building scalable infrastructure. Automating deployments.
            Engineering reliable cloud solutions.
          </p>
        </div>

        {selected === null ? (
          <>
            {/* Compact Project Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {projects.map((project, index) => {
                const theme = cardThemes[index];

                return (
                  <article
                    key={project.number}
                    className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-lg transition-all duration-300 hover:-translate-y-2 ${theme.border}`}
                  >
                    <div
                      className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full ${theme.glow} opacity-[0.08] blur-3xl transition group-hover:opacity-20`}
                    />

                    <div className="relative flex flex-1 flex-col">
                      <div className="flex items-center justify-between">
                        <span className={`text-4xl font-black ${theme.number}`}>
                          {project.number}
                        </span>

                        {index === 0 && (
                          <span className="rounded-full bg-blue-600 px-3 py-1 text-[9px] font-bold tracking-widest text-white">
                            FEATURED
                          </span>
                        )}
                      </div>

                      <p className={`mt-6 text-[10px] font-bold tracking-widest ${theme.text}`}>
                        {project.category}
                      </p>

                      <h3 className="mt-3 min-h-14.5 text-xl font-bold leading-snug text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 min-h-21.25 text-sm leading-6 text-gray-400">
                        {project.short}
                      </p>

                      <div className="mt-auto border-t border-white/10 pt-4">
                        <p className="mb-4 text-[11px] font-medium text-gray-500">
                          {project.role}
                        </p>

                        <button
                          type="button"
                          onClick={() => goToProject(index)}
                          className={`flex w-full items-center justify-center gap-2 rounded-xl ${theme.accent} px-4 py-3 text-xs font-bold text-white shadow-md transition hover:brightness-110 hover:scale-[1.03]`}
                        >
                          Explore Details <span className="text-base">→</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-8 text-center text-xs tracking-wide text-gray-500">
              SELECT A PROJECT TO EXPLORE ITS ENGINEERING DETAILS
            </p>
          </>
        ) : (
          /* Project Details */
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111827] shadow-2xl">

            <div className="border-b border-white/10 bg-[#172033] p-6 sm:p-9">
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="mb-8 text-sm font-semibold text-gray-400 transition hover:text-blue-400"
              >
                ← Back to all projects
              </button>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold text-blue-400">
                  {selected.category}
                </span>

                <span className="text-5xl font-black text-white/10">
                  {selected.number}
                </span>
              </div>

              <p className="mt-5 text-sm font-semibold text-blue-400">
                {selected.role}
              </p>

              <h3 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                {selected.title}
              </h3>

              <p className="mt-5 max-w-4xl text-sm leading-8 text-gray-300 sm:text-base">
                {selected.description}
              </p>
            </div>

            <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-2">

              {/* Architecture */}
              <div>
                <h4 className="mb-6 text-xl font-bold">
                  <span className="mr-3 text-blue-400">01 /</span>
                  Architecture Overview
                </h4>

                <div className="space-y-3">
                  {selected.architecture.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-3 rounded-xl border border-white/5 bg-[#1A2638] p-4"
                    >
                      <span className="font-bold text-blue-400">→</span>
                      <p className="text-sm leading-6 text-gray-300">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack */}
              <div>
                <h4 className="mb-6 text-xl font-bold">
                  <span className="mr-3 text-violet-400">02 /</span>
                  Technology Stack
                </h4>

                <div className="space-y-6">
                  {Object.entries(selected.tools).map(([category, items]) => (
                    <div key={category}>
                      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-400">
                        {category}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {items.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-white/10 bg-[#1A2638] px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Engineering Contributions */}
            <div className="border-t border-white/10 bg-[#0D1524] p-6 sm:p-9">
              <h4 className="mb-6 text-xl font-bold">
                <span className="mr-3 text-emerald-400">03 /</span>
                Key Engineering Contributions
              </h4>

              <div className="grid gap-3 sm:grid-cols-2">
                {selected.highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-[#172033] p-4"
                  >
                    <span className="font-bold text-emerald-400">✓</span>
                    <p className="text-sm leading-6 text-gray-300">{item}</p>
                  </div>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-8 flex flex-wrap gap-3">
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    GitHub Repository ↗
                  </a>
                )}

                {selected.linkedin && (
                  <a
                    href={selected.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:border-blue-500 hover:text-blue-400"
                  >
                    View on LinkedIn ↗
                  </a>
                )}
              </div>
            </div>

            {/* Previous / Next Navigation */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#111827] p-5 sm:px-9">
              <button
                type="button"
                onClick={() => goToProject((selectedIndex ?? 0) - 1)}
                className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
              >
                ← Previous
              </button>

              <span className="text-xs font-bold tracking-widest text-gray-500">
                {selected.number} / 04
              </span>

              <button
                type="button"
                onClick={() => goToProject((selectedIndex ?? 0) + 1)}
                className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        <p className="mt-12 text-center text-xs tracking-wider text-gray-500">
          CLOUD ENGINEERING • DEVOPS • AUTOMATION • AWS
        </p>
      </div>
    </section>
  );
}
