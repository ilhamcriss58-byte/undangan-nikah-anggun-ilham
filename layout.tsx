import "./globals.css";

export const metadata = {
  title: "Undangan Anggun & Ilham",
  description: "Undangan Pernikahan Digital",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
