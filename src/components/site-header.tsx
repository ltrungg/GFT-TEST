import Link from "next/link";

const navigation = [
  { href: "/jobs", label: "Jobs" },
  { href: "/freelancers", label: "Freelancers" },
  { href: "/how-it-works", label: "How It Works" }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="FitLance home">
          <span className="brand-mark">FL</span>
          <span className="brand-name">FitLance</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-primary button-small" href="/jobs/create">
          Post a Job
        </Link>
      </div>
    </header>
  );
}
