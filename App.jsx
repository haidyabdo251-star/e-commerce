import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Learn from "./pages/Learn";
import Quiz from "./pages/Quiz";
import MessageOnly from "./pages/MessageOnly";

// the pages that exist in this small project
const links = [
  { to: "/learn", text: "Learn" },
  { to: "/quiz", text: "Quiz" },
  { to: "/message", text: "Message" }
];

function App() {
  return (
    <div className="app">
      <Navbar links={links} />

      <main className="main">
        <Routes>
          <Route path="/learn" element={<Learn />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/message" element={<MessageOnly />} />
          <Route path="*" element={<Learn />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
