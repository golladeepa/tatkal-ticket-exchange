import React, { useState } from "react";
import Login from "./pages/Login";
import SellerPage from "./pages/SellerPage";
import BuyerPage from "./pages/BuyerPage";
import { TicketProvider } from "./context/TicketContext";

function App() {
  const [userRole, setUserRole] = useState(null);

  return (
    <TicketProvider>
      {!userRole && <Login setUserRole={setUserRole} />}
      {userRole === "seller" && <SellerPage />}
      {userRole === "buyer" && <BuyerPage />}
    </TicketProvider>
  );
}

export default App;
