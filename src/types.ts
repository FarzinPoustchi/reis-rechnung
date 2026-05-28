export interface RiceItem {
  id: string;
  name: string;
  weight: string;
  quantity: number;
  pricePerUnit: number;
}

export interface SellerInfo {
  companyName: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  bankName: string;
  iban: string;
  bic: string;
  ustId: string;
}

export interface InvoiceData {
  invoiceNumber: number;
  date: string;
  customerName: string;
  customerAddress: string;
  items: RiceItem[];
  discountPercent: number;
  seller: SellerInfo;
}
