import type { Metadata } from "next";
import CaseStudyClient from "./CaseStudyClient";

export type Project = {
  name: string; cat: string; year: string; tags: string[];
  headline: string; challenge: string; approach: string; outcome: string;
  results: [string, string][]; services: string[];
};

const projects: Record<string, Project> = {
  "researchly": {
    name:"Researchly", cat:"Web & Digital", year:"2026", tags:["AI Product","Web Dev","SaaS"],
    headline:"An AI research assistant that makes academic research effortless.",
    challenge:"Researchers and students spend hours manually searching databases, reading papers, and formatting citations. There was no single tool that combined powerful paper search, AI-driven literature review generation, and PDF chat in one seamless experience — especially one built for Indian users with local payment support.",
    approach:"Built and launched solo from Gondia — designed, developed, and deployed the full product end to end. Integrated search across 200M+ academic papers, AI-powered literature review generation, and a PDF chat interface. Kept the experience simple, fast, and free to start so researchers could get value immediately.",
    outcome:"A live, production product at researchly.in — powered by Claude AI, with Razorpay for UPI/card payments. Indexed on Google and serving real users. The full stack from zero to launch, built by one person.",
    results:[["200M+","academic papers searchable"],["Free","to start — no credit card required"],["1",  "solo founder, fully shipped"]],
    services:["Product Design","Web Development","AI Integration","Payment Integration","SEO & Launch"],
  },
};

export async function generateStaticParams() {
  return Object.keys(projects).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects[slug]?.name ?? "Case Study" };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug] ?? null;
  const otherProjects = Object.entries(projects)
    .filter(([s]) => s !== slug)
    .slice(0, 3)
    .map(([s, p]) => ({ slug: s, name: p.name, cat: p.cat, tags: p.tags }));
  return <CaseStudyClient slug={slug} project={project} otherProjects={otherProjects} />;
}
