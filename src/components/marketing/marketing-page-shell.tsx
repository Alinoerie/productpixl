import { auth } from "@/lib/auth";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { MarketingMotionProvider } from "@/components/marketing/motion/marketing-motion-provider";

export async function MarketingPageShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <div className={`min-h-[100dvh] bg-radial-warm ${className}`}>
      <SiteHeader isLoggedIn={isLoggedIn} />
      <MarketingMotionProvider>
        <main id="main">{children}</main>
      </MarketingMotionProvider>
      <SiteFooter />
    </div>
  );
}
