import "./globals.css";

export const metadata = {
  title: "Regula Falsi Engine",
  description: "Modern numerical analysis engine.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}