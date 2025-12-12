import "./globals.css";

export const metadata = {
  title: "Ecoin Game",
  description: "Buy ecoins and manage your account.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-zinc-100 min-h-screen flex items-center justify-center">
        {children}
      </body>
    </html>
  );
}
