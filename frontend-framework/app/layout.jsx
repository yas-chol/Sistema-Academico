import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}