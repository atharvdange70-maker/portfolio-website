
const projects = [
  {
    number: "01",
    title: "Healthcare ERP Platform",
    category: "CLOUD NATIVE • DEVOPS",
    role: "DevOps Engineering",

    short:
      "Cloud-native healthcare ERP powered by microservices, Kubernetes, and automated CI/CD pipelines.",

    description:
      "Developed and supported a microservices-based Healthcare ERP platform consisting of Product, Order, and User Services using React, Spring Boot, and MongoDB Atlas. Managed AWS infrastructure with a focus on cost optimization, scalability, high availability, and security. Hosted the frontend using S3, CloudFront, Route 53, and ACM. Implemented Jenkins CI/CD pipelines with Maven, Docker, and Amazon ECR for automated application builds and EKS deployments. Provisioned infrastructure using Terraform and managed Kubernetes workloads with Helm. Integrated CloudWatch and Datadog for infrastructure monitoring and troubleshooting.",

    architecture: [
      "React Frontend",
      "Spring Boot Microservices",
      "MongoDB Atlas",
      "AWS EKS",
      "Jenkins CI/CD",
      "Terraform IaC",
    ],

    tools: {
      cloud: ["AWS EKS", "ECR", "S3", "CloudFront", "Route 53", "ACM", "VPC", "IAM"],
      devops: ["Jenkins", "Terraform", "Docker", "Kubernetes", "Helm", "Git", "GitHub"],
      monitoring: ["CloudWatch", "Datadog"],
      development: ["React", "Spring Boot", "MongoDB Atlas", "Maven", "Linux", "Bash"],
    },

    highlights: [
      "Managed AWS infrastructure with cost optimization and scalability considerations",
      "Automated CI/CD workflows using Jenkins, Maven, and Docker",
      "Provisioned cloud infrastructure using reusable Terraform configurations",
      "Deployed and managed Kubernetes workloads on AWS EKS",
      "Configured frontend delivery with CloudFront and secure HTTPS using ACM",
      "Monitored infrastructure and application performance using CloudWatch and Datadog",
    ],

    github: "",
  },

  {
    number: "02",
    title: "EBS Backup Automation",
    category: "SERVERLESS • AWS AUTOMATION",
    role: "Cloud Engineering",

    short:
      "Automated EBS snapshot management using AWS serverless services and scheduled backup workflows.",

    description:
      "Built a serverless AWS backup automation solution to simplify EBS snapshot management. Integrated AWS Lambda, API Gateway, S3, CloudFront, and IAM to support automated snapshot creation, scheduled backups, and centralized backup management.",

    architecture: [
      "Amazon EBS",
      "AWS Lambda",
      "API Gateway",
      "Amazon S3",
      "CloudFront",
      "IAM",
    ],

    tools: {
      cloud: ["AWS Lambda", "API Gateway", "EBS", "S3", "CloudFront", "IAM"],
      automation: ["Serverless Architecture", "Scheduled Backups"],
    },

    highlights: [
      "Automated EBS snapshot creation",
      "Implemented scheduled backup workflows",
      "Integrated serverless AWS services",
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
    role: "Cloud & Infrastructure Engineering",

    short:
      "Designed and deployed a secure three-tier AWS web application with separate frontend, application, and database layers.",

    description:
      "Designed and deployed a three-tier AWS web application where users can submit enquiry forms. Hosted the frontend on Amazon S3 and CloudFront, deployed the Java backend on EC2, and integrated Amazon RDS MySQL for database management. Configured VPC networking, public and private subnets, security groups, and infrastructure connectivity.",

    architecture: [
      "Frontend: S3 + CloudFront",
      "Application: EC2",
      "Database: RDS MySQL",
      "Networking: VPC",
      "Security Groups",
    ],

    tools: {
      cloud: ["EC2", "VPC", "RDS", "S3", "CloudFront"],
      networking: ["Public Subnets", "Private Subnets", "Security Groups"],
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
      "Built a highly available AWS web application using Application Load Balancer and EC2 Auto Scaling.",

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
      networking: ["Application Load Balancer", "Security Groups"],
      scaling: ["Auto Scaling", "Launch Templates"],
    },

    highlights: [
      "Configured Application Load Balancer",
      "Implemented EC2 Auto Scaling",
      "Distributed application instances across Availability Zones",
      "Configured launch templates",
      "Monitored infrastructure using CloudWatch",
      "Designed for high availability and scalability",
    ],

    github:
      "https://github.com/atharvdange70-maker/Highly-Available-Web-Application-using-Auto-Scaling",
  },
];
