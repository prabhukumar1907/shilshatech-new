import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
  Sparkles,
  Code2,
  Cpu,
  Globe,
  Database,
  LifeBuoy,
  ShieldCheck,
  Palette,
  Megaphone,
  Smartphone,
  TabletSmartphone,
  Star,
  PieChart,
  MessageCircle,
  TrendingUp,
  Users,
  Server,
  Layers,
  Zap,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { getPublicNavLinks } from "../publicApi";

import logo from "../assets/shilshalogofinal.webp";
import { useTheme } from "../context/ThemeContext";

const createLazyIcon = (loadIcon) => lazy(loadIcon);

const SiReact = createLazyIcon(() =>
  import("react-icons/si").then(({ SiReact }) => ({ default: SiReact })),
);
const SiAngular = createLazyIcon(() =>
  import("react-icons/si").then(({ SiAngular }) => ({ default: SiAngular })),
);
const SiVuedotjs = createLazyIcon(() =>
  import("react-icons/si").then(({ SiVuedotjs }) => ({ default: SiVuedotjs })),
);
const SiNextdotjs = createLazyIcon(() =>
  import("react-icons/si").then(({ SiNextdotjs }) => ({
    default: SiNextdotjs,
  })),
);
const SiOpenjdk = createLazyIcon(() =>
  import("react-icons/si").then(({ SiOpenjdk }) => ({ default: SiOpenjdk })),
);
const SiNodedotjs = createLazyIcon(() =>
  import("react-icons/si").then(({ SiNodedotjs }) => ({
    default: SiNodedotjs,
  })),
);
const SiDotnet = createLazyIcon(() =>
  import("react-icons/si").then(({ SiDotnet }) => ({ default: SiDotnet })),
);
const SiPython = createLazyIcon(() =>
  import("react-icons/si").then(({ SiPython }) => ({ default: SiPython })),
);
const SiLaravel = createLazyIcon(() =>
  import("react-icons/si").then(({ SiLaravel }) => ({ default: SiLaravel })),
);
const SiSpringboot = createLazyIcon(() =>
  import("react-icons/si").then(({ SiSpringboot }) => ({ default: SiSpringboot })),
);
const SiFlutter = createLazyIcon(() =>
  import("react-icons/si").then(({ SiFlutter }) => ({ default: SiFlutter })),
);
const SiIos = createLazyIcon(() =>
  import("react-icons/si").then(({ SiIos }) => ({ default: SiIos })),
);
const SiAndroid = createLazyIcon(() =>
  import("react-icons/si").then(({ SiAndroid }) => ({ default: SiAndroid })),
);
const SiGooglecloud = createLazyIcon(() =>
  import("react-icons/si").then(({ SiGooglecloud }) => ({
    default: SiGooglecloud,
  })),
);
const SiDocker = createLazyIcon(() =>
  import("react-icons/si").then(({ SiDocker }) => ({ default: SiDocker })),
);
const SiKubernetes = createLazyIcon(() =>
  import("react-icons/si").then(({ SiKubernetes }) => ({
    default: SiKubernetes,
  })),
);
const SiJenkins = createLazyIcon(() =>
  import("react-icons/si").then(({ SiJenkins }) => ({ default: SiJenkins })),
);
const SiMysql = createLazyIcon(() =>
  import("react-icons/si").then(({ SiMysql }) => ({ default: SiMysql })),
);
const SiMongodb = createLazyIcon(() =>
  import("react-icons/si").then(({ SiMongodb }) => ({ default: SiMongodb })),
);
const SiPostgresql = createLazyIcon(() =>
  import("react-icons/si").then(({ SiPostgresql }) => ({
    default: SiPostgresql,
  })),
);
const SiSelenium = createLazyIcon(() =>
  import("react-icons/si").then(({ SiSelenium }) => ({ default: SiSelenium })),
);
const VscChecklist = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscChecklist }) => ({
    default: VscChecklist,
  })),
);
const VscTools = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscTools }) => ({ default: VscTools })),
);
const VscBeaker = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscBeaker }) => ({ default: VscBeaker })),
);
const VscSymbolInterface = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscSymbolInterface }) => ({
    default: VscSymbolInterface,
  })),
);
const VscColorMode = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscColorMode }) => ({
    default: VscColorMode,
  })),
);
const VscWindow = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscWindow }) => ({ default: VscWindow })),
);
const VscDeviceMobile = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscDeviceMobile }) => ({
    default: VscDeviceMobile,
  })),
);
const VscPackage = createLazyIcon(() =>
  import("react-icons/vsc").then(({ VscPackage }) => ({ default: VscPackage })),
);
const FaAws = createLazyIcon(() =>
  import("react-icons/fa6").then(({ FaAws }) => ({ default: FaAws })),
);
const TbBrandReactNative = createLazyIcon(() =>
  import("react-icons/tb").then(({ TbBrandReactNative }) => ({
    default: TbBrandReactNative,
  })),
);
const TbBrandXamarin = createLazyIcon(() =>
  import("react-icons/tb").then(({ TbBrandXamarin }) => ({
    default: TbBrandXamarin,
  })),
);
const TbBrandAzure = createLazyIcon(() =>
  import("react-icons/tb").then(({ TbBrandAzure }) => ({
    default: TbBrandAzure,
  })),
);

