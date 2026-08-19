import { AppSidebar } from "@/components/app-sidebar";
import { checkUser } from "@/lib/checkUser";

export default async function MainLayout({ children }) {
  await checkUser();

  return (
    <div className="app-container flex items-start gap-6 pb-28 pt-28 lg:pb-12">
      <AppSidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
