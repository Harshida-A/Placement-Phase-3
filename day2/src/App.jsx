import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import Projects from "./ProjectPage";
import TodoPage from "./TodoPage";
import WeatherApp from "./WeatherApp";
import DarkToggle from "./DarkToggle";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/todo" element={<TodoPage />} />
        <Route path="/weather" element={<WeatherApp />} />
        <Route path="/darktoggle" element= {<DarkToggle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
