import "./globals.css";
// app/layout.tsx
import { BookingProvider } from "./booking/reserve/page"; // ✅ استخدام {} للاستيراد المسمى
import Navbar from "./components/nav";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <BookingProvider>
          <div className="pt-14">
          <Navbar />
          {children}
          </div>
        </BookingProvider>
      </body>
    </html>
  );
}
