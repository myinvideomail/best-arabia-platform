import type { Metadata } from "next";
import { AdminPanel } from "@/components/AdminPanel";

export const metadata: Metadata = {
  title: "Admin CMS",
  description: "BST Arabia protected admin CMS workflow.",
  robots: { index: false, follow: false }
};

export default function AdminPage() {
  return <AdminPanel />;
}
