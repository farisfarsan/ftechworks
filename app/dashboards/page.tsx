import ServicePageLayout from "@/components/ServicePageLayout";
import DashboardWork from "@/components/sections/DashboardWork";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "Dashboards & Business Software",
  "Custom dashboards, admin panels and internal tools: expiry alerts, billing, school CRM and healthcare booking systems built around how your business works.",
  "/dashboards"
);

export default function DashboardsPage() {
  return (
    <ServicePageLayout
      path="/dashboards"
      eyebrow="Dashboards and business software"
      title="Software that runs your day-to-day."
      subtitle="Custom dashboards, admin panels and internal tools: expiry alerts, billing, CRM and booking systems built around how your business actually works."
      intro={[
        "Spreadsheets, reminders and paperwork only scale so far. We build the software that replaces them: one dashboard where your team sees what is due, what is billed, who is booked and what needs attention next.",
        "Each system is designed around your own workflow rather than a generic template, with role-based access for staff and admins, clear reports, and automatic alerts so nothing slips through the cracks.",
      ]}
      services={[
        {
          title: "Expiry and renewal alerts",
          desc: "Automatic reminders before licences, subscriptions, contracts and documents lapse, so renewals are handled in time and never missed.",
          tags: ["Reminders", "Scheduling", "Notifications"],
        },
        {
          title: "Billing and invoicing",
          desc: "Create invoices, track payments and run reports from one place, with recurring billing for clients who pay on a schedule.",
          tags: ["Invoices", "Payments", "Reports"],
        },
        {
          title: "School CRM",
          desc: "Manage admissions, attendance and fees in one system, with simple communication channels between the school and parents.",
          tags: ["Admissions", "Attendance", "Parent communication"],
        },
        {
          title: "Healthcare booking",
          desc: "Appointment scheduling for clinics and practices, with staff calendars and automatic patient reminders to reduce missed visits.",
          tags: ["Appointments", "Calendars", "Reminders"],
        },
        {
          title: "Admin panels and internal tools",
          desc: "Custom back-office tools for the way your team already works: data tables, approvals, role-based access and reporting.",
          tags: ["Admin", "Roles", "Reports"],
        },
      ]}
      deliverables={[
        "Custom dashboards and admin panels built around your workflow",
        "Automated expiry, renewal and reminder alerts",
        "Billing, invoicing and payment tracking",
        "CRM and booking systems for schools and clinics",
        "Role-based access for staff and administrators",
        "Reports and analytics in one place",
        "Full documentation, unit tests and a deployment guide",
        "Two weeks of post-launch support",
      ]}
      stack={["React", "Next.js", "Python", "FastAPI", "Database"]}
      work={<DashboardWork />}
      ctaTitle="Need software built around your business?"
      ctaBody="Tell us how you work today. We reply within 12 hours with honest advice and a clear plan."
    />
  );
}
