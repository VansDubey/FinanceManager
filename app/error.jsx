"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }) {
  return (
    <div className="app-container flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="text-3xl font-bold">We couldn’t load this page.</h1>
      <p className="max-w-md text-muted-foreground">{error?.digest ? `Reference: ${error.digest}` : "Please try again."}</p>
      <Button onClick={() => reset()}>Try again</Button>
    </div>
  );
}
