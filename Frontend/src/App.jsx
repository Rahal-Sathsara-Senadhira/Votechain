// Frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Vote from "./page1/vote";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Vote />} />
      </Routes>
    </Router>
  );
}

export default App;
