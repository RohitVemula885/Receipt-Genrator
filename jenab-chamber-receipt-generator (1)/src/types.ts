export interface TenantData {
  billNo?: string;
  date?: string;
  receivedFrom: string;
  shopRoomNo: string;
  floor: string;
  monthOf: string;
  year: string;
  rent: number;
  municipalTax: number;
  waterTax: number;
  educationCess: number;
  treeCess: number;
  employmentCess: number;
  repairCess: number;
  landCess: number;
}

export interface ReceiptConfig {
  startBillNo: number;
  selectedMonth: string;
  selectedYear: string;
}
