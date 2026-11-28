// app/payments/dashboard/page.jsx
// Employer dashboard preview with sample data. Hidden from search engines.

import PaymentsDashboard from "@/components/payments/PaymentsDashboard";

export const metadata = {
  title: "Employer dashboard (preview) | Sikaffy Capital Management Payments",
  description: "Preview of the Sikaffy Capital Management Payments employer dashboard with sample data.",
  robots: { index: false, follow: false },
};

export default function PaymentsDashboardPage() {
  return <PaymentsDashboard />;
}
