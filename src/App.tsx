import { useState, useEffect } from "react";
import { InvoiceForm } from "./components/InvoiceForm";
import { loadSellerInfo, saveSellerInfo } from "./utils";
import type { SellerInfo } from "./types";
import "./App.css";

function App() {
  const [seller, setSeller] = useState<SellerInfo>(loadSellerInfo);

  useEffect(() => {
    saveSellerInfo(seller);
  }, [seller]);

  return (
    <div className="app">
      <header className="app-header no-print">
        <h1>Reis-Rechnung</h1>
        <p className="subtitle">Rechnungserstellung für Reispackungen</p>
      </header>
      <main>
        <InvoiceForm seller={seller} onSellerChange={setSeller} />
      </main>
    </div>
  );
}

export default App;