const DeferredIcon = ({ children }) => (
  <Suspense
    fallback={
      <span aria-hidden="true" className="inline-block h-4 w-4 shrink-0" />
    }
  >
    {children}
  </Suspense>
);

const theme = {
  primary: "#286b94",
  secondary: "#1e3a8a",
  glow: "#6ea1ff",
};

const services = [
  {
    label: "AI Development",
    href: "/ai-development",
    desc: "Custom end-to-end AI models",
    icon: <Cpu className="shrink-0 text-blue-500" size={16} />,
  },
  {
    label: "AI Consulting",
    href: "/ai-consulting-company",
    desc: "Strategy & roadmap planning",
    icon: <Sparkles className="shrink-0 text-purple-500" size={16} />,
  },
  {
    label: "Generative AI",
    href: "/generative-ai",
    desc: "LLMs & synthetic media",
    icon: <Layers className="shrink-0 text-cyan-500" size={16} />,
  },
  {
    label: "Model Training",
    href: "/ai-model-training",
    desc: "Fine-tuning & optimization",
    icon: <Server className="shrink-0 text-green-600" size={16} />,
  },
  {
    label: "Natural Language Processing",
    href: "/natural-language-processing",
    desc: "Text & speech analytics",
    icon: <MessageCircle className="shrink-0 text-indigo-500" size={16} />,
  },
  {
    label: "LLM Development",
    href: "/llm-development",
    desc: "Enterprise AI integrations",
    icon: <BrainCircuit className="shrink-0 text-cyan-600" size={16} />,
  },
  {
    label: "Web Application Development",
    href: "/services/web-application-development",
    desc: "Custom web apps, SaaS & portals",
    icon: <Globe className="shrink-0 text-sky-600" size={16} />,
  },
  {
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
    desc: "Native iOS, Android & cross-platform",
    icon: <TabletSmartphone className="shrink-0 text-indigo-500" size={16} />,
  },
  {
    label: "Custom Software Development",
    href: "/services/custom-software-development",
    desc: "Software tailored to your workflows",
    icon: <Code2 className="shrink-0 text-blue-600" size={16} />,
  },
  {
    label: "AI & RPA Solutions",
    href: "/services/ai-rpa-solutions",
    desc: "Intelligent business process automation",
    icon: <Cpu className="shrink-0 text-purple-500" size={16} />,
  },
  {
    label: "Application Support",
    href: "/services/application-support",
    desc: "Maintenance, updates & issue resolution",
    icon: <LifeBuoy className="shrink-0 text-green-600" size={16} />,
  },
  {
    label: "QA & Test Automation",
    href: "/services/qa-automation",
    desc: "Reliable releases through software testing",
    icon: <ShieldCheck className="shrink-0 text-emerald-500" size={16} />,
  },
];

const hireDevelopers = [
  {
    label: "Full Stack Developer",
    href: "/hire-developers/full-stack-developer",
    desc: "End-to-end web architecture & scalable solutions",
    icon: <Code2 className="shrink-0 text-blue-500" size={16} />,
  },
  {
    label: "AI/ML Developer",
    href: "/hire-developers/ai-ml-developer",
    desc: "Expert neural networks & predictive models",
    icon: <Cpu className="shrink-0 text-purple-500" size={16} />,
  },
  {
    label: "React Developer",
    href: "/hire-developers/react-developer",
    desc: "Dynamic, high-performance UI components",
    icon: <SiReact className="shrink-0 text-cyan-500" size={16} />,
  },
  {
    label: "Node.js Developer",
    href: "/hire-developers/nodejs-developer",
    desc: "Fast, scalable backend & microservices",
    icon: <SiNodedotjs className="shrink-0 text-green-600" size={16} />,
  },
  {
    label: "Mobile App Developer",
    href: "/hire-developers/mobile-app-developer",
    desc: "Native & cross-platform iOS/Android apps",
    icon: <Smartphone className="shrink-0 text-indigo-500" size={16} />,
  },
  {
    label: "Flutter Developer",
    href: "/flutter-development-company-in-india",
    desc: "Cross-platform apps built with Flutter and Dart",
    icon: <SiFlutter className="shrink-0 text-blue-400" size={16} />,
  },
  {
    label: "Laravel Developer",
    href: "/laravel-development-company",
    desc: "PHP web apps and APIs built with Laravel",
    icon: <SiLaravel className="shrink-0 text-red-500" size={16} />,
  },
  {
    label: "Python Developer",
    href: "/hire-developers/python-developer",
    desc: "Robust scripting, data analytics & APIs",
    icon: <SiPython className="shrink-0 text-[#3D79AA]" size={16} />,
  },
  {
    label: "DevOps Engineer",
    href: "/hire-developers/devops-engineer",
    desc: "CI/CD pipelines, cloud infrastructure & automation",
    icon: <FaAws className="shrink-0 text-amber-500" size={16} />,
  },
  {
    label: "MERN Stack Developer",
    href: "/hire-developers/mern-stack-developer",
    desc: "MongoDB, Express, React, Node full-stack apps",
    icon: <SiMongodb className="shrink-0 text-emerald-600" size={16} />,
  },
  {
    label: "MEAN Stack Developer",
    href: "/hire-developers/mean-stack-developer",
    desc: "MongoDB, Express, Angular, Node solutions",
    icon: <SiAngular className="shrink-0 text-red-600" size={16} />,
  },
  {
    label: ".NET Developer",
    href: "/hire-developers/dotnet-developer",
    desc: "Enterprise web apps using C# and .NET Core",
    icon: <SiDotnet className="shrink-0 text-purple-600" size={16} />,
  },
  {
    label: "Frontend Developer",
    href: "/hire-developers/frontend-developer",
    desc: "Stunning, responsive UI/UX web interfaces",
    icon: <Globe className="shrink-0 text-cyan-600" size={16} />,
  },
  {
    label: "Backend Developer",
    href: "/hire-developers/backend-developer",
    desc: "Secure databases, APIs, and server architecture",
    icon: <Server className="shrink-0 text-blue-500" size={16} />,
  },
];

