import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel Admin — Nafas Digital",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
