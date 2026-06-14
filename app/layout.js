import './globals.css'

export const metadata = {
  title: 'BillingGo - Professional Billing Platform',
  description: 'Professional billing platform for retail businesses',
  icons: {
    icon: '/favicon-alt.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="transition-colors duration-200">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  const savedTheme = localStorage.getItem('darkMode');
                  const isDark = savedTheme === null ? true : savedTheme === 'true';
                  document.documentElement.classList.toggle('dark', isDark);
                } catch (e) {}
              })();
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}