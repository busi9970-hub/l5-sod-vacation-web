import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Smart School — Exam Revision",
  description: "Learning materials, practice questions and quizzes for L5 SOD",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-5xl p-4">{children}</main>
        <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
          Smart School Revision Platform · Built for L5 SOD national examination revision
        </footer>
      </body>
    </html>
  );
}
