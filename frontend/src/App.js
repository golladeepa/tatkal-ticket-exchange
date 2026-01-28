import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TicketProvider } from "./context/TicketContext";
import LoginPage from "./pages/LoginPage";
import BuyerPage from "./pages/BuyerPage";
import SellerPage from "./pages/SellerPage";

function App() {
  return (
    <TicketProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/buyer" element={<BuyerPage />} />
          <Route path="/seller" element={<SellerPage />} />
        </Routes>
      </BrowserRouter>
    </TicketProvider>
  );
}

export default App;
