import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CrowdTrackerProvider } from "@/components/crowd/CrowdTrackerProvider";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata = {
  title: "Empty Bottle | Campus Water Management",
  description:
    "Real-time campus drinking water availability, crowd estimation, and maintenance operations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
        <AuthProvider>
          <ToastProvider>
            <CrowdTrackerProvider>{children}</CrowdTrackerProvider>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
