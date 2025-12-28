import PublicFooter from "@/components/shared/PublicFooter/PublicFooter";
import PublicNavbar from "@/components/shared/publicNavbar/PublicNavbar";
import ScrollToTop from "@/hooks/ScrollToTop";

export default function CommonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gradient-to-b from-[#0f172a] to-[#020617]">
      <PublicNavbar />
      {children}
      <ScrollToTop />
      <PublicFooter />
    </div>
  );
}
