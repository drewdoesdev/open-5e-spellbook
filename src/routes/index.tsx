import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MainLayout } from "@/components/layouts/main-layout"
import { HomePage } from "@/features/home/routes/home-page"

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
