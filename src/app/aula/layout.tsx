import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mi aula", robots: { index: false, follow: false } };
export default function AulaLayout({ children }: { children: React.ReactNode }) {
  return <div className="aula">{children}</div>;
}
