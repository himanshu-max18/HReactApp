import Navbar from "./components/Navbar"
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import About from "./pages/Home"
import NotFound from "./pages/NotFound"
import Person from "./components/person/Person"

const App = () => {
    return (<h1>
        <Navbar />
        <Routes>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="person" element={<Person />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </h1>)
}

export default App