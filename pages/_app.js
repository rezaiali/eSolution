import '../styles/globals.css'
import { ThemeProvider } from '../context/ThemeContext'
import { PurchaseListProvider } from '../context/PurchaseListContext'

export default function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <PurchaseListProvider>
        <Component {...pageProps} />
      </PurchaseListProvider>
    </ThemeProvider>
  )
}
