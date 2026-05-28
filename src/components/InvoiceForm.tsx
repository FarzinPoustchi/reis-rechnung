import { useState } from "react";
import type { RiceItem, SellerInfo } from "../types";
import {
  getNextInvoiceNumber,
  incrementInvoiceNumber,
  getTodayDate,
  formatCurrency,
  generateId,
} from "../utils";
import { SellerSettings } from "./SellerSettings";
import { InvoicePreview } from "./InvoicePreview";

interface InvoiceFormProps {
  seller: SellerInfo;
  onSellerChange: (seller: SellerInfo) => void;
}

const DEFAULT_RICE_ITEMS: { name: string; weight: string }[] = [
  { name: "Basmati Reis", weight: "1 kg" },
  { name: "Basmati Reis", weight: "5 kg" },
  { name: "Basmati Reis", weight: "10 kg" },
  { name: "Jasmin Reis", weight: "1 kg" },
  { name: "Jasmin Reis", weight: "5 kg" },
  { name: "Langkorn Reis", weight: "1 kg" },
  { name: "Langkorn Reis", weight: "5 kg" },
];

export function InvoiceForm({ seller, onSellerChange }: InvoiceFormProps) {
  const [invoiceNumber] = useState(getNextInvoiceNumber);
  const [date] = useState(getTodayDate);
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [items, setItems] = useState<RiceItem[]>([
    { id: generateId(), name: "", weight: "", quantity: 1, pricePerUnit: 0 },
  ]);
  const [showPreview, setShowPreview] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  function addItem() {
    setItems([
      ...items,
      { id: generateId(), name: "", weight: "", quantity: 1, pricePerUnit: 0 },
    ]);
  }

  function removeItem(id: string) {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  }

  function updateItem(id: string, field: keyof RiceItem, value: string | number) {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function applyPreset(id: string, presetIndex: number) {
    const preset = DEFAULT_RICE_ITEMS[presetIndex];
    if (preset) {
      setItems(
        items.map((item) =>
          item.id === id
            ? { ...item, name: preset.name, weight: preset.weight }
            : item
        )
      );
    }
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.pricePerUnit,
    0
  );
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount;

  function handleCreateInvoice() {
    setShowPreview(true);
  }

  function handleConfirmInvoice() {
    incrementInvoiceNumber();
  }

  if (showPreview) {
    return (
      <InvoicePreview
        invoice={{
          invoiceNumber,
          date,
          customerName,
          customerAddress,
          items,
          discountPercent,
          seller,
        }}
        onBack={() => setShowPreview(false)}
        onConfirm={handleConfirmInvoice}
      />
    );
  }

  return (
    <div className="invoice-form">
      <div className="form-header">
        <h2>Neue Rechnung erstellen</h2>
        <button
          className="btn-settings"
          onClick={() => setShowSettings(!showSettings)}
        >
          {showSettings ? "Einstellungen schließen" : "Meine Daten bearbeiten"}
        </button>
      </div>

      {showSettings && (
        <SellerSettings seller={seller} onChange={onSellerChange} />
      )}

      <div className="invoice-meta">
        <div className="form-group">
          <label>Rechnungsnummer</label>
          <input type="text" value={invoiceNumber} readOnly className="readonly" />
        </div>
        <div className="form-group">
          <label>Datum</label>
          <input type="text" value={date} readOnly className="readonly" />
        </div>
      </div>

      <div className="customer-section">
        <h3>Kundeninformationen</h3>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Max Mustermann"
          />
        </div>
        <div className="form-group">
          <label>Anschrift</label>
          <textarea
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            placeholder={"Musterstraße 1\n12345 Musterstadt"}
            rows={3}
          />
        </div>
      </div>

      <div className="items-section">
        <h3>Positionen</h3>
        <table className="items-table">
          <thead>
            <tr>
              <th>Vorlage</th>
              <th>Bezeichnung</th>
              <th>Gewicht</th>
              <th>Menge</th>
              <th>Einzelpreis (EUR)</th>
              <th>Gesamt (EUR)</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <select
                    onChange={(e) => applyPreset(item.id, parseInt(e.target.value, 10))}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Auswählen...
                    </option>
                    {DEFAULT_RICE_ITEMS.map((preset, idx) => (
                      <option key={idx} value={idx}>
                        {preset.name} ({preset.weight})
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    placeholder="Reissorte"
                  />
                </td>
                <td>
                  <input
                    type="text"
                    value={item.weight}
                    onChange={(e) => updateItem(item.id, "weight", e.target.value)}
                    placeholder="1 kg"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(item.id, "quantity", parseInt(e.target.value, 10) || 0)
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.pricePerUnit || ""}
                    onChange={(e) =>
                      updateItem(
                        item.id,
                        "pricePerUnit",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    placeholder="0,00"
                  />
                </td>
                <td className="amount-cell">
                  {formatCurrency(item.quantity * item.pricePerUnit)}
                </td>
                <td>
                  <button
                    className="btn-remove"
                    onClick={() => removeItem(item.id)}
                    disabled={items.length === 1}
                    title="Position entfernen"
                  >
                    &times;
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="btn-add" onClick={addItem}>
          + Position hinzufügen
        </button>
      </div>

      <div className="totals-section">
        <div className="totals-row">
          <span>Zwischensumme:</span>
          <span>{formatCurrency(subtotal)} EUR</span>
        </div>
        <div className="totals-row discount-row">
          <span>
            Rabatt:
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={discountPercent || ""}
              onChange={(e) => setDiscountPercent(parseFloat(e.target.value) || 0)}
              className="discount-input"
            />
            %
          </span>
          <span>- {formatCurrency(discountAmount)} EUR</span>
        </div>
        <div className="totals-row total-row">
          <span>Gesamtbetrag:</span>
          <span>{formatCurrency(total)} EUR</span>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-preview" onClick={handleCreateInvoice}>
          Vorschau / Drucken
        </button>
      </div>
    </div>
  );
}
