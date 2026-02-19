import Header from "./header"
import Footer from "./footer"
import { CartProvider } from "./context/cart-context"
import './globals.css'
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <a href="#main-content" className="skip-link">Skip to main content</a>
          <Header />
          <main id="main-content" className="flex min-h-screen flex-col">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}