export const metadata = {
  title: "Test Next.js node server.js",
  description: "Reproduction for full-platform-3l7e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
