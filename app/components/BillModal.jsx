'use client';
import { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import InvoiceTemplate from './InvoiceTemplate';

export default function BillModal({ isOpen, onClose, billData }) {
  const invoiceRef = useRef();

  const handleDownload = async () => {
    const element = invoiceRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });
    
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(`invoice_${billData.invoiceNumber}.pdf`);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    const element = invoiceRef.current;
    const htmlContent = element.outerHTML;
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice ${billData.invoiceNumber}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: Arial, sans-serif; padding: 20px; }
            @media print {
              body { padding: 0; }
            }
          </style>
        </head>
        <body>${htmlContent}</body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
    printWindow.close();
  };

  if (!isOpen || !billData) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b dark:border-gray-700 flex justify-between items-center z-10">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Bill Preview</h2>
          <div className="flex gap-3">
            <button onClick={handlePrint} className="btn-secondary">Print Bill</button>
            <button onClick={handleDownload} className="btn-primary">Download PDF</button>
            <button onClick={onClose} className="btn-secondary">Close</button>
          </div>
        </div>
        
        <div ref={invoiceRef}>
          <InvoiceTemplate 
            billData={billData}
            companyInfo={{
              name: "ABC Retail Store",
              address: "123 Business Street, Ayodhya, Uttar Pradesh 826574",
              phone: "+919856767890",
              email: "info@abcretail.com",
              gstNo: "GST123456789"
            }}
          />
        </div>
      </div>
    </div>
  );
}