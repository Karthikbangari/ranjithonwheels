import { Shell, siteMetadata, viewport } from "@/components/layout/Shell";

export const metadata = siteMetadata("en");
export { viewport };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
