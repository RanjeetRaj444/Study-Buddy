import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useColorMode } from "@chakra-ui/react";
import "./App.css";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import MainRoutes from "./routes/MainRoutes";

function App() {
  const { colorMode } = useColorMode();
  const location = useLocation();
  const isAdminSection = location.pathname.startsWith("/admin");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", colorMode);
  }, [colorMode]);

  return (
    <div className="App">
      {!isAdminSection && <Navbar />}
      <MainRoutes />
      {!isAdminSection && <Footer />}
    </div>
  );
}

export default App;
