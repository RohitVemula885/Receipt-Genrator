import React from 'react';
import { TenantData } from '../types';
import { cn } from '../lib/utils';

interface ReceiptProps {
  data: TenantData;
}

const Receipt: React.FC<ReceiptProps> = ({ data }) => {
  const total = 
    (data.rent || 0) + 
    (data.municipalTax || 0) + 
    (data.waterTax || 0) + 
    (data.educationCess || 0) + 
    (data.treeCess || 0) + 
    (data.employmentCess || 0) + 
    (data.repairCess || 0) + 
    (data.landCess || 0);

  const numberToWords = (num: number): string => {
    const a = ['', 'one ', 'two ', 'three ', 'four ', 'five ', 'six ', 'seven ', 'eight ', 'nine ', 'ten ', 'eleven ', 'twelve ', 'thirteen ', 'fourteen ', 'fifteen ', 'sixteen ', 'seventeen ', 'eighteen ', 'nineteen '];
    const b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    const numStr = num.toString();
    if (numStr.length > 9) return 'overflow';
    const n = ('000000000' + numStr).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!n) return ''; 
    let str = '';
    str += (Number(n[1]) != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'crore ' : '';
    str += (Number(n[2]) != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'lakh ' : '';
    str += (Number(n[3]) != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'thousand ' : '';
    str += (Number(n[4]) != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'hundred ' : '';
    str += (Number(n[5]) != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + 'only ' : '';
    return str.toUpperCase();
  };

  return (
    <div className="bg-white p-4 w-[210mm] h-[297mm] mx-auto border border-gray-200 shadow-lg print:shadow-none print:border-none print:m-0 flex flex-col overflow-hidden">
      {/* Two receipts per page (Counterfoil and Main) */}
      {[1, 2].map((i) => (
        <div key={i} className={cn(
          "h-[50%] flex flex-col justify-between relative py-4 px-6",
          i === 1 ? "border-b-2 border-dashed border-gray-400" : ""
        )}>
          {/* Header Section */}
          <div className="space-y-2">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[10px]">Bill No.</span>
                <span className="border-b border-black px-2 min-w-[60px] text-center font-mono text-xs">{data.billNo}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[10px]">Date</span>
                <span className="border-b border-black px-2 min-w-[100px] text-center text-xs">{data.date}</span>
              </div>
            </div>

            <div className="text-center">
              <h1 className="text-lg font-black tracking-[0.2em] uppercase">Received from</h1>
              <div className="border-b border-black w-full mt-0.5 min-h-[20px] text-base font-bold">{data.receivedFrom}</div>
            </div>

            <div className="flex flex-wrap items-center gap-x-1 gap-y-1 leading-tight text-[11px]">
              <span>being the rent for Shop/Room No. (</span>
              <span className="border-b border-black px-1 font-bold min-w-[30px] text-center">{data.shopRoomNo}</span>
              <span>) on (</span>
              <span className="border-b border-black px-1 font-bold min-w-[30px] text-center">{data.floor}</span>
              <span>) floor of our premises known as</span>
              <span className="font-black text-base px-1">"JENAB CHAMBER"</span>
              <span>situated at 6/10, Dontad Street,</span>
              <span>Mumbai - 400 009. for the month of</span>
              <span className="border-b border-black px-2 font-bold min-w-[100px] text-center">{data.monthOf} {data.year}</span>
            </div>

            <div className="flex items-start gap-4 pt-2">
              <div className="flex-1 flex flex-col justify-between self-stretch py-1">
                <div className="flex items-start gap-1 mb-2">
                  <span className="font-bold text-[10px] whitespace-nowrap">Rupees</span>
                  <div className="border-b border-black flex-1 min-h-[32px] font-medium italic text-[10px] leading-tight">
                    {numberToWords(total)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg italic">Rs.</span>
                  <div className="border-2 border-black px-3 py-0.5 min-w-[120px] text-lg font-black text-center bg-gray-50">
                    {total.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Table Section */}
              <div className="w-[280px] shrink-0">
                <table className="w-full border-collapse border-2 border-black text-[8px]">
                  <tbody>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold w-2/3">Rent</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.rent?.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold">Municipal Tax</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.municipalTax?.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold leading-none">Water & Water Benefit Tax & Sewerage & Sewerage Benefit Cess</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.waterTax?.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold leading-none">Non/Res. Education & State Education Cess</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.educationCess?.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold">Tree Cess Street Tax</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.treeCess?.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold">Employment Guarantee Cess</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.employmentCess?.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold">Repair Cess</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.repairCess?.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="border border-black px-1 py-0.5 font-bold">Collector Land Abolition Cess</td>
                      <td className="border border-black px-1 py-0.5 text-right font-mono">{data.landCess?.toFixed(2)}</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border-t-2 border-black px-1 py-0.5 font-black text-[9px]">TOTAL</td>
                      <td className="border-t-2 border-black px-1 py-0.5 text-right font-black text-[9px] font-mono">{total.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Footer Section */}
          <div className="flex justify-between items-end">
            <div className="text-[8px] font-bold leading-tight">
              E. & O. E.<br />
              P.T.O.
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 border-b border-black mb-0.5"></div>
              <span className="text-[8px] font-bold uppercase">Receiver's Signature</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-8"></div>
              <span className="text-[9px] font-black uppercase tracking-widest border-t border-black pt-0.5 px-3">LANDLORD</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Receipt;
