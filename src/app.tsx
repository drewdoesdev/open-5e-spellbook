import { AppProvider } from "./providers/app-provider"
import { AppRouter } from "./routes"

export const App = () => {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  )
}
