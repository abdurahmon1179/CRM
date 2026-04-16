import { useCookies } from "react-cookie"
import { AuthRoute, DashboardRoute } from "./routes"

function App() {
  const [cookies] = useCookies(['token'])
  return cookies.token ? <DashboardRoute/> : <AuthRoute/>
}

export default App
