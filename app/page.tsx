"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useRef, useState } from "react";
import GridBackground from "./GridBackground";

// ─────────────────────────────────────────────
// Type Definitions
// ─────────────────────────────────────────────

interface Stat {
  value: string;
  label: string;
}

interface Pillar {
  number: string;
  label: string;
  title: string;
  description: string;
}

interface PricingItem {
  label: string;
  price: string;
  sub: string;
}

interface PricingCombo {
  tag: string;
  includes: string[];
  price: string;
  originalPrice?: string;
  savings?: string;
  cta: string;
  highlighted?: boolean;
}

interface PricingPack {
  name: string;
  price: string;
  originalPrice: string;
  savings: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
}

interface Dimension {
  icon: string;
  title: string;
  description: string;
}

interface Resource {
  category: string;
  title: string;
  type: "ACAD PREP" | "IIM PREP" | "EXTEMPORE" | "GEOPOLITICS" | "INTERVIEW" | string;
}

interface CaseStudy {
  company: string;
  tagline: string;
  story: string;
  lessons: string[];
}

interface Mentor {
  name: string;
  college: string;
  bio: string;
  wins: string[];
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

const STATS: Stat[] = [
  { value: "6", label: "Current IPMers mentoring you" },
  { value: "4", label: "IIM campuses: Indore, Shillong, Ranchi, Rohtak" },
  { value: "8", label: "Dimensions we prep you on" },
  { value: "25+", label: "E-books, prompts and docs" },
];

const MARQUEE_ITEMS: string[] = [
  "Three weaknesses, real ones.",
  "What's GST, in one line?",
  "Why this college?",
  "Speak for 60 seconds. Now.",
  "Defend your opinion.",
  "Tell me a flaw. A real one.",
  "How did you prep for academics?",
  "Answer in 60s. Go.",
];

const PILLARS: Pillar[] = [
  {
    number: "01",
    label: "PILLAR 01",
    title: "Individual HR Sessions",
    description:
      "60 to 90-minute 1:1 sessions where we help you structure your HR answers and firm up your CV in detail. The kind of session that decides 'selected' vs 'waitlisted'.",
  },
  {
    number: "02",
    label: "PILLAR 02",
    title: "Unlimited Live Extempore",
    description:
      "Unlimited live extempore sessions with 1 to 2 panellists. Same energy as a real panel, repeated until 60 seconds stops feeling like 60 minutes.",
  },
  {
    number: "03",
    label: "PILLAR 03",
    title: "Subject-wise E-books",
    description:
      "We've built subject-wise e-books covering almost every subject. Each one has topic-wise previously asked interview questions plus probable future ones. The exact prep most aspirants miss.",
  },
  {
    number: "04",
    label: "PILLAR 04",
    title: "Grilling Mocks",
    description:
      "Mocks designed to be harder than the real thing. So when the actual interview day arrives, the panel feels almost easy. That's the goal.",
  },
];

const A_LA_CARTE: PricingItem[] = [
  { label: "1 Mock Interview", price: "₹99", sub: "15 to 20 minutes. 1 to 2 panellists. Recorded." },
  { label: "1 HR Session", price: "₹99", sub: "60 to 90 mins. 1 to 2 panellists. CV deep-dive." },
  { label: "1 Extempore", price: "₹119", sub: "30 mins. Unlimited topics. Instant feedback." },
];

const COMBOS: PricingCombo[] = [
  {
    tag: "PICK ANY TWO",
    includes: ["Any 2 of: Mock, HR, Extempore"],
    price: "₹229",
    cta: "Pick this combo",
  },
  {
    tag: "FULL TRIO — SAVE 41%",
    includes: ["Mock + HR + Extempore"],
    price: "₹299",
    originalPrice: "₹399",
    savings: "Save ₹100",
    cta: "Pick this combo →",
    highlighted: true,
  },
];

const PACKS: PricingPack[] = [
  {
    name: "Foundation Builder",
    price: "₹399",
    originalPrice: "₹499",
    savings: "SAVE 20%",
    description: "Build the base. Get comfortable.",
    features: [
      "3 mock interviews (30 to 35 min each)",
      "1 HR session (60 to 90 min)",
      "All e-books access",
    ],
    cta: "Get started",
  },
  {
    name: "Strategic Edge",
    price: "₹599",
    originalPrice: "₹799",
    savings: "SAVE 25%",
    description: "The core of a complete prep.",
    features: [
      "5 mock interviews (35 to 40 min each)",
      "2 HR sessions",
      "5 extempore sessions",
      "All e-books + resource hub",
    ],
    cta: "Get started",
  },
  {
    name: "Advanced Panel",
    price: "₹899",
    originalPrice: "₹1,199",
    savings: "SAVE 25%",
    description: "Go in already polished.",
    features: [
      "8 mocks (industry-grilled)",
      "3 HR sessions",
      "Unlimited extempore",
      "All e-books + 1:1 SOP review",
    ],
    cta: "Get started",
  },
  {
    name: "The All-Access Vault",
    price: "₹1,799",
    originalPrice: "₹2,499",
    savings: "SAVE 28%",
    description: "Limitless. Only 30 slots. The whole dream in one.",
    features: [
      "Unlimited mocks (no cap)",
      "Unlimited HR sessions",
      "Unlimited extempore",
      "Priority mentor pairing",
      "Live business case sessions",
    ],
    cta: "Claim your slot",
    highlighted: true,
    badge: "15 LEFT · LIMITED TIME",
  },
];

const DIMENSIONS: Dimension[] = [
  {
    icon: "⚡",
    title: "Active Thinking",
    description: "How you frame trade-offs, clarify, and arrive at opinions under pressure.",
  },
  {
    icon: "🎤",
    title: "Extempore Excellence",
    description: "Improving your flow to think and speak on any topic without fumbling.",
  },
  {
    icon: "💬",
    title: "Articulation",
    description: "How well you say what you mean and land the point the panel hears.",
  },
  {
    icon: "🛡️",
    title: "Objection Handling",
    description: "Dealing with cross-questioning and pushback gracefully without losing ground.",
  },
  {
    icon: "🎯",
    title: "Actionable Feedback",
    description: "Performance benchmarking, targeting, and closing specific blind spots.",
  },
  {
    icon: "🌐",
    title: "Awareness & Opinion",
    description: "Be someone with a perspective — don't just list facts, think on your feet.",
  },
  {
    icon: "🪞",
    title: "Self-Awareness",
    description: "Decoding your story, strengths, weaknesses, not clichés.",
  },
  {
    icon: "🧠",
    title: "Confidence & Composure",
    description:
      "Your body language, tone, and composure under pressure in written or verbal form.",
  },
];

const RESOURCES: Resource[] = [
  { category: "ACAD PREP", title: "Awareness Questions", type: "ACAD PREP" },
  { category: "IIM PREP", title: "Introductions That Don't Sound Templated", type: "IIM PREP" },
  { category: "GEOPOLITICS", title: "Geopolitics, Part 1", type: "GEOPOLITICS" },
  { category: "EXTEMPORE", title: "Extempore Tips", type: "EXTEMPORE" },
  { category: "GEOPOLITICS", title: "Geopolitics, Part 2", type: "GEOPOLITICS" },
  { category: "ACAD PREP", title: "Economics PYQs", type: "ACAD PREP" },
  { category: "IIM PREP", title: "Math & Quants Pool", type: "IIM PREP" },
  { category: "ACAD PREP", title: "Sales & Ops Prep", type: "ACAD PREP" },
  { category: "IIM PREP", title: "Contextual PYQs", type: "IIM PREP" },
  { category: "INTERVIEW", title: "Grading Yourself", type: "INTERVIEW" },
  { category: "IIM PREP", title: "Interview Trialing Questions", type: "IIM PREP" },
  { category: "CURRENT AFFAIRS", title: "Knowing What's in Track", type: "CURRENT AFFAIRS" },
  { category: "MATH & GRAPHS", title: "Maths & Graphs", type: "MATH & GRAPHS" },
  { category: "INTERVIEW PREP", title: "5 Tricky 'At Work' Good Questions", type: "INTERVIEW" },
  { category: "ACAD PREP", title: "Science Questions", type: "ACAD PREP" },
];

const CASE_STUDIES: CaseStudy[] = [
  {
    company: "Netflix",
    tagline: "THE REINVENTION MACHINE",
    story: "From streaming to content to global. The real lesson is the Pivot Point, and articulating your own business before it fractures.",
    lessons: ["Defining before disruption", "Three-phase pivoting", "Long-term strategic thinking"],
  },
  {
    company: "Apple",
    tagline: "A CREDENTIAL, NOT A PRODUCT",
    story: "Apple's strength isn't the iPhone. It's how every product makes their next one inevitable.",
    lessons: ["Ecosystem positioning", "Premium pricing", "Brand lessons"],
  },
  {
    company: "Amazon",
    tagline: "AN OBSESSION AT SCALE",
    story: "From bookstore to one of the most powerful businesses on earth. Through relentless customer focus.",
    lessons: ["Long-term thinking", "Operational machines", "Multiple revenue streams"],
  },
  {
    company: "Zara",
    tagline: "THE FAST-FASHION PIVOT",
    story: "Went viral in weeks, while competitors have months. Invented a new supply chain.",
    lessons: ["Demand-chain innovation", "Vertical integration", "Demand-led sourcing"],
  },
  {
    company: "Tesla",
    tagline: "DISRUPTING A CENTURY-OLD INDUSTRY",
    story: "Take on the most capital-intensive industry on earth and model real outcomes.",
    lessons: ["Vertical integration", "Demand integration", "Resilience measures"],
  },
  {
    company: "Airbnb",
    tagline: "TURNING TRUST INTO A BUSINESS MODEL",
    story: "Built a global company on a problem most thought unsolvable: equity/uncertainty in a stranger's home.",
    lessons: ["Platform economics", "Community metrics", "Trust interventions"],
  },
];

const MENTORS: Mentor[] = [
  {
    name: "Bhargav Vinayak",
    college: "IIM ROHTAK",
    bio: "I've seen this interview journey up close. From scoring a 100%ile in GAT-CUET to converting IIM Rohtak, I know what it takes to stand out when it matters. I'm just that bhaiya who has been through this process recently and understands exactly what you're going through.",
    wins: [
      "Winner of National Case Competitions at IIFT, IIM Lucknow, DDUC, IIT Delhi, IIT Madras, SSCBS",
      "Currently doing a live project with Accenture and a Delhi-based CA firm",
    ],
  },
  {
    name: "Anshika Singh",
    college: "IIM INDORE",
    bio: "The journey to IIM Indore isn't just about the numbers, it's about the narrative you build. I know that the difference between 'selected' and 'waitlisted' often comes down to the smallest details. Let's turn that dream of the Indore campus into your everyday reality.",
    wins: [
      "Currently doing 2 internships",
      "Won several intercollege business simulations over the year",
    ],
  },
  {
    name: "Mukund Asawa",
    college: "IIM ROHTAK",
    bio: "My grounded yet delusional optimism proves one thing, it can be done. By hook or by crook. My goal is simple: to be your bhaiya through this journey. Someone who laughs with you, but also grills you when the time demands it.",
    wins: [
      "Winner of case comps at IIM Vishakhapatnam and IIM Bangalore",
      "Video Production and Strategy Intern at a YouTube-focused personal brand",
    ],
  },
  {
    name: "Ashna Singh",
    college: "IIM RANCHI",
    bio: "Exhausted from exams, only to find interviews waiting on the other side. I've been there. All you need is clarity, and that's what separates cracking under pressure from staying composed and navigating even the trickiest situations.",
    wins: [
      "170/180 in Verbal Ability Section in IPMAT Indore 2025",
      "Member of Social Impact Committee; Student Mentor in YCP",
      "Currently a summer intern at SAIL, MTI",
    ],
  },
  {
    name: "Aarohi Ghosh",
    college: "IIM ROHTAK",
    bio: "I walked into IPMAT from a science background, figuring things out along the way. I realized how much a little confidence and the right push can change everything. My goal is to give you that push.",
    wins: [
      "Winner of National Case Competitions at IIM Indore, IIM Shillong, SSCBS, IIT Madras",
      "Currently doing a live project with Accenture and a business development intern at a startup",
    ],
  },
  {
    name: "Anushka Bhuyan",
    college: "IIM SHILLONG",
    bio: "Back-to-back exams, preparation, interviews, and essays. I know what it feels like to be on the other side of the stage. The uncertainty, the pressure, the setbacks. I've been through it all. And that's why I'm here.",
    wins: [
      "Winner of case comps at IIM Ranchi, IIT Madras, SSCBS",
      "Live project with Accenture, incoming intern at Tata Power",
    ],
  },
];

// ─────────────────────────────────────────────
// Section: Hero
// ─────────────────────────────────────────────

function HeroSection(): React.ReactElement {
  const bubbles: string[] = [
    '"Why this college?"',
    '"How did you prep for academics?"',
    '"Defend your opinion."',
    '"Tell me a flaw. A real one."',
    '"What\'s GST, in one line?"',
  ];

  return (
    <section className="relative overflow-hidden bg-[#0d0b10] pb-20 pt-20 lg:pt-28">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] glow-rose translate-x-1/3 -translate-y-1/4"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-3.5 py-1 text-xs font-medium text-neutral-400">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-rose-500" />
              IPMAT Interview Mentorship · 2026 Batch
            </span>

            <h1 className="font-playfair text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl xl:text-7xl">
              from{" "}
              <em className="not-italic text-rose-500 underline decoration-rose-700 decoration-wavy underline-offset-4">
                current IPMers
              </em>
              <br />
              to future ones.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-neutral-400 sm:text-lg">
              Mock interviews that feel uncomfortably real, built by IIM students who sat in the
              same chair you'll sit in. No scripts, no fluff. Just sharp, honest prep for the day it
              actually matters.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#plans"
                className="inline-flex items-center gap-2 rounded-xl bg-rose-700 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-rose-900/40 transition-all duration-200 hover:bg-rose-600 hover:shadow-rose-800/50"
              >
                Book Us Now
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>

              <Link
                href="#resources"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-transparent px-6 py-3.5 text-sm font-medium text-neutral-300 transition-all duration-200 hover:border-neutral-500 hover:text-white"
              >
                Browse Free Resources
              </Link>

              <a
                href="https://instagram.com/mocktopus.prep"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                @mocktopus.prep
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.value} className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-3">
                  <p className="font-playfair text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-0.5 text-xs leading-snug text-neutral-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating question bubbles */}
          <div className="relative hidden h-80 lg:block xl:h-96">
            <div className="absolute inset-0 rounded-full bg-rose-950/20 blur-3xl" />
            <div className="relative flex h-full flex-col items-center justify-center gap-3">
              {bubbles.map((q, i) => (
                <div
                  key={i}
                  style={{ transform: `translateX(${i % 2 === 0 ? "-20px" : "24px"})` }}
                  className="rounded-full border border-neutral-700 bg-neutral-900/80 px-5 py-2.5 text-sm font-medium text-neutral-200 shadow-lg backdrop-blur-sm"
                >
                  {q}
                </div>
              ))}
              <div className="mt-2 rounded-full bg-[#1a1a2e] px-5 py-2.5 text-sm font-semibold text-white shadow-xl ring-1 ring-rose-700">
                Answer in 60s. Go.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="mt-16 overflow-hidden border-y border-neutral-800 bg-neutral-900/40 py-3">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="mx-6 font-playfair text-sm italic text-rose-400">
              {item}
              <span className="mx-6 text-neutral-700">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Section: Four Pillars
// ─────────────────────────────────────────────

function PillarsSection(): React.ReactElement {
  return (
    <section className="bg-neutral-950 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose-500">
            What you actually get
          </p>
          <h2 className="font-playfair text-4xl font-bold text-white sm:text-5xl">
            Four things we obsess over.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-neutral-400">
            Everything else is noise. These are the four pillars we make sure you nail before you
            sit in front of their panel.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="card-glow group relative rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 transition-all duration-300 hover:border-rose-900/60 hover:bg-neutral-900"
            >
              <span className="mb-4 inline-block rounded-md border border-rose-900/40 bg-rose-950/30 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-rose-400">
                {pillar.label}
              </span>
              <p className="font-playfair text-4xl font-bold text-neutral-800 transition-colors group-hover:text-neutral-700">
                {pillar.number}
              </p>
              <h3 className="mt-3 text-base font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Section: Pricing
// ─────────────────────────────────────────────

function PricingSection(): React.ReactElement {
  return (
    <section id="plans" className="bg-[#0d0b10] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-rose-500">
            Pick your pack
          </p>
          <h2 className="font-playfair text-4xl font-bold text-white sm:text-5xl">
            Plans that match how serious you are.
          </h2>
          <p className="mt-3 text-base text-neutral-400">
            Short, small, mid, and match, or go all in. Whatever your timeline looks like,
            there&apos;s something here for it.
          </p>
        </div>

        {/* À La Carte */}
        <div className="mb-4">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-500">
            À La Carte
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {A_LA_CARTE.map((item) => (
              <div
                key={item.label}
                className="card-glow flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 transition-all duration-300 hover:border-neutral-700"
              >
                <div>
                  <p className="font-semibold text-white">{item.label}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">{item.sub}</p>
                </div>
                <span className="font-playfair text-2xl font-bold text-rose-400">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Combos */}
        <div className="mb-4 mt-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Combos — Cheaper than buying separately
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {COMBOS.map((combo) => (
              <div
                key={combo.tag}
                className={`card-glow rounded-xl border p-5 transition-all duration-300 ${
                  combo.highlighted
                    ? "border-rose-800/60 bg-rose-950/20"
                    : "border-neutral-800 bg-neutral-900/60"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        combo.highlighted ? "text-rose-400" : "text-neutral-500"
                      }`}
                    >
                      {combo.tag}
                    </p>
                    {combo.includes.map((inc) => (
                      <p key={inc} className="mt-1.5 text-sm text-neutral-300">
                        {inc}
                      </p>
                    ))}
                    {combo.savings && (
                      <span className="mt-2 inline-block rounded-full bg-emerald-900/30 px-2.5 py-0.5 text-xs text-emerald-400">
                        {combo.savings}
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-playfair text-3xl font-bold text-white">{combo.price}</p>
                    {combo.originalPrice && (
                      <p className="text-xs text-neutral-600 line-through">{combo.originalPrice}</p>
                    )}
                  </div>
                </div>
                <Link
                  href="#"
                  className={`mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    combo.highlighted
                      ? "bg-rose-700 text-white hover:bg-rose-600"
                      : "border border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white"
                  }`}
                >
                  {combo.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Full Packs */}
        <div className="mt-12">
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Full Packs — For the serious ones
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PACKS.map((pack) => (
              <div
                key={pack.name}
                className={`card-glow relative flex flex-col rounded-2xl border p-6 transition-all duration-300 ${
                  pack.highlighted
                    ? "border-rose-700/60 bg-rose-950/25 ring-1 ring-rose-800/30"
                    : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
                }`}
              >
                {pack.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-rose-700 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    {pack.badge}
                  </span>
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                    {pack.savings}
                  </p>
                  <h3 className="mt-1 font-playfair text-xl font-bold text-white">{pack.name}</h3>
                  <p className="mt-0.5 text-xs text-neutral-500">{pack.description}</p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-playfair text-3xl font-bold text-white">{pack.price}</span>
                    <span className="text-sm text-neutral-600 line-through">{pack.originalPrice}</span>
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  {pack.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-neutral-400">
                      <span className="mt-0.5 text-rose-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#"
                  className={`mt-5 block w-full rounded-lg py-2.5 text-center text-sm font-semibold transition-all duration-200 ${
                    pack.highlighted
                      ? "bg-rose-700 text-white hover:bg-rose-600"
                      : "border border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white"
                  }`}
                >
                  {pack.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Mentorship banner */}
        <div className="mt-12 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Always On
            </p>
            <h3 className="mt-1 font-playfair text-xl font-bold text-white">
              Your bhaiya / didi, available 24/7 for every little doubt.
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-neutral-400">
              Sessions get scheduled around your comfort. Drop us 2 to 5 preferred timings and
              you'll get a personalised slot, even if it's late at night.
            </p>
          </div>
          <Link
            href="#"
            className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-lg border border-neutral-700 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-rose-700 hover:bg-rose-900/20 sm:mt-0"
          >
            Talk to a Mentor
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Section: 8 Dimensions
// ─────────────────────────────────────────────

function DimensionsSection(): React.ReactElement {
  return (
    <section id="dimensions" className="bg-neutral-950 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose-500">
            What We Drill
          </p>
          <h2 className="font-playfair text-4xl font-bold italic text-white sm:text-5xl">
            Mocktopus&apos; Eight Dimensions.
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            Every mock run touches these eight. Tap any to dive deeper.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIMENSIONS.map((dim) => (
            <div
              key={dim.title}
              className="card-glow rounded-xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:border-neutral-700 hover:bg-neutral-900"
            >
              <span className="text-2xl">{dim.icon}</span>
              <h3 className="mt-3 font-semibold text-white">{dim.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{dim.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Section: Free Resources
// ─────────────────────────────────────────────

const RESOURCE_FILTERS: string[] = [
  "All",
  "IIM Prep",
  "Extempore",
  "Current Affairs",
  "Awareness",
  "Math & Graphs",
];

const TYPE_COLORS: Record<string, string> = {
  "ACAD PREP": "bg-blue-900/30 text-blue-300",
  "IIM PREP": "bg-rose-900/30 text-rose-300",
  EXTEMPORE: "bg-amber-900/30 text-amber-300",
  GEOPOLITICS: "bg-emerald-900/30 text-emerald-300",
  INTERVIEW: "bg-purple-900/30 text-purple-300",
  "CURRENT AFFAIRS": "bg-cyan-900/30 text-cyan-300",
  "MATH & GRAPHS": "bg-orange-900/30 text-orange-300",
};

function ResourcesSection(): React.ReactElement {
  return (
    <section id="resources" className="bg-[#0d0b10] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose-500">
            Free Resources
          </p>
          <h2 className="font-playfair text-4xl font-bold text-white sm:text-5xl">
            The kind of docs we wished we had.
          </h2>
          <p className="mt-3 text-base text-neutral-400">
            Real prep material: PYQs, headliners, frameworks, benchmarks. No paywall, no signup.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {RESOURCE_FILTERS.map((f, i) => (
            <button
              key={f}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                i === 0
                  ? "bg-rose-700 text-white"
                  : "border border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((res, i) => (
            <div
              key={i}
              className="card-glow group flex flex-col rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 transition-all duration-300 hover:border-neutral-700"
            >
              <span
                className={`inline-block self-start rounded-md px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
                  TYPE_COLORS[res.type] ?? "bg-neutral-800 text-neutral-400"
                }`}
              >
                {res.category}
              </span>
              <h3 className="mt-3 font-semibold leading-snug text-white">{res.title}</h3>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-rose-400 transition-colors group-hover:text-rose-300">
                Open document
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L9 8 6.22 5.28a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Section: Business Hub / Case Studies
// ─────────────────────────────────────────────

function BusinessHubSection(): React.ReactElement {
  return (
    <section id="business-hub" className="bg-neutral-950 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 grid gap-6 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose-500">
              Business Learning Hub
            </p>
            <h2 className="font-playfair text-4xl font-bold text-white sm:text-5xl">
              Learn business through real companies, real decisions, real stories.
            </h2>
          </div>
          <p className="mt-2 text-base leading-relaxed text-neutral-400 lg:mt-6">
            Business isn't theory. It's how companies decide under pressure, win markets, recover
            from failures, and turn ideas into billion-dollar realities. The more you study, the
            more patterns you spot. The sharper your interview answers get.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-8 flex gap-2">
          {["Case Studies", "Podcasts", "YouTube"].map((t, i) => (
            <button
              key={t}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                i === 0
                  ? "bg-white text-neutral-900"
                  : "border border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Case study grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.company}
              className="card-glow rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 transition-all duration-300 hover:border-neutral-700"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                {cs.tagline}
              </p>
              <h3 className="mt-1 font-playfair text-2xl font-bold text-white">{cs.company}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">{cs.story}</p>
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-rose-500">
                  Key Lessons
                </p>
                <ul className="space-y-1">
                  {cs.lessons.map((l) => (
                    <li key={l} className="flex items-start gap-1.5 text-xs text-neutral-400">
                      <span className="mt-0.5 text-rose-600">·</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Section: Meet Your Seniors
// ─────────────────────────────────────────────

function MentorsSection(): React.ReactElement {
  const sectionRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <section
      id="team"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#0d0b10] py-24"
    >
      {/* Luxury grid — matches page theme layer 1 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1f1216 1px, transparent 1px), linear-gradient(to bottom, #1f1216 1px, transparent 1px)",
          backgroundSize: "4rem 4rem",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
        }}
      />

      {/* Kinetic auroras — matches page theme layer 2 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px] animate-pulse rounded-full bg-red-600/10 blur-[130px]"
        style={{ animationDuration: "8s" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-[480px] w-[480px] translate-x-1/4 translate-y-1/4 animate-pulse rounded-full bg-rose-900/12 blur-[150px]"
        style={{ animationDuration: "12s" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/3 top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-amber-600/[0.03] blur-[100px]"
      />

      {/* Cursor-following spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute h-[640px] w-[640px] rounded-full blur-[90px] transition-all duration-500 ease-out"
        style={{
          left: `${spotlight.x}%`,
          top: `${spotlight.y}%`,
          transform: "translate(-50%, -50%)",
          opacity: spotlight.active ? 0.85 : 0.35,
          background:
            "radial-gradient(circle, rgba(190, 18, 60, 0.22) 0%, rgba(136, 19, 55, 0.08) 40%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full blur-[60px] transition-all duration-200 ease-out"
        style={{
          left: `${spotlight.x}%`,
          top: `${spotlight.y}%`,
          transform: "translate(-50%, -50%)",
          opacity: spotlight.active ? 0.7 : 0,
          background:
            "radial-gradient(circle, rgba(251, 113, 133, 0.12) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Built by people who've already faced the panel
          </p>
          <h2 className="font-playfair text-4xl font-bold text-white sm:text-5xl">
            Meet your seniors.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-neutral-400">
            Current IPMers from IIM Rohtak, Indore, Shillong and Ranchi. They sat in the same
            chair you'll sit in, recently. Scroll past the bios for what they've been up to in
            their first year, so you know you're in safe hands.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MENTORS.map((mentor) => (
            <div
              key={mentor.name}
              className="card-glow rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-all duration-300 hover:border-neutral-700"
            >
              {/* Avatar placeholder + name */}
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-rose-900/40 ring-2 ring-neutral-800" />
                <div>
                  <p className="font-semibold text-white">{mentor.name}</p>
                  <p className="text-xs font-semibold tracking-widest text-rose-400">
                    {mentor.college}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-400">{mentor.bio}</p>

              {/* Wins */}
              <div className="mt-5 rounded-lg border border-neutral-800 bg-neutral-950/60 p-4">
                <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-300">
                  <span>🏆</span> First-Year Wins
                </p>
                <ul className="space-y-1.5">
                  {mentor.wins.map((w) => (
                    <li key={w} className="flex items-start gap-2 text-xs text-neutral-400">
                      <span className="mt-0.5 text-rose-500">·</span>
                      {w}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social links placeholder */}
              <div className="mt-4 flex gap-3">
                {["IG", "LI"].map((social) => (
                  <button
                    key={social}
                    className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-400 transition-colors hover:border-neutral-500 hover:text-white"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Section: Booking Form CTA
// ─────────────────────────────────────────────

const FORM_PLANS: { label: string; price: string; sub: string }[] = [
  { label: "Foundation Builder", price: "₹19", sub: "Build the base. Get comfortable." },
  { label: "Strategic Edge", price: "₹99", sub: "The core of a complete prep." },
  { label: "Advanced Panel", price: "₹899", sub: "Go in already polished." },
  { label: "The All-Access Vault", price: "₹1799", sub: "Limitless. Only 30 slots." },
];

function BookingCTASection(): React.ReactElement {
  return (
    <section className="bg-neutral-950 py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Lock in your first move
          </p>
          <h2 className="font-playfair text-4xl font-bold text-white sm:text-5xl">
            Tell us about you. Then we'll talk.
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            Quick three-field form. Then a Google Form to confirm slot, payment and mentor.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-8 backdrop-blur-sm">
          <div className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-neutral-400"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Neha Sharma"
                className="w-full rounded-lg border border-neutral-700 bg-neutral-800/60 px-4 py-3 text-sm text-white placeholder-neutral-600 transition-colors focus:border-rose-700 focus:outline-none focus:ring-1 focus:ring-rose-700"
              />
            </div>

            {/* Plan */}
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Preferred Plan
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {FORM_PLANS.map((plan, i) => (
                  <label
                    key={plan.label}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 transition-all duration-200 ${
                      i === 1
                        ? "border-rose-700/70 bg-rose-950/20"
                        : "border-neutral-700 hover:border-neutral-600"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{plan.label}</p>
                      <p className="text-xs text-neutral-500">{plan.sub}</p>
                    </div>
                    <span className="font-playfair text-lg font-bold text-rose-400">
                      {plan.price}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Anything else */}
            <div>
              <label
                htmlFor="notes"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-neutral-400"
              >
                Anything we should know? (optional)
              </label>
              <textarea
                id="notes"
                rows={3}
                placeholder="A nervous nerd, a tough interview coming up, a specific fear, your target college…"
                className="w-full rounded-lg border border-neutral-700 bg-neutral-800/60 px-4 py-3 text-sm text-white placeholder-neutral-600 transition-colors focus:border-rose-700 focus:outline-none focus:ring-1 focus:ring-rose-700"
              />
            </div>

            <Link
              href="#"
              className="block w-full rounded-xl bg-rose-700 py-3.5 text-center text-sm font-bold text-white shadow-xl shadow-rose-900/30 transition-all duration-200 hover:bg-rose-600"
            >
              Continue to form →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Page Root
// ─────────────────────────────────────────────

export default function HomePage(): React.ReactElement {
  return (
    <div className="relative min-h-screen w-full bg-[#050507] text-zinc-100 overflow-hidden isolate">
  
    {/* --- THEME LAYER 0: INTERACTIVE GRID BACKGROUND --- */}
    <GridBackground />
  
    {/* --- THEME LAYER 1: LUXURY GRID SYSTEMS --- */}
    <div 
      className="pointer-events-none absolute inset-0 z-0 opacity-20"
      style={{
        backgroundImage: 'linear-gradient(to right, #1f1216 1px, transparent 1px), linear-gradient(to bottom, #1f1216 1px, transparent 1px)',
        backgroundSize: '4rem 4rem',
        maskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, #000 40%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, #000 40%, transparent 100%)'
      }}
    />
    
    {/* --- THEME LAYER 2: KINETIC AURORAS --- */}
    {/* Primary Crimson Core Aurora - slowly pulsing */}
    <div className="pointer-events-none absolute -top-24 left-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '8s' }} />
    
    {/* Secondary Deep Burgundy Accent */}
    <div className="pointer-events-none absolute top-[15%] right-1/4 w-[500px] h-[500px] bg-rose-900/10 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '12s' }} />
  
    {/* Subtle Amber Glow for premium warmth */}
    <div className="pointer-events-none absolute top-[40%] left-1/3 w-[400px] h-[400px] bg-amber-600/[0.02] rounded-full blur-[100px]" />
  
    {/* Footer Depth Layer */}
    <div className="pointer-events-none absolute bottom-0 right-1/3 w-[700px] h-[700px] bg-rose-950/20 rounded-full blur-[160px]" />
      <HeroSection />
      <PillarsSection />
      <PricingSection />
      <DimensionsSection />
      <ResourcesSection />
      <BusinessHubSection />
      <MentorsSection />
      <BookingCTASection />
    </div>
  );
}