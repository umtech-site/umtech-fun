import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";\nimport Electrostatics from "./pages/Electrostatics";
import { ThemeProvider } from "./components/ThemeContext";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ThemeSwitcher />
        <Routes>
          <Route path="*" element={<Index />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
