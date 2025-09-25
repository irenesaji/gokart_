"use client";

import SidebarLayout from "@/components/SidebarLayout";
import AccountDetailsPage from "@/app/dashboard/account/page";

export default function DashboardPage() {
  return (
    <SidebarLayout>
      <AccountDetailsPage />
    </SidebarLayout>
  );
}
