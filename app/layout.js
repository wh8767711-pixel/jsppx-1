import "./globals.css";

export const metadata = {
  title: "FitLink 健身社区",
  description: "训练记录、同城约练、目标挑战一体化的健身社区。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
