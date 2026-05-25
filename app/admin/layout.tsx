import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen pt-16">
      <AdminSidebar />
      <main className="flex-1 bg-cream p-8">{children}</main>
    </div>
  );
}
