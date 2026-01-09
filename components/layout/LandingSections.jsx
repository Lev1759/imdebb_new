"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Clock,
  Printer,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="bg-slate-50 text-slate-800">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <ClientsSection />
      <CTASection />
      <Footer />
    </main>
  );
}

/* ---------------- HERO ---------------- */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-900 to-red-700 text-white">
      <div className="mx-auto max-w-7xl px-6 py-28">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold leading-tight font-serif"
        >
          Premium Corporate Branding & Printing Solutions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mt-6 max-w-2xl text-lg text-red-100"
        >
          Immdebb Limited delivers world‑class branding, printing, souvenirs,
          and corporate utilities tailored for enterprises and non-government
          institutions.Strategic Advertising, General printing, Promotional
          items, Branding, Newspaper Advert, Signage and Experiential marketing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <button className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-red-800 shadow-lg hover:bg-red-50 transition">
            Get a Quote <ArrowRight size={18} />
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 transition">
            View Our Work
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function AboutSection() {
  return (
    <Section>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <h2 className="section-title">About Immdebb Limited</h2>
        <p className="mt-4 text-lg text-slate-600">
          Immdebb Limited is a trusted corporate branding and printing partner,
          known for precision, reliability, and premium execution. We support
          organizations with impactful brand materials, large‑scale print
          production, corporate souvenirs, and essential utilities.
        </p>
      </motion.div>
    </Section>
  );
}

/* ---------------- SERVICES ---------------- */
function ServicesSection() {
  const services = [
    {
      icon: <Star />,
      title: "Corporate Branding",
      desc: "Brand identity, signage, office branding, and visual consistency across all touchpoints.",
    },
    {
      icon: <Printer />,
      title: "Printing Solutions",
      desc: "High‑quality digital and offset printing for corporate and non-government organisations needs.",
    },
    {
      icon: <Briefcase />,
      title: "Souvenirs & Promotions",
      desc: "Custom promotional items that strengthen brand recall and engagement.",
    },
    {
      icon: <Truck />,
      title: "Utilities & Supplies",
      desc: "Reliable corporate utilities and operational supplies delivered at scale.",
    },
  ];

  return (
    <Section>
      <h2 className="section-title mb-12">Our Services</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6 }}
            className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-xl transition"
          >
            <div className="mb-4 inline-flex rounded-xl bg-red-100 p-3 text-red-700">
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-slate-600">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- WHY CHOOSE US ---------------- */
function WhyChooseUs() {
  const points = [
    { icon: <ShieldCheck />, title: "Quality Assurance" },
    { icon: <Clock />, title: "Timely Delivery" },
    { icon: <Star />, title: "Custom Solutions" },
    { icon: <Building2 />, title: "Corporate Ready" },
  ];

  return (
    <Section className="bg-slate-100">
      <h2 className="section-title mb-10">Why Choose Us</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl bg-white p-6 text-center shadow"
          >
            <div className="mx-auto mb-3 inline-flex rounded-full bg-red-100 p-3 text-red-700">
              {p.icon}
            </div>
            <p className="font-semibold">{p.title}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- CLIENTS ---------------- */
function ClientsSection() {
  const clients = ["Corporate", "NGOs", "SMEs", "Events & Promotions"];

  return (
    <Section>
      <h2 className="section-title mb-8">Industries Served</h2>
      <div className="flex flex-wrap gap-4">
        {clients.map((c, i) => (
          <span
            key={i}
            className="rounded-full bg-red-50 px-6 py-3 font-medium text-red-700"
          >
            {c}
          </span>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- CTA ---------------- */
function CTASection() {
  return (
    <section className="bg-red-800 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold"
        >
          Ready to Elevate Your Brand?
        </motion.h2>
        <p className="mt-4 text-red-100">
          Partner with Immdebb Limited for premium branding and printing
          solutions.
        </p>
        <button className="mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-red-800 shadow-lg hover:bg-red-50 transition">
          Contact Us
        </button>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-semibold text-white">Immdebb Limited</h3>
          <p className="mt-3 text-sm">
            Corporate branding, printing, souvenirs, and utilities you can
            trust.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="grid">
          <h4 className="font-semibold text-white">Contact</h4>
          <a href="mailto: info@Immdebb.com" className="mt-3 text-sm">
            info@Immdebb.com
          </a>
          <a href="tel:+2348029017001" className="text-sm">
            +2348029017001
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm">
        © {new Date().getFullYear()} Immdebb Limited. All rights reserved.
      </div>
    </footer>
  );
}

/* ---------------- UTIL ---------------- */
function Section({ children, className = "" }) {
  return (
    <section className={`mx-auto max-w-7xl px-6 py-20 ${className}`}>
      {children}
    </section>
  );
}
