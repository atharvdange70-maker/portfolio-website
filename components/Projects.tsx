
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
      "Microservices-based Healthcare ERP platform built with React, Spring Boot, MongoDB Atlas, and AWS EKS.",
    description:
      "Designed and supported a microservices-based Healthcare ERP platform with Product, Order, and User services. Worked on AWS infrastructure, CI/CD automation, containerization, Kubernetes deployments, monitoring, and cloud operations, with a focus on scalability, security, reliability, and cost optimization.",
    architecture: [
      "React frontend hosted on Amazon S3 and delivered through CloudFront.",
      "Route 53 and ACM configured for domain routing and HTTPS.",
      "Spring Boot microservices containerized using Docker.",
      "Docker images stored in Amazon ECR and deployed to AWS EKS.",
      "Terraform used to provision AWS infrastructure.",
      "CloudWatch and Datadog used for monitoring and troubleshooting.",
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
        "Git",
        "GitHub",
      ],
    },
    highlights: [
      "Implemented Jenkins CI/CD pipelines for Maven builds, testing, Docker image creation, and Kubernetes deployments.",
      "Provisioned AWS networking and EKS infrastructure using reusable Terraform configurations.",
      "Managed Kubernetes Deployments, Services, ConfigMaps, Secrets, Ingress, and Helm releases.",
      "Configured S3, CloudFront, Route 53, and ACM for frontend hosting and secure delivery.",
      "Used CloudWatch and Datadog for monitoring, troubleshooting, and operational visibility.",
      "Focused on AWS cost optimization, scalability, high availability, and infrastructure reliability.",
    ],
    github: "",
    linkedin:
      "https://www.linkedin.com/in/atharv-dange-03960a3b8/details/projects/edit/forms/1285401923/",
  },
  {
    number: "02",
    title: "EBS Backup Automation",
    category: "AWS • AUTOMATION",
    role: "Cloud & DevOps Engineering",
    short:
      "Automated AWS EBS volume backup operations to improve backup management and infrastructure reliability.",
    description:
      "Built an AWS EBS Backup Automation project to simplify volume backup operations using AWS services and automation. The project focuses on managing EBS snapshots, reducing manual effort, and improving backup consistency.",
    architecture: [
      "AWS EC2 instances use attached EBS volumes.",
      "EBS snapshots provide point-in-time volume backups.",
      "Automation manages backup operations.",
      "AWS resources are managed through IAM permissions.",
      "Backup operations can be monitored through AWS services.",
    ],
    tools: {
      "Cloud": ["AWS EC2", "Amazon EBS", "EBS Snapshots", "IAM"],
      "Automation": ["AWS CLI", "Shell Scripting", "Linux"],
      "Version Control": ["Git", "GitHub"],
    },
    highlights: [
      "Automated EBS volume backup and snapshot operations.",
      "Reduced repetitive manual backup tasks through automation.",
      "Worked with AWS CLI to manage cloud resources.",
      "Applied IAM permissions for controlled AWS resource access.",
      "Organized automation scripts and project files using Git and GitHub.",
    ],
    github:
      "https://github.com/atharvdange70-maker/EduBlitz-EBS-Backup-Automation",
  },
  {
    number: "03",
    title: "3-Tier Architecture Deployment",
    category: "AWS • CLOUD INFRASTRUCTURE",
    role: "Cloud & DevOps Engineering",
    short:
      "Deployed a scalable three-tier web application using AWS networking, EC2, RDS, and cloud services.",
    description:
      "Implemented a three-tier AWS architecture separating the web, application, and database layers. Configured public and private subnets, security groups, EC2 instances, and Amazon RDS to improve application isolation, security, and maintainability.",
    architecture: [
      "Web tier deployed in public subnets.",
      "Application tier deployed in private subnets.",
      "Database tier hosted using Amazon RDS.",
      "VPC and subnet configuration provide network isolation.",
      "Security Groups control communication between tiers.",
      "S3 and CloudFront support static content delivery.",
    ],
    tools: {
      "AWS Services": [
        "EC2",
        "VPC",
        "Subnets",
        "Security Groups",
        "RDS",
        "S3",
        "CloudFront",
      ],
      "Infrastructure": ["Linux", "AWS CLI"],
      "Version Control": ["Git", "GitHub"],
    },
    highlights: [
      "Designed a three-tier cloud architecture on AWS.",
      "Configured public and private subnets for application isolation.",
      "Deployed EC2 instances for application hosting.",
      "Configured Amazon RDS for database management.",
      "Implemented Security Groups to control network traffic.",
      "Used AWS services to improve application security and scalability.",
    ],
    github:
      "https://github.com/atharvdange70-maker/edublitz-3tier-web-application",
  },
  {
    number: "04",
    title: "Highly Available Web Application",
    category: "AWS • HIGH AVAILABILITY",
    role: "Cloud & DevOps Engineering",
    short:
      "Built a highly available AWS web application using Load Balancing and Auto Scaling.",
    description:
      "Designed and deployed a highly available web application on AWS using EC2 instances, an Application Load Balancer, and Auto Scaling. The architecture supports traffic distribution and automatic scaling based on application demand.",
    architecture: [
      "Application Load Balancer distributes incoming traffic.",
      "EC2 instances run across multiple Availability Zones.",
      "Auto Scaling Group manages instance capacity.",
      "Target Groups route requests to healthy instances.",
      "Security Groups control application access.",
      "CloudWatch supports infrastructure monitoring.",
    ],
    tools: {
      "AWS Services": [
        "EC2",
        "Application Load Balancer",
        "Auto Scaling",
        "VPC",
        "CloudWatch",
        "Security Groups",
      ],
      "Infrastructure": ["Linux", "AWS CLI"],
      "Version Control": ["Git", "GitHub"],
    },
    highlights: [
      "Configured an Application Load Balancer to distribute traffic.",
      "Implemented Auto Scaling to manage changing application demand.",
      "Deployed EC2 instances across multiple Availability Zones.",
      "Configured target groups and health checks.",
      "Used CloudWatch to monitor AWS resources.",
      "Focused on availability, scalability, and reliability.",
    ],
    github:
      "https://github.com/atharvdange70-maker/Highly-Available-Web-Application-using-Auto-Scaling",
  },
];

