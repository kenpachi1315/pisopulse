export const productConfig = {
  name: "PisoPulse",
  tagline: "Smarter PisoNet Management. Simplified.",
  description:
    "A centralized coin-operated timer and management system designed for PisoNet businesses, internet cafés, and computer rental shops.",
  websiteUrl: import.meta.env.VITE_SITE_URL ?? "",
  githubRepository: import.meta.env.VITE_RELEASE_REPOSITORY ?? "",
  contact: {
    email: import.meta.env.VITE_SUPPORT_EMAIL ?? "",
    facebook: import.meta.env.VITE_FACEBOOK_URL ?? "",
    messenger: import.meta.env.VITE_MESSENGER_URL ?? "",
    githubIssues: import.meta.env.VITE_GITHUB_ISSUES_URL ?? "",
  },
  pricing: {
    status: "Pricing Coming Soon",
    freeEdition: "Edition details and workstation limits are being confirmed.",
    licensedEdition: "Licensing options and included capabilities will be published with verified product details.",
    currency: "PHP",
  },
} as const;

export const features = [
  {
    icon: "coins",
    title: "Centralized coinslot",
    detail:
      "The supplied client UI shows a shared-slot notice, current reservation, and a wait message. The matching server-side behavior must be confirmed against a released build.",
    status: "Client UI shown",
  },
  {
    icon: "activity",
    title: "Workstation awareness",
    detail:
      "The admin interface includes connected and offline PCs, active session counts, coin-credit totals, and coin-acceptor status.",
    status: "Admin UI shown",
  },
  {
    icon: "lock",
    title: "Session & shutdown controls",
    detail:
      "The admin settings expose a shutdown countdown and coin-insertion timeout. Exact client lock and shutdown behavior should be checked in the current release.",
    status: "Admin UI shown",
  },
  {
    icon: "refresh",
    title: "Reservation recovery",
    detail:
      "The supplied front ends do not verify automatic stale-reservation recovery. The website demo simulates that scenario only.",
    status: "Not verified",
  },
  {
    icon: "settings",
    title: "Remote administration",
    detail:
      "The admin UI shows workstation Spectate and a ten-minute remote-control action. Its server-side behavior and access requirements need release-level verification.",
    status: "Admin UI shown",
  },
  {
    icon: "chart",
    title: "Members & shop reports",
    detail:
      "The admin UI includes member points and coin-credit history, coin rates, transaction views, and overall, per-PC, and per-member sales reports. VIP tiers and rewards are unconfirmed.",
    status: "Admin UI shown",
  },
  {
    icon: "download",
    title: "Server & client updates",
    detail:
      "The admin UI exposes Server OTA and Client Updates, including client build version and checksum fields. No public installer release repository is configured yet.",
    status: "Admin UI shown",
  },
] as const;

export const setupSteps = [
  {
    title: "Install the server",
    description: "Set up PisoPulse Server on a Windows computer in the shop. Exact requirements will be published in the verified setup guide.",
    icon: "server",
  },
  {
    title: "Connect workstations",
    description: "Install and register PisoPulse clients on the shop PCs using the instructions for the current release.",
    icon: "computers",
  },
  {
    title: "Configure the coinslot",
    description: "Connect supported coinslot hardware and configure the shop’s coin settings after checking the compatibility guide.",
    icon: "coins",
  },
  {
    title: "Start a session",
    description: "Customers use the workstation flow supported by the installed build. The demo below shows the shared-slot concept only.",
    icon: "play",
  },
] as const;

export const faqItems = [
  {
    question: "What is PisoPulse?",
    answer:
      "PisoPulse is a centralized coin-operated timer and management system for PisoNet businesses, internet cafés, and computer rental shops.",
  },
  {
    question: "How does the centralized coinslot work?",
    answer:
      "The product is designed to coordinate a shared coin acceptor from a central server. The interactive example on this site is an isolated simulation, not a connection to PisoPulse software or hardware.",
  },
  {
    question: "Can multiple PCs share one coinslot?",
    answer:
      "The simulation demonstrates one active reservation at a time. Confirm the supported wiring and reservation behavior in the documentation for the release you install.",
  },
  {
    question: "What happens if a PC shuts down while using the coinslot?",
    answer:
      "The admin UI has a shutdown countdown setting, but the supplied files do not verify what the server does to a coinslot reservation after shutdown. The demo simulates stale-reservation recovery only.",
  },
  {
    question: "Does PisoPulse need an internet connection?",
    answer:
      "Network and offline requirements have not yet been confirmed. Check the system requirements supplied with the specific release before installing.",
  },
  {
    question: "How many computers can I connect?",
    answer:
      "Workstation limits depend on the edition and license. Final limits will be published with the pricing and licensing details.",
  },
  {
    question: "Is PisoPulse free?",
    answer:
      "Edition availability and included features are still being confirmed. Pricing information will be published when finalized.",
  },
  {
    question: "Does PisoPulse include VIP membership or rewards?",
    answer:
      "The admin interface shows member accounts, points, and coin-credit history. VIP tiers, points earning rules, and redemption behavior are not confirmed in the supplied files.",
  },
  {
    question: "How do I activate a license?",
    answer:
      "License activation instructions are coming soon. No activation method or licensing key is provided by this website.",
  },
  {
    question: "Can I manage the system remotely?",
    answer:
      "Remote management availability has not been verified for a public release. Check the release notes for confirmed capabilities.",
  },
  {
    question: "How do I update the software?",
    answer:
      "Use only instructions and installers linked from an official release. Update behavior and cadence will be documented once confirmed.",
  },
] as const;

export const documentationTopics = [
  { id: "getting-started", title: "Getting started", file: "getting-started.md", group: "Getting Started" },
  { id: "coinslot-setup", title: "Coinslot setup", file: "coinslot-setup.md", group: "Coinslot Setup" },
  { id: "administration", title: "Administration", file: "administration.md", group: "Administration" },
  { id: "licensing", title: "Licensing", file: "licensing.md", group: "Licensing" },
  { id: "troubleshooting", title: "Troubleshooting", file: "troubleshooting.md", group: "Troubleshooting" },
] as const;

export const screenshotTopics = [
  "Admin Dashboard",
  "Workstation Monitoring",
  "Insert Coin Screen",
  "Coinslot Reservation Notice",
  "Client Maintenance",
  "Sales Reports",
  "Membership Management",
] as const;
