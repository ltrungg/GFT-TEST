import Link from "next/link";
import { logoutAction } from "@/lib/auth/actions";
import { getCurrentUser } from "@/lib/auth/session";
import { roleLabels } from "@/lib/auth/authorization";

const navigation = [
  { href: "/jobs", label: "Jobs" },
  { href: "/freelancers", label: "Freelancers" },
  { href: "/how-it-works", label: "How It Works" }
];

export async function SiteHeader() {
  const user = await getCurrentUser();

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

        <div className="site-header-actions">
          {user ? (
            <>
              <Link className="role-chip" href="/dashboard">{roleLabels[user.role]}</Link>
              <form action={logoutAction}>
                <button className="button button-secondary button-small" type="submit">Log out</button>
              </form>
            </>
          ) : (
            <Link className="button button-primary button-small" href="/login">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
