import { Suspense } from "react";
import { BarLoader } from "react-spinners";

export default function DashboardLayout({ children }) {
  return (
    <div>
      <div className="mb-8">
        <p className="eyebrow">Financial command center</p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Your financial overview</h1>
        <p className="mt-2 text-muted-foreground">A clear view of where your money is and where it is going.</p>
      </div>
      <Suspense fallback={<div className="rounded-full bg-muted p-1"><BarLoader width="100%" color="#10b981" /></div>}>{children}</Suspense>
    </div>
  );
}