const technologies = [
  {
    category: "Frontend",
    icon: Globe,
    iconColor: "text-cyan-500",
    items: [
      {
        label: "ReactJS",
        to: "/technologies/react-js",
        icon: <SiReact className="shrink-0 text-cyan-500" size={15} />,
      },
      {
        label: "Angular",
        to: "/technologies/angular",
        icon: <SiAngular className="shrink-0 text-red-600" size={15} />,
      },
      {
        label: "Vue.js",
        to: "/technologies/vue-js",
        icon: <SiVuedotjs className="shrink-0 text-emerald-500" size={15} />,
      },
      {
        label: "Next.js",
        to: "/technologies/next-js",
        icon: (
          <SiNextdotjs
            className="shrink-0 text-slate-900 dark:text-white"
            size={15}
          />
        ),
      },
      {
        label: "Svelte",
        to: "/technologies/svelte",
        icon: <Zap className="shrink-0 text-orange-500" size={15} />,
      },
    ],
  },

  {
    category: "Backend",
    icon: Code2,
    iconColor: "text-blue-600",
    items: [
      {
        label: "Java",
        to: "/technologies/java-development-services",
        icon: <SiOpenjdk className="shrink-0 text-red-500" size={15} />,
      },
      {
        label: "Node JS",
        to: "/technologies/nodejs-development-services",
        icon: <SiNodedotjs className="shrink-0 text-green-600" size={15} />,
      },
      {
        label: ".NET",
        to: "/technologies/dot-net-development-company",
        icon: <SiDotnet className="shrink-0 text-purple-600" size={15} />,
      },
      {
        label: "Python",
        to: "/technologies/python-development-company",
        icon: <SiPython className="shrink-0 text-blue-500" size={15} />,
      },
      {
        label: "Laravel",
        to: "/technologies/laravel-development-company",
        icon: <SiLaravel className="shrink-0 text-red-500" size={15} />,
      },
      {
        label: "Spring Boot",
        to: "/technologies/spring-boot",
        icon: <SiSpringboot className="shrink-0 text-green-600" size={15} />,
      },
    ],
  },

  {
    category: "Mobile",
    icon: Smartphone,
    iconColor: "text-indigo-500",
    items: [
      {
        label: "React Native",
        to: "/technologies/react-native-app-development",
        icon: (
          <TbBrandReactNative className="shrink-0 text-cyan-500" size={15} />
        ),
      },
      {
        label: "Flutter",
        to: "/technologies/flutter-development-company",
        icon: <SiFlutter className="shrink-0 text-blue-400" size={15} />,
      },
      {
        label: "Xamarin",
        to: "/technologies/xamarin-app-development-company",
        icon: <TbBrandXamarin className="shrink-0 text-blue-600" size={15} />,
      },
      {
        label: "iOS",
        to: "/technologies/ios-app-development-company",
        icon: (
          <SiIos
            className="shrink-0 text-slate-700 dark:text-slate-300"
            size={15}
          />
        ),
      },
      {
        label: "Android",
        to: "/technologies/android-app-development-company",
        icon: <SiAndroid className="shrink-0 text-green-500" size={15} />,
      },
    ],
  },

  {
    category: "Cloud",
    icon: Cpu,
    iconColor: "text-purple-500",
    items: [
      {
        label: "AWS Services",
        to: "/technologies/aws-services",
        icon: <FaAws className="shrink-0 text-amber-500" size={15} />,
      },
      {
        label: "GCP Services",
        to: "/technologies/gcp-services",
        icon: <SiGooglecloud className="shrink-0 text-blue-500" size={15} />,
      },
      {
        label: "Microsoft Azure",
        to: "/technologies/azure-services",
        icon: <TbBrandAzure className="shrink-0 text-blue-600" size={15} />,
      },
      {
        label: "Docker",
        to: "/technologies/docker",
        icon: <SiDocker className="shrink-0 text-blue-500" size={15} />,
      },
      {
        label: "Kubernetes",
        to: "/technologies/kubernetes",
        icon: <SiKubernetes className="shrink-0 text-blue-600" size={15} />,
      },
      {
        label: "Jenkins",
        to: "/technologies/jenkins",
        icon: <SiJenkins className="shrink-0 text-red-500" size={15} />,
      },
    ],
  },

  {
    category: "Database",
    icon: Database,
    iconColor: "text-emerald-600",
    items: [
      {
        label: "MySQL",
        to: "/technologies/mysql-database-development-services-company",
        icon: <SiMysql className="shrink-0 text-blue-600" size={15} />,
      },
      {
        label: "MongoDB",
        to: "/technologies/mongodb-development-services-company",
        icon: <SiMongodb className="shrink-0 text-green-600" size={15} />,
      },
      {
        label: "PostgresSQL",
        to: "/technologies/postgresql-development-services",
        icon: <SiPostgresql className="shrink-0 text-indigo-500" size={15} />,
      },
      {
        label: "Redis",
        to: "/technologies/redis",
        icon: <Zap className="shrink-0 text-red-600" size={15} />,
      },
      {
        label: "SQL Server",
        to: "/technologies/sql-server",
        icon: <Server className="shrink-0 text-blue-500" size={15} />,
      },
    ],
  },

  {
    category: "QA & Testing",
    icon: ShieldCheck,
    iconColor: "text-emerald-500",
    items: [
      {
        label: "QA & Automation",
        to: "/technologies/qa-automation",
        icon: <VscChecklist className="shrink-0 text-blue-500" size={15} />,
      },
      {
        label: "Manual Testing",
        to: "/technologies/manual-testing",
        icon: <VscTools className="shrink-0 text-amber-500" size={15} />,
      },
      {
        label: "Automation Testing",
        to: "/technologies/automation-testing",
        icon: <VscBeaker className="shrink-0 text-emerald-500" size={15} />,
      },
      {
        label: "Selenium",
        to: "/technologies/selenium",
        icon: <SiSelenium className="shrink-0 text-green-600" size={15} />,
      },
    ],
  },

  {
    category: "Design",
    icon: Palette,
    iconColor: "text-pink-500",
    items: [
      {
        label: "UI/UX Design",
        to: "/technologies/ui-ux-design",
        icon: (
          <VscSymbolInterface className="shrink-0 text-pink-500" size={15} />
        ),
      },
      {
        label: "Graphic Design",
        to: "/technologies/graphic-design",
        icon: <VscColorMode className="shrink-0 text-purple-500" size={15} />,
      },
      {
        label: "Web Design",
        to: "/technologies/web-design",
        icon: <VscWindow className="shrink-0 text-blue-500" size={15} />,
      },
      {
        label: "Mobile App Design",
        to: "/technologies/mobile-app-design",
        icon: <VscDeviceMobile className="shrink-0 text-cyan-500" size={15} />,
      },
      {
        label: "Product Design",
        to: "/technologies/product-design",
        icon: <VscPackage className="shrink-0 text-amber-500" size={15} />,
      },
    ],
  },

  {
    category: "Digital Marketing",
    icon: Megaphone,
    iconColor: "text-orange-500",
    items: [
      {
        label: "SEO Services",
        to: "/technologies/best-seo-services",
        icon: <TrendingUp className="shrink-0 text-blue-600" size={15} />,
      },
      {
        label: "SMO Services",
        to: "/technologies/smo-services-company",
        icon: <MessageCircle className="shrink-0 text-pink-600" size={15} />,
      },
      {
        label: "PPC Campaigns",
        to: "/technologies/ppc-services",
        icon: <PieChart className="shrink-0 text-emerald-600" size={15} />,
      },
      {
        label: "ORM Services",
        to: "/technologies/best-orm-services",
        icon: <Star className="shrink-0 text-indigo-600" size={15} />,
      },
    ],
  },
];

