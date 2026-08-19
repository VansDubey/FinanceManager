import { AppSidebar } from "@/components/app-sidebar";

export default function MainLayout({ children }) {
  return (
    <div className="app-container flex items-start gap-6 pb-28 pt-28 lg:pb-12">
      <AppSidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
