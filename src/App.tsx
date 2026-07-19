import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ApiProvider } from "./context/api-context"
import { Layout } from "./components/layout"
import { Home } from "./pages/home"
import { ApiDetails } from "./pages/api-details"

export function App() {
  return (
    <BrowserRouter>
      <ApiProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/api/:id" element={<ApiDetails />} />
          </Route>
        </Routes>
      </ApiProvider>
    </BrowserRouter>
  )
}