const cardThemes = [
  {
    bg: "bg-blue-50",
    accent: "bg-blue-600",
    text: "text-blue-700",
    border: "border-blue-200",
    number: "text-blue-200",
    glow: "group-hover:bg-blue-100",
  },
  {
    bg: "bg-violet-50",
    accent: "bg-violet-600",
    text: "text-violet-700",
    border: "border-violet-200",
    number: "text-violet-200",
    glow: "group-hover:bg-violet-100",
  },
  {
    bg: "bg-cyan-50",
    accent: "bg-cyan-600",
    text: "text-cyan-700",
    border: "border-cyan-200",
    number: "text-cyan-200",
    glow: "group-hover:bg-cyan-100",
  },
  {
    bg: "bg-emerald-50",
    accent: "bg-emerald-600",
    text: "text-emerald-700",
    border: "border-emerald-200",
    number: "text-emerald-200",
    glow: "group-hover:bg-emerald-100",
  },
];

export default function Projects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selected =
    selectedIndex !== null ? projects[selectedIndex] : null;

  const goToProject = (index: number) => {
    setSelectedIndex((index + projects.length) % projects.length);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#f7f8fc] px-5 py-24 text-slate-900 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-violet-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.2em] text-slate-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            MY WORK
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Featured{" "}
            <span className="text-blue-600">Projects.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Practical cloud and DevOps projects focused on AWS
            infrastructure, automation, containerization, and scalable
            deployments.
          </p>
        </div>

        {selected === null ? (
          <>
            {/* Project cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {projects.map((project, index) => {
                const theme = cardThemes[index];

                return (
                  <article
                    key={project.number}
                    className={`group relative overflow-hidden rounded-3xl border ${theme.border} ${theme.bg} p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8`}
                  >
                    <div
                      className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/70 blur-2xl transition-all ${theme.glow}`}
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`text-5xl font-black tracking-tighter ${theme.number}`}
                        >
                          {project.number}
                        </span>

                        {index === 0 && (
                          <span className="rounded-full bg-blue-600 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white shadow-sm">
                            FEATURED
                          </span>
                        )}
                      </div>

                      <p
                        className={`mt-7 text-[11px] font-extrabold tracking-[0.18em] ${theme.text}`}
                      >
                        {project.category}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-slate-700 sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 min-h-18 text-sm leading-7 text-slate-600">
                        {project.short}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/70 pt-5">
                        <span className="text-xs font-semibold text-slate-500">
                          {project.role}
                        </span>

                        <button
                          onClick={() => goToProject(index)}
                          className={`inline-flex items-center gap-2 rounded-full ${theme.accent} px-5 py-3 text-xs font-bold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg`}
                        >
                          Explore Details
                          <span className="text-base">→</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-10 text-center text-sm text-slate-500">
              Select a project to explore its architecture, tools, and
              engineering contributions.
            </p>
          </>
        ) : (
          /* Project details */
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <div className="border-b border-slate-200 bg-slate-50 p-6 sm:p-9">
              <button
                onClick={() => setSelectedIndex(null)}
                className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-600"
              >
                <span>←</span>
                Back to all projects
              </button>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
                  {selected.category}
                </span>

                <span className="text-5xl font-black tracking-tighter text-slate-200">
                  {selected.number}
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {selected.title}
              </h3>

              <p className="mt-3 text-sm font-semibold text-blue-700">
                {selected.role}
              </p>

              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
                {selected.description}
              </p>
            </div>

            <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-2">
              {/* Architecture */}
              <div>
                <h4 className="mb-5 flex items-center gap-3 text-xl font-bold text-slate-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    01
                  </span>
                  Architecture Overview
                </h4>

                <div className="space-y-3">
                  {selected.architecture.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <span className="mt-0.5 font-bold text-blue-600">
                        →
                      </span>
                      <p className="text-sm leading-6 text-slate-600">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology stack */}
              <div>
                <h4 className="mb-5 flex items-center gap-3 text-xl font-bold text-slate-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    02
                  </span>
                  Technology Stack
                </h4>

                <div className="space-y-5">
                  {Object.entries(selected.tools).map(([category, items]) => (
                    <div key={category}>
                      <p className="mb-3 text-sm font-bold text-slate-700">
                        {category}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {items.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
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

            {/* Engineering contributions */}
            <div className="border-t border-slate-200 bg-[#fbfcff] p-6 sm:p-9">
              <h4 className="mb-6 flex items-center gap-3 text-xl font-bold text-slate-900">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  03
                </span>
                Key Engineering Contributions
              </h4>

              <div className="grid gap-3 sm:grid-cols-2">
                {selected.highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <span className="font-bold text-emerald-600">✓</span>
                    <p className="text-sm leading-6 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              {/* Project links */}
              <div className="mt-8 flex flex-wrap gap-3">
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
                  >
                    GitHub Repository
                    <span>↗</span>
                  </a>
                )}

                {selected.linkedin && (
                  <a
                    href={selected.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
                  >
                    LinkedIn
                    <span>↗</span>
                  </a>
                )}
              </div>
            </div>

            {/* Previous / Next */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-white p-5 sm:px-9">
              <button
                onClick={() => goToProject(selectedIndex! - 1)}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
              >
                ← Previous
              </button>

              <span className="text-xs font-bold tracking-widest text-slate-400">
                {selected.number} / 04
              </span>

              <button
                onClick={() => goToProject(selectedIndex! + 1)}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
