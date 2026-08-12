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
            <p>Enter your workspace credentials to continue the matching workflow.</p>
          </div>
          <LoginForm nextPath={params.next} />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
