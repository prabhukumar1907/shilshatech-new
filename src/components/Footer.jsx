import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Code2,
  Building2,
} from "lucide-react";

import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitterX, BsLinkedin } from "react-icons/bs";
import logo from "../assets/shilshalogofinal.webp";

export default function Footer() {
  const services = [
    {
      label: "AI & RPA Solutions",
      url: "/services/ai-rpa-solutions",
    },
    {
      label: "Mobile App Development",
      url: "/services/mobile-app-development",
    },
    {
      label: "Web Applications",
      url: "/services/web-application-development",
    },
    {
      label: "QA & Automation",
      url: "/services/qa-automation",
    },
    {
      label: "Application Support",
      url: "/services/application-support",
    },
  ];

  const companyLinks = [
    {
      label: "About Us",
      url: "/about-us",
    },
    {
      label: "Careers",
      url: "/careers",
    },
    {
      label: "Our Team",
      url: "/team",
    },
    {
      label: "Blogs",
      url: "/blogs",
    },
    {
      label: "Contact Us",
      url: "/contact-us",
    },
    // {
    //   label: "Case Studies",
    //   url: "/case-studies",
    // },
  ];

  const developers = [
    {
      name: "ReactJS Developers",
      path: "/hire-developers/react-developer",
    },
    {
      name: "Node.js Developers",
      path: "/hire-developers/nodejs-developer",
    },
    {
      name: "Full Stack Experts",
      path: "/hire-developers/full-stack-developer",
    },
    {
      name: "Mobile App Engineers",
      path: "/hire-developers/mobile-app-developer",
    },
    {
      name: "AI & ML Specialists",
      path: "/hire-developers/ai-ml-developer",
    },
  ];

  return (
    <footer className="relative overflow-hidden font-sans text-slate-700 transition-colors duration-500 dark:text-slate-200">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#276ea5]/5 via-white to-[#447bbb]/5 dark:from-[#060b13] dark:via-[#0a111f] dark:to-[#060b13]" />

      {/* Animated Gradient Orbs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-gradient-to-br from-[#276ea5]/20 to-[#447bbb]/20 blur-3xl dark:from-[#60a5fa]/15 dark:to-[#7eb2f0]/15" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-tl from-[#447bbb]/20 to-[#276ea5]/20 blur-3xl dark:from-[#7eb2f0]/15 dark:to-[#60a5fa]/15" />

      {/* Subtle Grid Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[radial-gradient(#276ea5_1px,transparent_1px)] bg-[length:24px_24px] dark:opacity-[0.08] dark:bg-[radial-gradient(#60a5fa_1px,transparent_1px)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="relative grid grid-cols-1 gap-8 border-b border-slate-200/60 pb-10 dark:border-slate-800/60 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Middle Gradient Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#276ea5]/3 to-transparent dark:via-[#60a5fa]/3" />
          {/* Brand Section */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-3">
            <Link to="/" className="inline-block">
              <div className="relative">
                <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-[#276ea5] to-[#447bbb] opacity-20 blur dark:from-[#60a5fa] dark:to-[#7eb2f0]" />
                <img
                  src={logo}
                  alt="Shilsha Technologies"
                  width={160}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="relative h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Part of ATS USA,{" "}
              <strong className="font-semibold bg-gradient-to-r from-[#276ea5] to-[#447bbb] bg-clip-text text-transparent dark:from-[#60a5fa] dark:to-[#7eb2f0]">
                Shilsha Technologies
              </strong>{" "}
              delivers enterprise software engineering, AI, RPA, Mobile App
              development, Web applications, and automated QA services.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                {
                  icon: FaFacebook,
                  href: "https://www.facebook.com/shilshatechnologies",
                  label: "Facebook",
                  color: "#1877F2",
                },
                {
                  icon: BsInstagram,
                  href: "https://www.instagram.com/shilsha_technologies",
                  label: "Instagram",
                  color: "#E4405F",
                },
                {
                  icon: BsLinkedin,
                  href: "https://www.linkedin.com/company/shilsha-technologies",
                  label: "LinkedIn",
                  color: "#0A66C2",
                },
                {
                  icon: BsTwitterX,
                  href: "https://twitter.com/shilshatech",
                  label: "Twitter",
                  color: "#000000",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-102 hover:shadow-xl dark:bg-slate-800/80 dark:shadow-black/20"
                  style={{ '--brand-color': item.color }}
                >
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundColor: item.color }}
                  />
                  <item.icon
                    size={16}
                    className="relative z-10 text-[#276ea5] transition-all duration-300 group-hover:scale-102 group-hover:text-white dark:text-[#60a5fa]"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} className="text-[#276ea5] dark:text-[#60a5fa]" />
              <span className="bg-gradient-to-r from-[#276ea5] to-[#447bbb] bg-clip-text text-transparent dark:from-[#60a5fa] dark:to-[#7eb2f0]">
                Services
              </span>
            </h4>

            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {services.map((item) => (
                <li key={item.url}>
                  <FooterLink to={item.url} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Hire Developers Column */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <Code2 size={14} className="text-[#276ea5] dark:text-[#60a5fa]" />
              <span className="bg-gradient-to-r from-[#276ea5] to-[#447bbb] bg-clip-text text-transparent dark:from-[#60a5fa] dark:to-[#7eb2f0]">
                Hire Developers
              </span>
            </h4>

            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {developers.map((item) => (
                <li key={item.path}>
                  <FooterLink to={item.path} label={item.name} />
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <Building2 size={14} className="text-[#276ea5] dark:text-[#60a5fa]" />
              <span className="bg-gradient-to-r from-[#276ea5] to-[#447bbb] bg-clip-text text-transparent dark:from-[#60a5fa] dark:to-[#7eb2f0]">
                Company
              </span>
            </h4>

            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {companyLinks.map((item) => (
                <li key={item.url}>
                  <FooterLink to={item.url} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <Mail size={14} className="text-[#276ea5] dark:text-[#60a5fa]" />
              <span className="bg-gradient-to-r from-[#276ea5] to-[#447bbb] bg-clip-text text-transparent dark:from-[#60a5fa] dark:to-[#7eb2f0]">
                Contact Us
              </span>
            </h4>

            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-md dark:bg-slate-800/80 dark:shadow-black/20">
                  <MapPin size={16} className="text-[#276ea5] dark:text-[#60a5fa]" />
                </div>
                <address className="not-italic text-xs leading-relaxed sm:text-sm">
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    Shilsha Technologies
                  </strong>
                  <br />
                  iThum Tower, Sector 62, Noida
                  <br />
                  Uttar Pradesh 201301, INDIA
                </address>
              </div>

              {/* Phone */}
              <a
                href="tel:+919266300671"
                className="group flex items-center gap-3 transition-all duration-300 hover:translate-x-1"
              >
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-lg dark:bg-slate-800/80 dark:shadow-black/20">
                  <Phone size={16} className="text-[#276ea5] dark:text-[#60a5fa]" />
                </div>
                <span className="font-medium transition-colors group-hover:text-[#276ea5] dark:group-hover:text-[#60a5fa]">
                  +91 - 926 - 630 - 0671
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:info@shilshatech.com"
                className="group flex items-center gap-3 transition-all duration-300 hover:translate-x-1"
              >
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-lg dark:bg-slate-800/80 dark:shadow-black/20">
                  <Mail size={16} className="text-[#276ea5] dark:text-[#60a5fa]" />
                </div>
                <span className="font-medium transition-colors group-hover:text-[#276ea5] dark:group-hover:text-[#60a5fa]">
                  info@shilshatech.com
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Gradient Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#276ea5]/50 to-transparent dark:via-[#60a5fa]/50" />

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-4 pt-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Shilsha Technologies. All rights
            reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="relative transition-colors hover:text-[#276ea5] dark:hover:text-[#60a5fa]"
            >
              Privacy Policy
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#276ea5] to-[#447bbb] transition-all duration-300 hover:w-full dark:from-[#60a5fa] dark:to-[#7eb2f0]" />
            </Link>

            <span className="text-slate-300 dark:text-slate-700">|</span>

            <Link
              to="/terms-and-conditions"
              className="relative transition-colors hover:text-[#276ea5] dark:hover:text-[#60a5fa]"
            >
              Terms & Conditions
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#276ea5] to-[#447bbb] transition-all duration-300 hover:w-full dark:from-[#60a5fa] dark:to-[#7eb2f0]" />
            </Link>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="mt-6 rounded-xl bg-gradient-to-br from-[#276ea5]/5 to-[#447bbb]/5 p-3 dark:from-[#60a5fa]/5 dark:to-[#7eb2f0]/5">
          <div className="flex items-start gap-3">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#276ea5] dark:text-[#60a5fa]" />
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <strong className="font-medium bg-gradient-to-r from-[#276ea5] to-[#447bbb] bg-clip-text text-transparent dark:from-[#60a5fa] dark:to-[#7eb2f0]">
                Legal & Trademark Notice:
              </strong>{" "}
              All client logos, partner emblems, and third-party award images
              displayed in our Client Sliders and Awards section belong to their
              respective registered trademark owners. Shilsha Technologies
              displays these assets solely for portfolio presentation, case
              study illustration, and historical verification purposes under
              fair usage practices. No implicit endorsement or direct
              sponsorship is claimed unless explicitly specified.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, label }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-2 text-sm text-slate-600 transition-all duration-300 hover:translate-x-1 dark:text-slate-400"
    >
      <span className="transition-colors duration-300 group-hover:text-[#276ea5] dark:group-hover:text-[#60a5fa]">
        {label}
      </span>
      <ArrowUpRight
        size={14}
        className="opacity-0 text-[#276ea5] transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 dark:text-[#60a5fa]"
      />
    </Link>
  );
}