const NavLink = ({ to, children, onClick }) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="group relative cursor-pointer rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:text-[#1e3a8a] dark:text-slate-200 dark:hover:text-white"
    >
      <span className="relative">
        {children}
        <span
          className="absolute -bottom-0.75 left-0 h-0.5 w-0 rounded-full transition-all duration-300 group-hover:w-full"
          style={{
            background: `linear-gradient(90deg, ${theme.primary}, ${theme.glow})`,
          }}
        />
      </span>
    </Link>
  );
};

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(null);

  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileHireOpen, setMobileHireOpen] = useState(false);
  const [mobileTechOpen, setMobileTechOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const [navLinks, setNavLinks] = useState([]);

  const isNavLinkVisible = (id) => {
    // Match by label (case-insensitive) or by a mapping of common IDs
    const idToLabelMap = {
      "home": "Home",
      "services": "Services",
      "hire-developers": "Hire Developers",
      "technologies": "Technologies",
      "careers": "Careers",
      "blogs": "Blogs",
      "about-us": "About us",
      "contact-us": "Contact us",
      "portfolio": "Portfolio",
      "portfolios": "Portfolio",
    };

    const targetLabel = idToLabelMap[id] || id;
    const link = navLinks.find(l => l.label.toLowerCase() === targetLabel.toLowerCase());
    return link ? link.isActive : true;
  };

  // Check if Portfolio is a dynamic link (from API) or should be handled specially
  const portfolioInApi = navLinks.find(l => l.label.toLowerCase() === "portfolio");

  // Get dynamic nav links from API that aren't in the hardcoded list
  const dynamicNavLinks = navLinks.filter(link => {
    if (!link.isActive) return false;
    const hardcodedLabels = ["Home", "Services", "Hire Developers", "Technologies", "Careers", "Blogs", "About us", "Contact us", "Get a Quote", "Get a Quote (CTA)", "Portfolio"];
    return !hardcodedLabels.includes(link.label) && link.category === "main";
  }).sort((a, b) => a.order - b.order);

  // Check if Get a Quote CTA should be visible based on API
  const showQuoteCTA = navLinks.some(link =>
    link.isActive && (link.label === "Get a Quote" || link.label === "Get a Quote (CTA)")
  );

  const { darkMode, toggleDarkMode } = useTheme();

  const navbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const fetchNavLinks = async () => {
      try {
        // Fetch all nav links (including inactive ones) to properly check visibility
        const data = await getPublicNavLinks();
        setNavLinks(data.navLinks || data || []);
      } catch (error) {
        console.error("Failed to fetch nav links:", error);
        // Fallback to empty array if API fails (all links will be visible by default)
        setNavLinks([]);
      }
    };
    fetchNavLinks();
  }, []);

  const closeMenus = () => {
    setDesktopDropdown(null);
    setIsOpen(false);
    setMobileServicesOpen(false);
    setMobileHireOpen(false);
    setMobileTechOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleDesktopDropdown = (menu) => {
    setDesktopDropdown((current) => (current === menu ? null : menu));
  };

  const toggleMobileMenu = () => {
    setIsOpen((current) => !current);
    setDesktopDropdown(null);
  };

  return (
    <header
      ref={navbarRef}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4"
    >
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-4 shadow-lg backdrop-blur-xl transition-all duration-300 sm:px-6 ${scrolled
          ? "border-slate-200/90 bg-white/95 shadow-xl dark:border-[#286b94]/30 dark:bg-[#070d18]/95 dark:shadow-[0_8px_32px_rgba(40,107,148,0.15)]"
          : "border-slate-200/60 bg-white/90 shadow-md dark:border-[#286b94]/20 dark:bg-[#070d18]/90 dark:shadow-[0_4px_20px_rgba(40,107,148,0.1)]"
          }`}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenus}
          aria-label="Shilsha Technologies Home"
          className="group flex shrink-0 cursor-pointer items-center"
        >
          <img
            src={logo}
            width={60}
            height={60}
            loading="eager"
            decoding="async"
            alt="Shilsha Logo"
            className="h-9 w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_4px_12px_rgba(40,107,148,0.3)]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {/* Home */}
          {isNavLinkVisible("home") && (
            <NavLink to="/" onClick={closeMenus}>
              Home
            </NavLink>
          )}

          {/* Services */}
          {isNavLinkVisible("services") && (
          <div className="relative">
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={desktopDropdown === "services"}
              onClick={() => navigate("/services")}
              onMouseEnter={() => setDesktopDropdown("services")}
              className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${desktopDropdown === "services"
                ? "bg-blue-50 text-[#1e3a8a] dark:bg-[#286b94]/25 dark:text-white"
                : "text-slate-700 hover:text-[#1e3a8a] dark:text-slate-200 dark:hover:text-white"
                }`}
            >
              <span>Services</span>

              <ChevronDown
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-200 ${desktopDropdown === "services"
                  ? "rotate-180 text-[#6ea1ff]"
                  : ""
                  }`}
              />
            </button>

            {/* Services Dropdown */}
            <div
              onMouseEnter={() => setDesktopDropdown("services")}
              onMouseLeave={() => setDesktopDropdown(null)}
              className={`navbar-dropdown-scrollbar absolute left-0 top-full max-h-[calc(100vh-6rem)] w-180 max-w-[calc(100vw-24px)] overflow-y-auto overscroll-contain pt-3 transition-all duration-200 ${desktopDropdown === "services"
                ? "visible translate-y-0 opacity-100"
                : "invisible pointer-events-none translate-y-2 opacity-0"
                }`}
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-2xl backdrop-blur-xl dark:border-[#286b94]/30 dark:bg-[#0b1528]/95 dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                <div className="mb-3 flex items-center justify-between gap-3 border-b border-slate-200 px-3 py-2 dark:border-[#286b94]/30">
                  <div className="flex min-w-0 items-center gap-2 text-[#286b94] dark:text-[#6ea1ff]">
                    <Sparkles size={14} className="shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      AI, Software & Digital Services
                    </span>
                  </div>

                  <Link
                    to="/services"
                    onClick={closeMenus}
                    className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-[#286b94] transition-colors hover:text-[#1e3a8a] hover:underline dark:text-sky-400 dark:hover:text-white"
                  >
                    View All
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-2 lg:grid-cols-2 xl:grid-cols-3">
                  {services.map((service) => (
                    <Link
                      key={service.label}
                      to={service.href}
                      onClick={closeMenus}
                      className="group flex cursor-pointer items-start gap-2.5 rounded-xl border border-transparent p-2.5 transition-all hover:border-[#286b94]/40 hover:bg-blue-50/80 dark:hover:border-[#6ea1ff]/40 dark:hover:bg-[#286b94]/20"
                    >
                      <div className="mt-0.5 flex shrink-0 items-center justify-center rounded-lg bg-blue-50 p-1.5 dark:bg-[#286b94]/30">
                        {service.icon}
                      </div>

                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-slate-900 dark:text-white">
                          {service.label}
                        </span>

                        <span className="mt-0.5 block text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                          {service.desc}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Hire Developers */}
          {isNavLinkVisible("hire-developers") && (
          <div className="relative">
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={desktopDropdown === "hire"}
              onClick={() => navigate("/hire-developers")}
              onMouseEnter={() => setDesktopDropdown("hire")}
              className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${desktopDropdown === "hire"
                ? "bg-blue-50 text-[#1e3a8a] dark:bg-[#286b94]/25 dark:text-white"
                : "text-slate-700 hover:text-[#1e3a8a] dark:text-slate-200 dark:hover:text-white"
                }`}
            >
              <span>Hire Developers</span>

              <ChevronDown
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-200 ${desktopDropdown === "hire"
                  ? "rotate-180 text-[#6ea1ff]"
                  : ""
                  }`}
              />
            </button>

            {/* Hire Dropdown */}
            <div
              onMouseEnter={() => setDesktopDropdown("hire")}
              onMouseLeave={() => setDesktopDropdown(null)}
              className={`navbar-dropdown-scrollbar absolute left-0 top-full max-h-[calc(100vh-6rem)] w-180 max-w-[calc(100vw-24px)] overflow-y-auto overscroll-contain pt-3 transition-all duration-200 ${desktopDropdown === "hire"
                ? "visible translate-y-0 opacity-100"
                : "invisible pointer-events-none translate-y-2 opacity-0"
                }`}
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-4 text-slate-900 shadow-2xl backdrop-blur-xl dark:border-[#286b94]/30 dark:bg-[#0b1528]/95 dark:text-white dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                <div className="mb-3 flex items-center justify-between border-b border-slate-200 px-3 py-2 dark:border-[#286b94]/30">
                  <div className="flex items-center gap-2 text-[#286b94] dark:text-[#6ea1ff]">
                    <Users size={14} className="shrink-0" />

                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Trusted Developers
                    </span>
                  </div>

                  <Link
                    to="/hire-developers"
                    onClick={closeMenus}
                    className="ml-auto inline-flex items-center gap-2 cursor-pointer rounded-lg px-3 py-2 text-xs font-bold text-[#286b94] hover:bg-blue-100 dark:bg-[#286b94]/20 dark:text-[#6ea1ff] dark:hover:bg-[#286b94]/30"
                  >
                    View All
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {hireDevelopers.map((developer) => (
                    <Link
                      key={developer.label}
                      to={developer.href}
                      onClick={closeMenus}
                      className="group flex cursor-pointer items-start gap-2.5 rounded-xl border border-transparent p-2.5 transition-all duration-200 hover:border-[#286b94]/40 hover:bg-blue-50/80 dark:hover:border-[#6ea1ff]/40 dark:hover:bg-[#286b94]/20"
                    >
                      <div className="mt-0.5 flex shrink-0 items-center justify-center rounded-lg bg-blue-50 p-1.5 dark:bg-[#286b94]/30">
                        {desktopDropdown === "hire" && (
                          <DeferredIcon>{developer.icon}</DeferredIcon>
                        )}
                      </div>

                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-slate-900 group-hover:text-[#1e3a8a] dark:text-white dark:group-hover:text-sky-300">
                          {developer.label}
                        </span>

                        <span className="mt-0.5 block line-clamp-2 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                          {developer.desc}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Technologies */}
          {isNavLinkVisible("technologies") && (
          <div className="relative">
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={desktopDropdown === "technologies"}
              onClick={() => toggleDesktopDropdown("technologies")}
              onMouseEnter={() => setDesktopDropdown("technologies")}
              className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${desktopDropdown === "technologies"
                ? "bg-blue-50 text-[#1e3a8a] dark:bg-[#286b94]/25 dark:text-white"
                : "text-slate-700 hover:text-[#1e3a8a] dark:text-slate-200 dark:hover:text-white"
                }`}
            >
              <span>Technologies</span>

              <ChevronDown
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-200 ${desktopDropdown === "technologies"
                  ? "rotate-180 text-[#6ea1ff]"
                  : ""
                  }`}
              />
            </button>

            {/* Technologies Dropdown */}
            <div
              onMouseEnter={() => setDesktopDropdown("technologies")}
              onMouseLeave={() => setDesktopDropdown(null)}
              className={`navbar-dropdown-scrollbar absolute left-1/2 top-full max-h-[calc(100vh-6rem)] w-280 max-w-[calc(100vw-24px)] -translate-x-1/2 overflow-y-auto overscroll-contain pt-3 transition-all duration-200 ${desktopDropdown === "technologies"
                ? "visible translate-y-0 opacity-100"
                : "invisible pointer-events-none translate-y-2 opacity-0"
                }`}
            >
              <div className="relative grid grid-cols-1 gap-x-6 gap-y-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-2xl backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 dark:border-[#286b94]/30 dark:bg-[#0b1528]/95 dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                <div
                  className="absolute left-0 top-0 h-0.5 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${theme.primary}, ${theme.glow}, ${theme.secondary})`,
                  }}
                />

                {technologies.map((group) => {
                  const Icon = group.icon;

                  return (
                    <div
                      key={group.category}
                      className="flex min-w-0 flex-col gap-2.5"
                    >
                      <div className="mb-2 px-1">
                        <div className="flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-[#286b94]/30 bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#286b94] dark:border-[#286b94]/40 dark:bg-[#286b94]/20 dark:text-[#6ea1ff]">
                          <Icon size={13} className={`shrink-0 ${group.iconColor || ''}`} />
                          <span>{group.category}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        {group.items.map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            onClick={closeMenus}
                            className="flex cursor-pointer items-center gap-2 rounded-lg border-l-2 border-transparent px-2.5 py-1.5 text-xs font-semibold text-slate-800 transition-all hover:translate-x-1 hover:border-[#286b94] hover:bg-blue-100/70 hover:text-[#1e3a8a] dark:text-slate-200 dark:hover:border-[#6ea1ff] dark:hover:bg-[#286b94]/30 dark:hover:text-white"
                          >
                            <span className="flex shrink-0 items-center justify-center">
                              {desktopDropdown === "technologies" && (
                                <DeferredIcon>{item.icon}</DeferredIcon>
                              )}
                            </span>

                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          )}
          {/* Career */}
          {isNavLinkVisible("careers") && (
            <NavLink to="/careers" onClick={closeMenus}>
              Careers
            </NavLink>
          )}
          {/* Blogs */}
          {isNavLinkVisible("blogs") && (
            <NavLink to="/blogs" onClick={closeMenus}>
              Blogs
            </NavLink>
          )}
          {/* About */}
          {isNavLinkVisible("about-us") && (
            <NavLink to="/about-us" onClick={closeMenus}>
              About us
            </NavLink>
          )}

          {/* Contact */}
          {isNavLinkVisible("contact-us") && (
            <NavLink to="/contact-us" onClick={closeMenus}>
              Contact us
            </NavLink>
          )}

          {/* Dynamic Nav Links from API */}
          {dynamicNavLinks.map((link) => (
            <NavLink
              key={link._id}
              to={link.url}
              onClick={closeMenus}
              target={link.openInNewTab ? "_blank" : undefined}
              rel={link.openInNewTab ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}

        <div className="flex shrink-0 items-center gap-2">
          {/* DARK MODE */}

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-200 hover:border-[#286b94]/40 hover:bg-slate-100 hover:text-[#286b94] active:scale-95 dark:border-[#6ea1ff]/30 dark:bg-[#0a1929]/50 dark:text-amber-300 dark:hover:border-[#6ea1ff]/50 dark:hover:bg-[#0a1929]/70 dark:hover:text-[#6ea1ff]"
          >
            {darkMode ? (
              <Sun
                size={16}
                strokeWidth={2}
                className="shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Moon
                size={16}
                strokeWidth={2}
                className="shrink-0"
                aria-hidden="true"
              />
            )}
          </button>

          {/* DESKTOP CTA */}

          {showQuoteCTA && (
          <Link
            to="/contact-us"
            onClick={closeMenus}
            className="group hidden cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 lg:flex"
            style={{
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.glow}, ${theme.secondary})`,
            }}
          >
            <span>Get a Quote</span>

            <ArrowUpRight
              size={15}
              strokeWidth={2}
              className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
          )}

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 transition-all duration-200 hover:border-[#286b94]/40 hover:bg-slate-100 hover:text-[#286b94] active:scale-95 dark:border-[#6ea1ff]/30 dark:bg-[#0a1929]/50 dark:text-white dark:hover:border-[#6ea1ff]/50 dark:hover:bg-[#0a1929]/70 dark:hover:text-[#6ea1ff] lg:hidden"
          >
            {isOpen ? (
              <X
                size={17}
                strokeWidth={2}
                className="shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Menu
                size={17}
                strokeWidth={2}
                className="shrink-0"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}

      <div
        className={`mx-1 mt-2 overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl transition-all duration-300 sm:mx-4 lg:hidden ${isOpen
          ? "max-h-[calc(100vh-90px)] overflow-y-auto border-slate-200/90 bg-white/95 p-3 opacity-100 dark:border-[#286b94]/30 dark:bg-[#0b1528]/95 dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "pointer-events-none max-h-0 border-transparent p-0 opacity-0"
          }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {/* HOME */}

          {isNavLinkVisible("home") && (
          <Link
            to="/"
            onClick={closeMenus}
            className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
          >
            Home
          </Link>
          )}

          {/* MOBILE SERVICES */}

          {isNavLinkVisible("services") && (
            <>
          <div className="flex items-center">
            <Link
              to="/services"
              onClick={closeMenus}
              className="flex flex-1 cursor-pointer items-center rounded-l-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
            >
              Services
            </Link>

            <button
              type="button"
              aria-label="Open Services submenu"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((current) => !current)}
              className="flex cursor-pointer items-center justify-center rounded-r-xl px-3 py-2.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
            >
              <ChevronDown
                size={15}
                strokeWidth={2}
                className={`shrink-0 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180 text-[#6ea1ff]" : ""
                  }`}
              />
            </button>
          </div>

          {mobileServicesOpen && (
            <div className="ml-3 border-l border-blue-500/20 pl-3">
              <div className="flex justify-end pb-1">
                <Link
                  to="/services"
                  onClick={closeMenus}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-[#286b94] transition-colors hover:text-[#1e3a8a] hover:underline dark:text-sky-400 dark:hover:text-white"
                >
                  View All
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {services.map((service) => (
                  <Link
                    key={service.label}
                    to={service.href}
                    onClick={closeMenus}
                    className="group flex cursor-pointer items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-900 hover:bg-blue-50 dark:bg-[#286b94]/10 dark:text-white dark:hover:bg-[#286b94]/30"
                  >
                    <span className="flex shrink-0 items-center justify-center rounded bg-blue-50 p-1 dark:bg-[#286b94]/20">
                      {service.icon}
                    </span>
                    <span className="block text-[11px] font-bold leading-tight">
                      {service.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
            </>
          )}

          {/* MOBILE HIRE DEVELOPERS */}
          {isNavLinkVisible("hire-developers") && (
          <div>
            <div className="flex items-center">
              <Link
                to="/hire-developers"
                onClick={closeMenus}
                className="flex flex-1 cursor-pointer items-center rounded-l-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
              >
                Hire Developers
              </Link>

              <button
                type="button"
                aria-label="Open Hire Developers submenu"
                aria-expanded={mobileHireOpen}
                onClick={() => setMobileHireOpen((current) => !current)}
                className="flex cursor-pointer items-center justify-center rounded-r-xl px-3 py-2.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
              >
                <ChevronDown
                  size={15}
                  strokeWidth={2}
                  className={`shrink-0 transition-transform duration-200 ${mobileHireOpen ? "rotate-180 text-[#6ea1ff]" : ""
                    }`}
                />
              </button>
            </div>

            {mobileHireOpen && (
              <div className="ml-3 flex flex-col gap-1.5 border-l border-blue-500/20 pl-3">

                <Link
                  to="/hire-developers"
                  onClick={closeMenus}
                  className="ml-auto inline-flex items-center gap-2 cursor-pointer rounded-lg  px-3 py-2 text-xs font-bold text-[#286b94] hover:bg-blue-100 dark:bg-[#286b94]/20 dark:text-[#6ea1ff] dark:hover:bg-[#286b94]/30"
                >
                  View All
                  <ArrowUpRight size={14} />
                </Link>

                <div className="grid grid-cols-2 gap-1.5">
                  {hireDevelopers.map((developer) => (
                    <Link
                      key={developer.label}
                      to={developer.href}
                      onClick={closeMenus}
                      className="group flex cursor-pointer items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-900 hover:bg-blue-50 dark:bg-[#286b94]/10 dark:text-white dark:hover:bg-[#286b94]/30"
                    >
                      <span className="flex shrink-0 items-center justify-center">
                        <DeferredIcon>{developer.icon}</DeferredIcon>
                      </span>
                      <span className="block text-[11px] font-bold leading-tight">
                        {developer.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          )}

          {/* MOBILE TECHNOLOGIES */}

          {isNavLinkVisible("technologies") && (
            <>
          <button
            type="button"
            aria-expanded={mobileTechOpen}
            onClick={() => setMobileTechOpen((current) => !current)}
            className="flex cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
          >
            <span>Technologies</span>

            <ChevronDown
              size={15}
              strokeWidth={2}
              className={`shrink-0 transition-transform duration-200 ${mobileTechOpen ? "rotate-180 text-[#6ea1ff]" : ""
                }`}
            />
          </button>

          {mobileTechOpen && (
            <div className="ml-3 flex flex-col gap-3 border-l border-blue-500/20 pl-3">
              {technologies.map((group) => {
                const Icon = group.icon;

                return (
                  <div key={group.category} className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-[#6ea1ff]">
                      <Icon size={12} className="shrink-0" />
                      <span>{group.category}</span>
                    </div>

                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={closeMenus}
                        className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-blue-50 dark:text-slate-300 dark:hover:bg-blue-500/15"
                      >
                        <span className="flex shrink-0 items-center justify-center">
                          <DeferredIcon>{item.icon}</DeferredIcon>
                        </span>

                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
            </>
          )}
          {/* Careers */}
          {isNavLinkVisible("careers") && (
          <Link
            to="/careers"
            onClick={closeMenus}
            className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
          >
            Careers
          </Link>
          )}

          {/* Blogs */}
          {isNavLinkVisible("blogs") && (
          <Link
            to="/blogs"
            onClick={closeMenus}
            className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
          >
            Blogs
          </Link>
          )}

          {/* About us */}
          {isNavLinkVisible("about-us") && (
          <Link
            to="/about-us"
            onClick={closeMenus}
            className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
          >
            About us
          </Link>
          )}

          {/* Contact us */}
          {isNavLinkVisible("contact-us") && (
          <Link
            to="/contact-us"
            onClick={closeMenus}
            className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
          >
            Contact us
          </Link>
          )}

          {/* Dynamic Nav Links from API */}
          {dynamicNavLinks.map((link) => (
            <Link
              key={link._id}
              to={link.url}
              onClick={closeMenus}
              target={link.openInNewTab ? "_blank" : undefined}
              rel={link.openInNewTab ? "noopener noreferrer" : undefined}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-blue-500/15"
            >
              {link.label}
            </Link>
          ))}

          {showQuoteCTA && (
          <Link
            to="/contact-us"
            onClick={closeMenus}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
            style={{
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.glow}, ${theme.secondary})`,
            }}
          >
            <span>Get a Quote</span>
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default React.memo(Navbar);
