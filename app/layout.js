import "./globals.css";

export const metadata = {
  title: "OLOPSC: PIXELVERSE - Educational Tour",
  description: "Welcome to OLOPSC PIXELVERSE - An interactive educational tour experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
