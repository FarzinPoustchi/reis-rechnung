import type { InvoiceData } from "../types";
import { formatDateDE, formatCurrency } from "../utils";

interface InvoicePreviewProps {
  invoice: InvoiceData;
  onBack: () => void;
  onConfirm: () => void;
}

export function InvoicePreview({
  invoice,
  onBack,
  onConfirm,
}: InvoicePreviewProps) {
  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.pricePerUnit,
    0
  );
  const discountAmount = subtotal * (invoice.discountPercent / 100);
  const total = subtotal - discountAmount;

  function handlePrint() {
    onConfirm();
    window.print();
  }

  return (
    <div className="invoice-preview-container">
      <div className="preview-actions no-print">
        <button className="btn-back" onClick={onBack}>
          Zurück zum Bearbeiten
        </button>
        <button className="btn-print" onClick={handlePrint}>
          Drucken / PDF
        </button>
      </div>

      <div className="invoice-preview" id="invoice-print">
        <div className="invoice-header-section">
          <div className="seller-block">
            {invoice.seller.companyName && (
              <p className="company-name">{invoice.seller.companyName}</p>
            )}
            {invoice.seller.address && <p>{invoice.seller.address}</p>}
            {invoice.seller.city && <p>{invoice.seller.city}</p>}
            {invoice.seller.phone && <p>Tel: {invoice.seller.phone}</p>}
            {invoice.seller.email && <p>E-Mail: {invoice.seller.email}</p>}
          </div>
          <div className="invoice-meta-block">
            <p>
              <strong>Rechnungsnummer:</strong> {invoice.invoiceNumber}
            </p>
            <p>
              <strong>Datum:</strong> {formatDateDE(invoice.date)}
            </p>
          </div>
        </div>

        <div className="customer-block">
          <p className="label-small">Rechnung an:</p>
          {invoice.customerName && (
            <p className="customer-name">{invoice.customerName}</p>
          )}
          {invoice.customerAddress && (
            <p className="customer-address">
              {invoice.customerAddress.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          )}
        </div>

        <h2 className="invoice-title">Rechnung</h2>

        <table className="invoice-table">
          <thead>
            <tr>
              <th>Pos.</th>
              <th>Bezeichnung</th>
              <th>Gewicht</th>
              <th className="text-right">Menge</th>
              <th className="text-right">Einzelpreis</th>
              <th className="text-right">Gesamt</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, idx) => (
              <tr key={item.id}>
                <td>{idx + 1}</td>
                <td>{item.name}</td>
                <td>{item.weight}</td>
                <td className="text-right">{item.quantity}</td>
                <td className="text-right">
                  {formatCurrency(item.pricePerUnit)} EUR
                </td>
                <td className="text-right">
                  {formatCurrency(item.quantity * item.pricePerUnit)} EUR
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-totals">
          <div className="totals-line">
            <span>Zwischensumme:</span>
            <span>{formatCurrency(subtotal)} EUR</span>
          </div>
          {invoice.discountPercent > 0 && (
            <div className="totals-line">
              <span>Rabatt ({formatCurrency(invoice.discountPercent)}%):</span>
              <span>- {formatCurrency(discountAmount)} EUR</span>
            </div>
          )}
          <div className="totals-line total-final">
            <span>Gesamtbetrag:</span>
            <span>{formatCurrency(total)} EUR</span>
          </div>
        </div>

        <div className="invoice-footer">
          <div className="footer-section">
            <p className="footer-label">Bankverbindung</p>
            {invoice.seller.bankName && <p>{invoice.seller.bankName}</p>}
            {invoice.seller.iban && <p>IBAN: {invoice.seller.iban}</p>}
            {invoice.seller.bic && <p>BIC: {invoice.seller.bic}</p>}
          </div>
          <div className="footer-section">
            <p className="footer-label">Steuerdaten</p>
            {invoice.seller.ustId && <p>USt-IdNr.: {invoice.seller.ustId}</p>}
          </div>
          <div className="footer-section">
            <p className="footer-label">Kontakt</p>
            {invoice.seller.companyName && <p>{invoice.seller.companyName}</p>}
            {invoice.seller.address && <p>{invoice.seller.address}</p>}
            {invoice.seller.city && <p>{invoice.seller.city}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
