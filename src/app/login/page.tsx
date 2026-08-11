import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LoginForm } from "./login-form";

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="auth-shell">
        <section className="auth-card">
          <div className="auth-card-heading">
            <span className="eyebrow-pill">FitLance workspace</span>
            <h1>Sign in to continue.</h1>
            <p>Choose a role account to test the matching workflow and permissions.</p>
          </div>
          <LoginForm nextPath={params.next} />
          <div className="demo-accounts">
            <span className="section-kicker">DEMO ACCOUNTS</span>
            <p><strong>Customer:</strong> customer@fitlance.local / <code>Customer123!</code></p>
            <p><strong>Freelancer:</strong> freelancer@fitlance.local / <code>Freelancer123!</code></p>
            <p><strong>Admin:</strong> admin@fitlance.local / <code>Admin123!</code></p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
