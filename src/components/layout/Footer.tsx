import Link from "next/link";

const footerLinks = [
  { label: "FAQ", href: "/help" },
  { label: "Help Center", href: "/help" },
  { label: "Account", href: "/account" },
  { label: "Media Center", href: "/media" },
  { label: "Investor Relations", href: "/investors" },
  { label: "Jobs", href: "/jobs" },
  { label: "Ways to Watch", href: "/ways-to-watch" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Cookie Preferences", href: "/cookies" },
  { label: "Corporate Information", href: "/corporate" },
  { label: "Contact Us", href: "/contact" },
  { label: "Speed Test", href: "/speedtest" },
  { label: "Legal Notices", href: "/legal" },
  { label: "Only on StreamFlix", href: "/originals" },
];

export function Footer() {
  return (
    <footer className="bg-[#141414] text-gray-400 py-12 px-4 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="mb-6">
          Questions? Call{" "}
          <a href="tel:1-800-STREAM" className="hover:underline">
            1-800-STREAM
          </a>
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Language Selector */}
        <div className="mb-6">
          <select
            className="bg-transparent border border-gray-600 text-gray-400 px-4 py-2 rounded-md text-sm"
            defaultValue="en"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
          </select>
        </div>

        <p className="text-sm text-gray-500">StreamFlix Demo</p>
        <p className="text-xs text-gray-600 mt-2">
          This is a demo project. Not affiliated with any streaming service.
        </p>
      </div>
    </footer>
  );
}
