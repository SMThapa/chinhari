import { Routes, Route } from "react-router-dom"
import { Article, Home } from "../page"
export const AllRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/articles" element={<Article />} />
        </Routes>
    )
}
