import React, { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import { Download, Upload, Printer, FileSpreadsheet, Trash2, Plus, Settings2 } from 'lucide-react';
import { TenantData, ReceiptConfig } from './types';
import Receipt from './components/Receipt';
import { cn } from './lib/utils';

export default function App() {
  const [tenants, setTenants] = useState<TenantData[]>([]);
  const [config, setConfig] = useState<ReceiptConfig>({
    startBillNo: 22470,
    selectedMonth: new Date().toLocaleString('default', { month: 'short' }).toUpperCase(),
    selectedYear: new Date().getFullYear().toString(),
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        const firstDayOfMonth = `01-${config.selectedMonth}-${config.selectedYear}`;

        const mappedData: TenantData[] = data.map((row, index) => ({
          billNo: (config.startBillNo + index).toString(),
          date: firstDayOfMonth,
          receivedFrom: row['Name'] || row['Tenant Name'] || 'N/A',
          shopRoomNo: row['Room No'] || row['Shop No'] || 'N/A',
          floor: row['Floor'] || 'N/A',
          monthOf: config.selectedMonth,
          year: config.selectedYear,
          rent: parseFloat(row['Rent']) || 0,
          municipalTax: parseFloat(row['Municipal Tax']) || 0,
          waterTax: parseFloat(row['Water Tax']) || 0,
          educationCess: parseFloat(row['Education Cess']) || 0,
          treeCess: parseFloat(row['Tree Cess']) || 0,
          employmentCess: parseFloat(row['Employment Cess']) || 0,
          repairCess: parseFloat(row['Repair Cess']) || 0,
          landCess: parseFloat(row['Land Cess']) || 0,
        }));

        setTenants(mappedData);
      } catch (error) {
        console.error('Error parsing Excel:', error);
        alert('Error parsing Excel file. Please ensure it has the correct columns.');
      } finally {
        setIsProcessing(false);
      }
    };
    reader.readAsBinaryString(file);
  };

  const downloadSampleExcel = () => {
    const sampleData = [
      {
        'Name': 'John Doe',
        'Room No': '101',
        'Floor': '1st',
        'Rent': 5000,
        'Municipal Tax': 200,
        'Water Tax': 150,
        'Education Cess': 50,
        'Tree Cess': 20,
        'Employment Cess': 30,
        'Repair Cess': 100,
        'Land Cess': 40
      },
      {
        'Name': 'Jane Smith',
        'Room No': '202',
        'Floor': '2nd',
        'Rent': 6000,
        'Municipal Tax': 250,
        'Water Tax': 180,
        'Education Cess': 60,
        'Tree Cess': 25,
        'Employment Cess': 35,
        'Repair Cess': 120,
        'Land Cess': 50
      }
    ];

    const ws = XLSX.utils.json_to_sheet(sampleData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Tenants");
    XLSX.writeFile(wb, "tenant_template.xlsx");
  };

  const clearData = () => {
    if (confirm('Are you sure you want to clear all data?')) {
      setTenants([]);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-sans">
      {/* Navigation / Header - Hidden on Print */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-6 py-4 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-stone-900 p-2 rounded-lg text-white">
              <Printer size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Jenab Chamber</h1>
              <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Receipt Generator</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={downloadSampleExcel}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-50 rounded-lg transition-colors"
            >
              <Download size={18} />
              Sample Template
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-stone-900 text-white hover:bg-stone-800 rounded-lg transition-all shadow-sm active:scale-95"
            >
              <Upload size={18} />
              Upload Excel
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".xlsx, .xls"
              className="hidden"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Controls - Hidden on Print */}
        <aside className="w-full lg:w-80 space-y-6 print:hidden">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 space-y-4">
            <div className="flex items-center gap-2 text-stone-500 mb-2">
              <Settings2 size={18} />
              <h2 className="text-sm font-bold uppercase tracking-wider">Configuration</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Starting Bill No.</label>
                <input
                  type="number"
                  value={config.startBillNo}
                  onChange={(e) => setConfig({ ...config, startBillNo: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 outline-none transition-all"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Month</label>
                  <select
                    value={config.selectedMonth}
                    onChange={(e) => setConfig({ ...config, selectedMonth: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 outline-none transition-all"
                  >
                    {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Year</label>
                  <input
                    type="text"
                    value={config.selectedYear}
                    onChange={(e) => setConfig({ ...config, selectedYear: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </section>

          {tenants.length > 0 && (
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-stone-500">
                  <FileSpreadsheet size={18} />
                  <h2 className="text-sm font-bold uppercase tracking-wider">Summary</h2>
                </div>
                <button onClick={clearData} className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-500">Total Tenants:</span>
                  <span className="font-bold">{tenants.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-500">Bill Range:</span>
                  <span className="font-bold">{config.startBillNo} - {config.startBillNo + tenants.length - 1}</span>
                </div>
              </div>
              <button
                onClick={handlePrint}
                className="w-full flex items-center justify-center gap-2 py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-all shadow-md active:scale-95"
              >
                <Printer size={20} />
                Print All Receipts
              </button>
            </section>
          )}
        </aside>

        {/* Receipt Preview Area */}
        <div className="flex-1 space-y-8">
          {tenants.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-stone-200 rounded-3xl p-20 flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-stone-50 p-6 rounded-full text-stone-300">
                <FileSpreadsheet size={64} />
              </div>
              <div>
                <h3 className="text-xl font-bold">No Data Uploaded</h3>
                <p className="text-stone-500 max-w-xs mx-auto">Upload an Excel file with tenant details to generate receipts automatically.</p>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-all shadow-md active:scale-95"
              >
                <Plus size={20} />
                Get Started
              </button>
            </div>
          ) : (
            <div className="space-y-12 print:space-y-0">
              {tenants.map((tenant, idx) => (
                <div key={idx} className="page-break">
                  <Receipt data={tenant} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer - Hidden on Print */}
      <footer className="max-w-7xl mx-auto px-6 py-12 text-center text-stone-400 text-sm print:hidden">
        <p>&copy; {new Date().getFullYear()} Jenab Chamber. All rights reserved.</p>
      </footer>
    </div>
  );
}
