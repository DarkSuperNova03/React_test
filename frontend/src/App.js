import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Minden oldal hibamentesen importálva
import Home from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import Math from "./pages/Math";
import Physics from "./pages/Physics";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/math" element={<Math />} />
        <Route path="/physics" element={<Physics />} />
      </Routes>
    </Router>
  );
}

export default App;


