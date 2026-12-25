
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
      cloud: [
        "AWS EKS", "ECR", "S3", "CloudFront",
        "Route 53", "ACM", "VPC", "IAM", "CloudWatch",
      ],
      devops: [
        "Terraform", "Jenkins", "Git", "GitHub",
        "Docker", "Kubernetes", "Helm",
      ],
      development: [
        "Spring Boot", "React", "MongoDB Atlas", "Maven",
      ],
      monitoring: ["Datadog", "Linux", "Bash"],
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
    github: "",
    linkedin:
      "https://www.linkedin.com/in/atharv-dange-03960a3b8/details/projects/edit/forms/1285401923/",
  },

  {
    number: "02",
    title: "EBS Backup Automation",
    category: "SERVERLESS • AWS AUTOMATION",
    role: "Cloud Engineering",
    short:
      "Automated EBS snapshot creation using AWS serverless services.",
    description:
      "Built a serverless AWS backup automation solution using Lambda, API Gateway, S3, CloudFront, IAM, and EBS Snapshots. Implemented automated snapshot creation, scheduled backups, and simplified snapshot management for backup and disaster recovery.",
    architecture: [
      "Amazon EBS",
      "AWS Lambda",
      "API Gateway",
      "Amazon S3",
      "CloudFront",
      "IAM",
    ],
    tools: {
      cloud: [
        "AWS Lambda", "API Gateway", "EBS",
        "S3", "CloudFront", "IAM",
      ],
      automation: [
        "Serverless Architecture",
        "Scheduled Backups",
      ],
    },
    highlights: [
      "Automated EBS snapshot creation",
      "Scheduled backup workflows",
      "Serverless AWS architecture",
      "Simplified snapshot management",
      "Backup and disaster recovery",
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
      "Designed and deployed a scalable AWS 3-tier architecture.",
    description:
      "Designed and deployed a three-tier AWS web application where users can submit enquiry forms. Hosted the frontend on Amazon S3 and CloudFront, deployed the Java backend on EC2, and integrated Amazon RDS MySQL. Configured VPC networking, public and private subnets, security groups, and infrastructure connectivity.",
    architecture: [
      "Frontend: S3 + CloudFront",
      "Application: EC2",
      "Database: RDS MySQL",
      "Networking: VPC",
      "Security Groups",
    ],
    tools: {
      cloud: ["EC2", "VPC", "RDS", "S3", "CloudFront"],
      networking: [
        "Public Subnets",
        "Private Subnets",
        "Security Groups",
      ],
    },
    highlights: [
      "Three-tier cloud architecture",
      "Frontend hosting using S3 and CloudFront",
      "Java backend deployment on EC2",
      "Amazon RDS MySQL integration",
      "Secure VPC networking",
      "Separate application and database layers",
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
      "Highly available AWS application using ALB and EC2 Auto Scaling.",
    description:
      "Designed and deployed a highly available AWS web application using an Application Load Balancer and EC2 Auto Scaling across multiple Availability Zones. Configured launch templates, VPC networking, security groups, IAM, and CloudWatch to support automated scaling, traffic distribution, and reliable application availability.",
    architecture: [
      "Application Load Balancer",
      "EC2 Auto Scaling",
      "Multiple Availability Zones",
      "Launch Templates",
      "Amazon VPC",
      "CloudWatch",
    ],
    tools: {
      cloud: ["EC2", "VPC", "IAM", "CloudWatch"],
      networking: [
        "Application Load Balancer",
        "Security Groups",
      ],
      scaling: ["Auto Scaling", "Launch Templates"],
    },
    highlights: [
      "Application Load Balancer configuration",
      "EC2 Auto Scaling implementation",
      "Multi-AZ infrastructure",
      "Launch template configuration",
      "CloudWatch monitoring",
      "High availability and scalability",
    ],
    github:
      "https://github.com/atharvdange70-maker/Highly-Available-Web-Application-using-Auto-Scaling",
  },
];

export default function Projects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selected =
    selectedIndex !== null ? projects[selectedIndex] : null;

  const goToProject = (index: number) => {
    setSelectedIndex((index + projects.length) % projects.length);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-24 text-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-semibold tracking-widest mb-4">
            ENGINEERING PORTFOLIO / 2026
          </p>

          <div className="flex flex-col md:flex-row justify-between gap-5">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-4">
                Selected Projects
                <span className="text-blue-500">.</span>
              </h2>

              <p className="text-gray-400">
                Cloud Infrastructure • DevOps • Automation
              </p>
            </div>

            <div className="border border-slate-700 rounded-xl px-6 py-4 w-fit">
              <p className="text-3xl font-bold text-blue-400">04</p>
              <p className="text-gray-400 text-xs">
                Featured Projects
              </p>
            </div>
          </div>
        </div>

        {/* Project Cards */}
        {selected === null ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-500 text-xs tracking-widest">
                PROJECT DIRECTORY
              </p>
              <p className="text-gray-500 text-xs">
                SELECT A PROJECT ↗
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((project, index) => (
                <button
                  key={project.number}
                  onClick={() => goToProject(index)}
                  className="group text-left bg-slate-900/50 border border-slate-800 hover:border-blue-500/70 rounded-xl p-5 transition-all duration-300 hover:bg-slate-900 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-blue-400 text-sm font-mono">
                      / {project.number}
                    </span>

                    {index === 0 ? (
                      <span className="text-emerald-400 text-xs">
                        ★ FEATURED
                      </span>
                    ) : (
                      <span className="text-gray-500 text-xs">
                        PROJECT
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg md:text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-blue-400/80 text-xs tracking-wider mb-3">
                    {project.category}
                  </p>

                  <p className="text-gray-400 text-sm leading-6 mb-5">
                    {project.short}
                  </p>

                  <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                    <span className="text-gray-500 text-xs">
                      {project.role}
                    </span>

                    <span className="text-blue-400 text-sm group-hover:translate-x-1 transition-transform">
                      Explore Details →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (

          /* Project Details */
          <div>
            <button
              onClick={() => setSelectedIndex(null)}
              className="text-gray-400 hover:text-blue-400 text-sm mb-8 transition-colors"
            >
              ← Back to all projects
            </button>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 md:p-10">

              <div className="flex flex-wrap justify-between gap-3 mb-8">
                <span className="text-blue-400 text-sm font-mono">
                  PROJECT / {selected.number}
                </span>

                <span className="text-xs text-gray-400 border border-slate-700 px-3 py-2 rounded-full">
                  {selected.category}
                </span>
              </div>

              <p className="text-sm text-gray-500 mb-3">
                {selected.role}
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mb-5">
                {selected.title}
              </h3>

              <p className="text-gray-300 leading-8 mb-10">
                {selected.description}
              </p>

              {/* Architecture */}
              <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-5">
                Architecture Overview
              </h4>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
                {selected.architecture.map((item, index) => (
                  <div
                    key={item}
                    className="bg-slate-800/70 border border-slate-700/50 rounded-lg p-3"
                  >
                    <span className="text-blue-400 text-xs block mb-2">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-gray-300">{item}</p>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-5">
                Technology Stack
              </h4>

              <div className="space-y-5 mb-10">
                {Object.entries(selected.tools).map(
                  ([category, items]) => (
                    <div key={category}>
                      <p className="text-blue-400 text-xs uppercase tracking-widest mb-3">
                        {category}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {items.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-2 text-sm rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* Contributions */}
              <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-5">
                Key Engineering Contributions
              </h4>

              <div className="grid md:grid-cols-2 gap-3 mb-10">
                {selected.highlights.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-slate-800/70 p-4 rounded-lg"
                  >
                    <span className="text-blue-400 font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-gray-300">{item}</p>
                  </div>
                ))}
              </div>

              {/* Links */}
              <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-4">
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium text-sm transition"
                  >
                    View on GitHub ↗
                  </a>
                )}

                {selected.linkedin && (
                  <a
                    href={selected.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-slate-600 hover:border-blue-500 rounded-lg font-medium text-sm transition"
                  >
                    View on LinkedIn ↗
                  </a>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() => goToProject(selectedIndex! - 1)}
                className="text-gray-400 hover:text-blue-400 text-sm transition"
              >
                ← Previous Project
              </button>

              <button
                onClick={() => goToProject(selectedIndex! + 1)}
                className="text-gray-400 hover:text-blue-400 text-sm transition"
              >
                Next Project →
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-12">
          Building scalable infrastructure. Automating deployments.
          Engineering reliable cloud solutions.
        </p>

      </div>
    </section>
  );
}
