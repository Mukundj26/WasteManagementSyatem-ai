import "./style.css";
export const metadata = { title: "WasteWise AI • Campus operations" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
