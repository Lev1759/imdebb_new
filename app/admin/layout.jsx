"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { AdminNav } from "@/components/layout/admin-nav";
import { redirect } from "next/navigation";
import { Loader } from "lucide-react";
import { useSession } from "next-auth/react";

export default function AdminLayout({ children }) {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center place-content-center h-full">
        <Loader size={40} />
        Loading...
      </div>
    );
  }

  if (status === "unauthenticated") {
    redirect("/auth/login");
  }

  if (status === "authenticated" && session?.user?.role !== "admin") {
    return null;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex"
        >
          <AdminNav />
        </Sidebar>
        <div className="ml-2 first-line:grid grid-cols-1 space-y-8 mt-6 min-w-screen overflow-hidden">
          <main className="flex-1 bg-gray-100 dark:bg-gray-900 w-full overflow-y-auto max-w-5xl">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
