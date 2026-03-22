import type { Metadata } from "next";
import ServiceClient from "./ServiceClient";

const data: Record<string, { title: string; headline: string; desc: string; deliverables: string[]; process: { step: string; title: string; desc: string }[] }> = {
  "brand-strategy": {
    title:"Brand Strategy & Identity", headline:"Brands built to lead.",
    desc:"Your brand is not your logo. It is the sum of every interaction, perception, and story your business tells. We help you define what it stands for, who it speaks to, and how it looks, sounds, and behaves.",
    deliverables:["Brand Strategy & Positioning","Naming & Taglines","Logo & Visual Identity","Typography & Color Systems","Brand Guidelines","Brand Voice & Messaging","Stationery & Collateral","Brand Activation"],
    process:[
      { step:"01", title:"Discovery", desc:"Deep dive into your business, market, competitors, and audience. We surface the insights that shape everything that follows." },
      { step:"02", title:"Strategy",  desc:"We define your positioning, brand architecture, and messaging framework — the strategic spine of your brand." },
      { step:"03", title:"Identity",  desc:"Visual and verbal identity designed with intention — systems that flex and scale across every channel." },
      { step:"04", title:"Delivery",  desc:"Production-ready assets, guidelines, and launch support so your team carries the brand forward with confidence." },
    ],
  },
  "web-design": {
    title:"Digital & Web Design", headline:"Digital experiences that convert.",
    desc:"We design websites and digital products that work as hard as they look good. From marketing sites to complex platforms, our process starts with understanding your users and your goals.",
    deliverables:["UX Research & Strategy","Information Architecture","UI Design & Prototyping","Web Development","Motion & Interaction Design","Design Systems","E-Commerce","CMS Implementation"],
    process:[
      { step:"01", title:"Research",      desc:"User research, competitive analysis, and conversion mapping to understand what your site needs to do — before a pixel is designed." },
      { step:"02", title:"Architecture",  desc:"Site structure, user journeys, and wireframes that create the logical foundation for a high-performing experience." },
      { step:"03", title:"Design",        desc:"Visual design, interaction patterns, and motion — built with your brand and your users at the centre of every decision." },
      { step:"04", title:"Build & Launch",desc:"Production-grade development, QA across devices, performance optimisation, and smooth handover or ongoing support." },
    ],
  },
  "growth": {
    title:"Growth & Performance", headline:"Growth that compounds.",
    desc:"We build growth engines — not one-off campaigns. Our performance work combines sharp creative with rigorous data to find what works, scale what wins, and eliminate what wastes budget.",
    deliverables:["SEO Strategy & Execution","Paid Search & Social","Performance Creative","Analytics & Reporting","Content Strategy","Email Marketing","CRO","Marketing Audits"],
    process:[
      { step:"01", title:"Audit",    desc:"Full audit of your current performance across channels — what is working, what is not, and where the biggest opportunities lie." },
      { step:"02", title:"Strategy", desc:"Channel strategy, budget allocation, and a 90-day roadmap built around your specific growth goals." },
      { step:"03", title:"Execute",  desc:"Campaigns built and launched — creative, copy, targeting, and tracking all configured for measurable results." },
      { step:"04", title:"Optimise", desc:"Ongoing testing, reporting, and iteration. We constantly refine to compound your returns." },
    ],
  },
  "creative-production": {
    title:"Creative Production", headline:"Content that earns attention.",
    desc:"Great creative is the difference between a campaign that works and one that gets ignored. We concept, produce, and deliver content across every format — with the strategic thinking to ensure it does its job.",
    deliverables:["Brand Films & TVCs","Social Content & Reels","Photography","Copywriting","Campaign Creative","3D Visualisation","Motion Graphics","Podcast & Audio"],
    process:[
      { step:"01", title:"Brief",      desc:"We work to understand not just what you want to make, but what you need it to achieve — and for whom." },
      { step:"02", title:"Concept",    desc:"Creative concepts, scripts, shot lists, and storyboards developed and refined before a single camera is picked up." },
      { step:"03", title:"Production", desc:"Direction, shooting, recording, and post-production managed end-to-end with obsessive attention to quality." },
      { step:"04", title:"Delivery",   desc:"Final assets formatted and optimised for every platform, with usage guides and ongoing support." },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(data).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: data[slug]?.title ?? "Service" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = data[slug] ?? null;
  return <ServiceClient slug={slug} service={s} />;
}
