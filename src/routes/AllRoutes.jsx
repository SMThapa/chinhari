import { Routes, Route } from "react-router-dom"
import { Article1, Article2, Home } from "../page"
export const AllRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/article/on-the-question-of-the-indian-gorkhas?" element={<Article1 />} />
            <Route path="/article/story-of-norkit-lepcha-and-her-60-years-of-toil" element={<Article2 />} />

        </Routes>
    )
}
