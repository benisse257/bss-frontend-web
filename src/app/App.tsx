import { AppProviders } from './AppProviders'
import { AppRouter } from './router/AppRouter'

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}
