import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
// Optionale weitere Seiten:
// import Angebot from "./pages/Angebot"; ...

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          {/* <Route path="angebot" element={<Angebot />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;