import "./globals.css";
import QueryProvider from "@/components/ui/QueryProvider";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";
import Provider from "./provider";

export const metadata = {
  title: "Legally AI - Law Firm with AI-Powered Solutions",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Provider>
          <Toaster />
          <QueryProvider>{children}</QueryProvider>
        </Provider>
      </body>
    </html>
  );
}
