import { twAdminPage } from "@/styles/admin";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { isLocale } from "@/lib/site";

export const metadata: Metadata = { title: "Website admin", robots: { index: false, follow: false } };

export default function AdminPage({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound();
  return <main className={twAdminPage}><AdminDashboard locale={params.lang}/></main>;
}
