import './globals.css';

export const metadata = {
  title: 'Humphrey Jewellers | North East Fine Gold, Silver & Repairs',
  description:
    'North East based jewellers established 2024. Fine 9ct gold, 925 sterling silver, next-day tracked & insured postage, gold & silver buying, and expert repairs. DM @humphrey_jewellers for enquiries.',
  icons: {
    icon: '/media/humphrey-logo.jpg',
    shortcut: '/media/humphrey-logo.jpg',
    apple: '/media/humphrey-logo.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
