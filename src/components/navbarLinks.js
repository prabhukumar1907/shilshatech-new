// Shared source of truth for the public site navbar links and their
// admin-controlled visibility. The admin "NavLink Management" page edits this
// state; the public Navbar renders only the links enabled here. Every link is
// enabled by default, so nothing disappears until an admin hides it.

const STORAGE_KEY = "navbar_links_visibility";

export const NAVBAR_LINKS = [
  { id: "home", label: "Home", href: "/" },
  { id: "services", label: "Services", href: "/services" },
  { id: "hire-developers", label: "Hire Developers", href: "/hire-developers" },
  { id: "technologies", label: "Technologies", href: null },
  { id: "careers", label: "Careers", href: "/careers" },
  { id: "blogs", label: "Blogs", href: "/blogs" },
  { id: "about-us", label: "About us", href: "/about-us" },
  { id: "contact-us", label: "Contact us", href: "/contact-us" },
  { id: "quote-cta", label: "Get a Quote (CTA)", href: "/contact-us" },
];

export const getNavbarVisibility = () => {
  const visibility = {};
  NAVBAR_LINKS.forEach((link) => {
    visibility[link.id] = true;
  });
  if (typeof window === "undefined") return visibility;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    NAVBAR_LINKS.forEach((link) => {
      if (typeof saved[link.id] === "boolean") {
        visibility[link.id] = saved[link.id];
      }
    });
  } catch {
    // Ignore corrupted storage and keep defaults.
  }
  return visibility;
};

export const setNavbarVisibility = (visibility) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(visibility));
  } catch {
    // Ignore storage failures (private mode, quota).
  }
};
