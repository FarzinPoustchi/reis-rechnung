import type { SellerInfo } from "../types";

interface SellerSettingsProps {
  seller: SellerInfo;
  onChange: (seller: SellerInfo) => void;
}

export function SellerSettings({ seller, onChange }: SellerSettingsProps) {
  function update(field: keyof SellerInfo, value: string) {
    onChange({ ...seller, [field]: value });
  }

  return (
    <div className="seller-settings">
      <h3>Meine Daten (Rechnungssteller)</h3>
      <div className="form-grid">
        <div className="form-group">
          <label>Firmenname</label>
          <input
            type="text"
            value={seller.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            placeholder="Muster GmbH"
          />
        </div>
        <div className="form-group">
          <label>Adresse</label>
          <input
            type="text"
            value={seller.address}
            onChange={(e) => update("address", e.target.value)}
            placeholder="Musterstraße 1"
          />
        </div>
        <div className="form-group">
          <label>PLZ / Ort</label>
          <input
            type="text"
            value={seller.city}
            onChange={(e) => update("city", e.target.value)}
            placeholder="12345 Musterstadt"
          />
        </div>
        <div className="form-group">
          <label>Telefon</label>
          <input
            type="text"
            value={seller.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+49 123 456789"
          />
        </div>
        <div className="form-group">
          <label>E-Mail</label>
          <input
            type="email"
            value={seller.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="info@beispiel.de"
          />
        </div>
        <div className="form-group">
          <label>Bankname</label>
          <input
            type="text"
            value={seller.bankName}
            onChange={(e) => update("bankName", e.target.value)}
            placeholder="Sparkasse Musterstadt"
          />
        </div>
        <div className="form-group">
          <label>IBAN</label>
          <input
            type="text"
            value={seller.iban}
            onChange={(e) => update("iban", e.target.value)}
            placeholder="DE89 3704 0044 0532 0130 00"
          />
        </div>
        <div className="form-group">
          <label>BIC</label>
          <input
            type="text"
            value={seller.bic}
            onChange={(e) => update("bic", e.target.value)}
            placeholder="COBADEFFXXX"
          />
        </div>
        <div className="form-group">
          <label>USt-IdNr.</label>
          <input
            type="text"
            value={seller.ustId}
            onChange={(e) => update("ustId", e.target.value)}
            placeholder="DE123456789"
          />
        </div>
      </div>
    </div>
  );
}
