'use client';
import { useState } from 'react';
import BillModal from './components/BillModal';
import ThemeToggle from './components/ThemeToggle';
import { formatCurrency, generateInvoiceNumber, calculateTotals } from './utils/helpers';

export default function Home() {
  const [items, setItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountType, setDiscountType] = useState('fixed'); // 'fixed' or 'percentage'
  const [taxRate, setTaxRate] = useState(10);
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [isBillModalOpen, setIsBillModalOpen] = useState(false);
  const [currentBill, setCurrentBill] = useState(null);

  const addItem = () => {
    setItems([...items, {
      id: Date.now(),
      name: '',
      price: 0,
      quantity: 1,
      code: `ITEM${Date.now()}`.slice(-6)
    }]);
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: field === 'price' || field === 'quantity' ? parseFloat(value) || 0 : value } : item
    ));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Calculate effective discount
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let discount = 0;
  if (discountType === 'fixed') {
    discount = discountAmount;
  } else {
    discount = (subtotal * discountAmount) / 100;
  }
  const afterDiscount = subtotal - discount;
  const tax = afterDiscount * (taxRate / 100);
  const total = afterDiscount + tax;

  const handleCompleteSale = () => {
    if (!customerName || items.length === 0 || items.some(item => !item.name || item.price <= 0)) {
      alert('Please enter customer name and complete all item details');
      return;
    }

    const billData = {
      invoiceNumber: generateInvoiceNumber(),
      date: new Date().toLocaleDateString('en-IN'),
      time: new Date().toLocaleTimeString(),
      customerName,
      customerPhone: customerPhone || 'N/A',
      items: items,
      subtotal,
      discount,
      taxRate,
      tax,
      total,
      paymentMode,
      amountPaid: total
    };

    setCurrentBill(billData);
    setIsBillModalOpen(true);
  };

  const resetSale = () => {
    setItems([]);
    setCustomerName('');
    setCustomerPhone('');
    setDiscountAmount(0);
    setDiscountType('fixed');
    setTaxRate(10);
    setPaymentMode('Cash');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight pb-2 bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              BillingGo
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">Fast & Professional Billing Solution</p>
          </div>
          <div className="self-start sm:self-auto">
            <ThemeToggle />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Customer & Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <div className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Customer Information</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Customer Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="input-field"
                    placeholder="Enter customer name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="input-field"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
            </div>

            {/* Items Section */}
            <div className="card hover:shadow-lg transition-shadow">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-6 bg-green-600 rounded-full"></div>
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Items</h2>
                </div>
                <button
                  onClick={addItem}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Item
                </button>
              </div>

              {items.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="text-gray-500 dark:text-gray-400">No items added</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Click "Add Item" to start billing</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Table Header */}
                  <div className="hidden md:grid grid-cols-12 gap-3 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <div className="col-span-5 text-sm font-semibold text-gray-700 dark:text-gray-300">Product Name</div>
                    <div className="col-span-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Price (₹)</div>
                    <div className="col-span-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Quantity</div>
                    <div className="col-span-2 text-sm font-semibold text-gray-700 dark:text-gray-300 text-right">Total</div>
                    <div className="col-span-1 text-sm font-semibold text-gray-700 dark:text-gray-300 text-center">Action</div>
                  </div>

                  {/* Items List */}
                  {items.map((item, index) => (
                    <div key={item.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow">
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                        <div className="md:col-span-5">
                          <label className="md:hidden text-xs text-gray-500 dark:text-gray-400 mb-1 block">Product Name</label>
                          <input
                            type="text"
                            placeholder="e.g., Laptop, Mobile, etc."
                            value={item.name}
                            onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                            className="input-field"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="md:hidden text-xs text-gray-500 dark:text-gray-400 mb-1 block">Price (₹)</label>
                          <input
                            type="number"
                            placeholder="0"
                            value={item.price || ''}
                            onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                            className="input-field"
                            min="0"
                            step="1"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="md:hidden text-xs text-gray-500 dark:text-gray-400 mb-1 block">Quantity</label>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateItem(item.id, 'quantity', Math.max(1, item.quantity - 1))}
                              className="px-2 py-1 bg-gray-200 dark:bg-gray-600 rounded hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                            >
                              -
                            </button>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateItem(item.id, 'quantity', Math.max(1, parseInt(e.target.value) || 1))}
                              className="w-full text-center input-field"
                              min="1"
                            />
                            <button
                              onClick={() => updateItem(item.id, 'quantity', item.quantity + 1)}
                              className="px-2 py-1 bg-gray-200 dark:bg-gray-600 rounded hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <label className="md:hidden text-xs text-gray-500 dark:text-gray-400 mb-1 block">Total</label>
                          <p className="text-right md:text-right font-semibold text-gray-800 dark:text-gray-100 py-2 px-2 bg-white dark:bg-gray-800 rounded-lg">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>
                        <div className="md:col-span-1">
                          <label className="md:hidden text-xs text-gray-500 dark:text-gray-400 mb-1 block">Action</label>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="w-full md:w-auto text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors py-2"
                          >
                            <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Summary */}
          <div className="space-y-6">
            <div className="card hover:shadow-lg transition-shadow lg:sticky lg:top-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Bill Summary</h2>
              </div>

              <div className="space-y-4">
                {/* Discount Section */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-medium text-gray-700 dark:text-gray-300">Discount</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setDiscountType('fixed')}
                        className={`px-2 py-1 text-xs rounded ${discountType === 'fixed' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-600'}`}
                      >
                        ₹ Fixed
                      </button>
                      <button
                        onClick={() => setDiscountType('percentage')}
                        className={`px-2 py-1 text-xs rounded ${discountType === 'percentage' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-600'}`}
                      >
                        % Off
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={discountAmount}
                      onChange={(e) => setDiscountAmount(parseFloat(e.target.value) || 0)}
                      className="flex-1 input-field"
                      min="0"
                      step={discountType === 'fixed' ? 10 : 1}
                      placeholder={discountType === 'fixed' ? 'Amount in ₹' : 'Percentage %'}
                    />
                    {discountType === 'percentage' && <span className="text-gray-500 dark:text-gray-400 self-center">%</span>}
                  </div>
                </div>

                {/* Tax Section */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-lg">
                  <label className="block font-medium text-gray-700 dark:text-gray-300 mb-2">Tax Rate</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={taxRate}
                      onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                      className="flex-1 input-field"
                      min="0"
                      step="1"
                    />
                    <span className="text-gray-500 dark:text-gray-400 self-center">%</span>
                  </div>
                </div>

                {/* Payment Mode */}
                <div className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-lg">
                  <label className="block font-medium text-gray-700 dark:text-gray-300 mb-2">Payment Mode</label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value)}
                    className="w-full input-field"
                  >
                    <option>Cash</option>
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                    <option>UPI (Google Pay, PhonePe, etc.)</option>
                    <option>Bank Transfer</option>
                  </select>
                </div>
              </div>

              {/* Amount Breakdown */}
              <div className="mt-6 pt-4 border-t dark:border-gray-700 space-y-3">
                <div className="flex justify-between items-center text-gray-700 dark:text-gray-300">
                  <span>Subtotal:</span>
                  <span className="font-semibold">{formatCurrency(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between items-center text-red-600">
                    <span>Discount:</span>
                    <span className="font-semibold">- {formatCurrency(discount)}</span>
                  </div>
                )}
                {taxRate > 0 && (
                  <div className="flex justify-between items-center text-green-600">
                    <span>Tax ({taxRate}%):</span>
                    <span className="font-semibold">+ {formatCurrency(tax)}</span>
                  </div>
                )}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xl font-bold pt-3 border-t text-blue-600 dark:text-blue-400">
                  <span>Total Amount:</span>
                  <span className="text-blue-600 dark:text-blue-400">{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                onClick={handleCompleteSale}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-3 rounded-lg transition-all duration-200 font-semibold text-lg mt-6 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                disabled={items.length === 0 || !customerName}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Complete Sale & Generate Bill
                </div>
              </button>
            </div>

            {/* Quick Stats */}
            {items.length > 0 && (
              <div className="card bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                <h3 className="font-semibold mb-2">Quick Stats</h3>
                <div className="space-y-1 text-sm">
                  <p>📦 Total Items: {items.length}</p>
                  <p>🔢 Total Quantity: {items.reduce((sum, item) => sum + item.quantity, 0)}</p>
                  <p>💰 Average Item Value: {formatCurrency(subtotal / items.length)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <BillModal
        isOpen={isBillModalOpen}
        onClose={() => {
          setIsBillModalOpen(false);
          resetSale();
        }}
        billData={currentBill}
      />
    </div>
  );
}