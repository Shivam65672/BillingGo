import { formatCurrency } from '../utils/helpers';

export default function InvoiceTemplate({ billData, companyInfo }) {
  return (
    <div id="invoice-template" className="bg-white p-8" style={{ width: '210mm', minHeight: '297mm' }}>
      {/* Header */}
      <div className="text-center border-b pb-6 mb-6">
        <h1 className="text-3xl font-bold mb-2">{companyInfo.name}</h1>
        <p className="text-gray-600 text-sm">{companyInfo.address}</p>
        <p className="text-gray-600 text-sm">Phone: {companyInfo.phone} | Email: {companyInfo.email}</p>
        <p className="text-gray-600 text-sm">GST No: {companyInfo.gstNo}</p>
      </div>

      {/* Invoice Details */}
      <div className="flex justify-between mb-6">
        <div>
          <p className="text-sm"><strong>Invoice No:</strong> {billData.invoiceNumber}</p>
          <p className="text-sm"><strong>Date:</strong> {billData.date}</p>
          <p className="text-sm"><strong>Time:</strong> {billData.time}</p>
        </div>
        <div>
          <p className="text-sm"><strong>Customer Name:</strong> {billData.customerName}</p>
          <p className="text-sm"><strong>Customer Phone:</strong> {billData.customerPhone}</p>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full mb-6 border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2 text-left text-sm">SL</th>
            <th className="border border-gray-300 p-2 text-left text-sm">Product Code</th>
            <th className="border border-gray-300 p-2 text-left text-sm">Description</th>
            <th className="border border-gray-300 p-2 text-right text-sm">Quantity</th>
            <th className="border border-gray-300 p-2 text-right text-sm">Unit Price</th>
            <th className="border border-gray-300 p-2 text-right text-sm">Total</th>
          </tr>
        </thead>
        <tbody>
          {billData.items.map((item, index) => (
            <tr key={index}>
              <td className="border border-gray-300 p-2 text-sm">{index + 1}</td>
              <td className="border border-gray-300 p-2 text-sm">{item.code}</td>
              <td className="border border-gray-300 p-2 text-sm">{item.name}</td>
              <td className="border border-gray-300 p-2 text-sm text-right">{item.quantity}</td>
              <td className="border border-gray-300 p-2 text-sm text-right">{formatCurrency(item.price)}</td>
              <td className="border border-gray-300 p-2 text-sm text-right">{formatCurrency(item.price * item.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary */}
      <div className="flex justify-end">
        <div className="w-80">
          <div className="flex justify-between py-2">
            <span className="text-sm"><strong>Subtotal:</strong></span>
            <span className="text-sm">{formatCurrency(billData.subtotal)}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-sm"><strong>Discount:</strong></span>
            <span className="text-sm text-red-600">- {formatCurrency(billData.discount)}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-sm"><strong>Tax ({billData.taxRate}%):</strong></span>
            <span className="text-sm text-green-600">+ {formatCurrency(billData.tax)}</span>
          </div>
          <div className="flex justify-between py-2 border-t-2 border-black mt-2 pt-2">
            <span className="text-base font-bold"><strong>Total Amount:</strong></span>
            <span className="text-base font-bold">{formatCurrency(billData.total)}</span>
          </div>
        </div>
      </div>

      {/* Payment Details */}
      <div className="mt-6 pt-6 border-t">
        <p className="text-sm"><strong>Payment Mode:</strong> {billData.paymentMode}</p>
        <p className="text-sm"><strong>Amount Paid:</strong> {formatCurrency(billData.total)}</p>
      </div>

      {/* Amount in words */}
      <div className="mt-4">
        <p className="text-sm"><strong>Amount in Words:</strong> {convertToWords(billData.total)}</p>
      </div>

      {/* Footer */}
      <div className="text-center mt-8 pt-8 border-t">
        <p className="text-sm text-gray-600">Thank you for your business!</p>
        <p className="text-xs text-gray-500 mt-2">This is a computer generated invoice</p>
      </div>
    </div>
  );
}

function convertToWords(amount) {
  const num = Math.round(amount);
  if (num === 0) return 'Zero Rupees Only';
  
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  
  function convert(n) {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
    if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convert(n % 100) : '');
    if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + convert(n % 1000) : '');
    if (n < 10000000) return convert(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + convert(n % 100000) : '');
    return convert(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + convert(n % 10000000) : '');
  }
  
  return convert(num) + ' Rupees Only';
}