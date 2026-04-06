import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard — Light CMS",
  description: "Manage your website content",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
