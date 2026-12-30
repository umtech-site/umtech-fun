import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Electrostatics from "./pages/Electrostatics";
import { ThemeProvider } from "./components/ThemeContext";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ThemeSwitcher />
        <Routes>
          <Route path="/scfhs/radiology-technology/electrostatics" element={<Electrostatics />} />
          <Route path="*" element={<Index />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
