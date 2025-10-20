import { Routes, Route } from "react-router";
import { Home } from "./pages/home.jsx"
import { Dashboard } from "./pages/dashboard/dashboard.jsx";

function App() {
  return (
  <Routes>
  <Route index element={<Home />} />
  <Route path="dashboard" element={<Dashboard />} />
  </Routes>
  )

};

export default App;
