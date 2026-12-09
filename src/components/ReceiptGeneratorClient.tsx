'use client';

import { useMemo, useState } from 'react';
import { Download, Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { BUSINESS_INFO } from '../config/business';
import { AC_SERVICES } from '../data/services';

interface ReceiptLineItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

function makeReceiptNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `VR-${y}-${suffix}`;
}

function getTodayIso(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function formatInr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  try {
    return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export function ReceiptGeneratorClient() {
  const [receiptNo, setReceiptNo] = useState<string>(() => makeReceiptNumber());
  const [receiptDate, setReceiptDate] = useState<string>(() => getTodayIso());
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [technicianName, setTechnicianName] = useState('');
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [discount, setDiscount] = useState<string>('0');
  const [notes, setNotes] = useState(
    'Thank you for choosing VR AC Technicians. Please retain this receipt for your service reference.'
  );

  const [items, setItems] = useState<ReceiptLineItem[]>([
    {
      id: 'item-1',
      description: 'AC General Service',
      qty: 1,
      rate: 500,
    },
  ]);

  const [downloadingPng, setDownloadingPng] = useState(false);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.rate), 0),
    [items]
  );

  const discountAmount = useMemo(() => {
    const num = Number(discount);
    if (!Number.isFinite(num) || num < 0) return 0;
    return Math.min(subtotal, num);
  }, [discount, subtotal]);

  const grandTotal = Math.max(0, subtotal - discountAmount);

  function addItem() {
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        description: 'Split AC Inspection',
        qty: 1,
        rate: 0,
      },
    ]);
  }

  function removeItem(id: string) {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  }

  function updateItem(id: string, patch: Partial<ReceiptLineItem>) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function resetReceipt() {
    setReceiptNo(makeReceiptNumber());
    setReceiptDate(getTodayIso());
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setTechnicianName('');
    setPaymentMode('Cash');
    setDiscount('0');
    setItems([
      {
        id: `item-${Date.now()}`,
        description: 'AC General Service',
        qty: 1,
        rate: 500,
      },
    ]);
  }

  function handlePrintPdf() {
    window.print();
  }

  async function handleDownloadImage() {
    setDownloadingPng(true);
    try {
      const width = 920;
      const rowHeight = 48;
      const headerHeight = 205;
      const metaHeight = 145;
      const tableHeaderHeight = 44;
      const totalsHeight = 145;
      const footerHeight = 135;
      const height =
        headerHeight + metaHeight + tableHeaderHeight + items.length * rowHeight + totalsHeight + footerHeight;

      const scale = 2;
      const canvas = document.createElement('canvas');
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.scale(scale, scale);

      // Background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      // Outer border
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, width - 40, height - 40);

      // Top navy accent bar
      ctx.fillStyle = '#102A43';
      ctx.fillRect(20, 20, width - 40, 10);

      // Load logo safely
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const aspect = img.width / Math.max(1, img.height);
          const drawH = 52;
          const drawW = drawH * aspect;
          ctx.drawImage(img, 48, 52, drawW, drawH);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = '/images/vr-logo.png';
      });

      // Business title & details
      ctx.fillStyle = '#102A43';
      ctx.font = 'bold 24px Inter, Arial, sans-serif';
      ctx.fillText(BUSINESS_INFO.name, 148, 74);

      ctx.fillStyle = '#475569';
      ctx.font = '600 13px Inter, Arial, sans-serif';
      ctx.fillText(BUSINESS_INFO.shortTagline, 148, 96);

      ctx.fillStyle = '#334155';
      ctx.font = '13px Inter, Arial, sans-serif';
      ctx.fillText(BUSINESS_INFO.addressPlaceholder, 48, 134);
      ctx.fillText(
        `Phone: ${BUSINESS_INFO.phoneDisplay} / ${BUSINESS_INFO.secondaryPhoneDisplay}`,
        48,
        156
      );

      // Right-aligned SERVICE RECEIPT badge
      ctx.fillStyle = '#102A43';
      ctx.font = 'bold 22px Inter, Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('SERVICE RECEIPT', width - 48, 76);

      ctx.fillStyle = '#334155';
      ctx.font = '600 14px Inter, Arial, sans-serif';
      ctx.fillText(`Receipt No: ${receiptNo}`, width - 48, 104);
      ctx.fillText(`Date: ${formatDisplayDate(receiptDate)}`, width - 48, 126);
      ctx.fillText(`Payment: ${paymentMode}`, width - 48, 148);
      ctx.textAlign = 'left';

      // Divider
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(48, 184);
      ctx.lineTo(width - 48, 184);
      ctx.stroke();

      // Customer & Technician details box
      ctx.fillStyle = '#F7F9FC';
      ctx.fillRect(48, 202, width - 96, 105);
      ctx.strokeStyle = '#D9E2EC';
      ctx.lineWidth = 1;
      ctx.strokeRect(48, 202, width - 96, 105);

      ctx.fillStyle = '#64748B';
      ctx.font = 'bold 11px Inter, Arial, sans-serif';
      ctx.fillText('BILLED TO CUSTOMER', 66, 224);
      ctx.fillText('ATTENDED BY', width / 2 + 24, 224);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 16px Inter, Arial, sans-serif';
      ctx.fillText(customerName.trim() || 'Walk-in / Residential Customer', 66, 248);
      ctx.font = '14px Inter, Arial, sans-serif';
      ctx.fillStyle = '#334155';
      ctx.fillText(`Phone: ${customerPhone.trim() || '-'}`, 66, 270);
      ctx.fillText(
        `Area / Address: ${(customerAddress.trim() || 'Chennai').slice(0, 48)}`,
        66,
        292
      );

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 15px Inter, Arial, sans-serif';
      ctx.fillText(technicianName.trim() || 'VR AC Technicians Team', width / 2 + 24, 248);
      ctx.font = '14px Inter, Arial, sans-serif';
      ctx.fillStyle = '#334155';
      ctx.fillText(`Mode: ${paymentMode}`, width / 2 + 24, 270);

      // Table Header
      const tableTop = 328;
      ctx.fillStyle = '#102A43';
      ctx.fillRect(48, tableTop, width - 96, tableHeaderHeight);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 13px Inter, Arial, sans-serif';
      ctx.fillText('#', 64, tableTop + 27);
      ctx.fillText('Service Description', 100, tableTop + 27);
      ctx.textAlign = 'right';
      ctx.fillText('Qty', 580, tableTop + 27);
      ctx.fillText('Rate', 710, tableTop + 27);
      ctx.fillText('Amount', width - 64, tableTop + 27);
      ctx.textAlign = 'left';

      // Table Rows
      let y = tableTop + tableHeaderHeight;
      items.forEach((item, idx) => {
        if (idx % 2 === 1) {
          ctx.fillStyle = '#F8FAFC';
          ctx.fillRect(48, y, width - 96, rowHeight);
        }
        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(48, y + rowHeight);
        ctx.lineTo(width - 48, y + rowHeight);
        ctx.stroke();

        const lineTotal = Math.max(0, item.qty) * Math.max(0, item.rate);

        ctx.fillStyle = '#475569';
        ctx.font = '14px Inter, Arial, sans-serif';
        ctx.fillText(String(idx + 1), 64, y + 30);

        ctx.fillStyle = '#0F172A';
        ctx.font = '600 14px Inter, Arial, sans-serif';
        ctx.fillText((item.description || 'AC Service').slice(0, 48), 100, y + 30);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#334155';
        ctx.font = '14px Inter, Arial, sans-serif';
        ctx.fillText(String(item.qty), 580, y + 30);
        ctx.fillText(formatInr(item.rate), 710, y + 30);

        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 14px Inter, Arial, sans-serif';
        ctx.fillText(formatInr(lineTotal), width - 64, y + 30);
        ctx.textAlign = 'left';

        y += rowHeight;
      });

      // Totals Section
      const totalsY = y + 26;
      ctx.textAlign = 'right';
      ctx.fillStyle = '#475569';
      ctx.font = '14px Inter, Arial, sans-serif';
      ctx.fillText('Subtotal:', 730, totalsY);
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 14px Inter, Arial, sans-serif';
      ctx.fillText(formatInr(subtotal), width - 64, totalsY);

      if (discountAmount > 0) {
        ctx.fillStyle = '#475569';
        ctx.font = '14px Inter, Arial, sans-serif';
        ctx.fillText('Discount:', 730, totalsY + 26);
        ctx.fillStyle = '#B45309';
        ctx.font = '600 14px Inter, Arial, sans-serif';
        ctx.fillText(`- ${formatInr(discountAmount)}`, width - 64, totalsY + 26);
      }

      const boxY = totalsY + (discountAmount > 0 ? 44 : 20);
      ctx.fillStyle = '#102A43';
      ctx.fillRect(width - 360, boxY, 312, 46);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px Inter, Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('GRAND TOTAL', width - 342, boxY + 29);
      ctx.textAlign = 'right';
      ctx.fillText(formatInr(grandTotal), width - 64, boxY + 29);
      ctx.textAlign = 'left';

      // Footer Notes
      const footerY = height - 95;
      ctx.strokeStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.moveTo(48, footerY);
      ctx.lineTo(width - 48, footerY);
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.font = '13px Inter, Arial, sans-serif';
      ctx.fillText((notes.trim() || '').slice(0, 92), 48, footerY + 28);

      ctx.fillStyle = '#102A43';
      ctx.font = 'bold 13px Inter, Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('Authorized Signature', width - 48, footerY + 46);
      ctx.textAlign = 'left';

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${receiptNo || 'VR-Receipt'}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloadingPng(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      {/* Left: Mobile & PC Friendly Receipt Form */}
      <div className="no-print space-y-5 rounded border border-slate-200 bg-white p-5 sm:p-6 xl:col-span-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-navy-dark">Receipt Generator</h2>
            <p className="text-sm text-slate-600">
              Fill service details to print PDF or save PNG
            </p>
          </div>
          <button
            type="button"
            onClick={resetReceipt}
            className="site-btn-outline !min-h-[40px] !px-3 !py-1.5 !text-sm"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>New</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="rcpt-no" className="mb-1 block text-sm font-semibold text-navy-dark">
              Receipt No.
            </label>
            <input
              id="rcpt-no"
              type="text"
              value={receiptNo}
              onChange={(e) => setReceiptNo(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="rcpt-date" className="mb-1 block text-sm font-semibold text-navy-dark">
              Date
            </label>
            <input
              id="rcpt-date"
              type="date"
              value={receiptDate}
              onChange={(e) => setReceiptDate(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="rcpt-cust-name"
              className="mb-1 block text-sm font-semibold text-navy-dark"
            >
              Customer Name
            </label>
            <input
              id="rcpt-cust-name"
              type="text"
              placeholder="Customer full name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label
              htmlFor="rcpt-cust-phone"
              className="mb-1 block text-sm font-semibold text-navy-dark"
            >
              Customer Phone
            </label>
            <input
              id="rcpt-cust-phone"
              type="tel"
              placeholder="e.g. 98XXX XXXXX"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="rcpt-cust-addr"
            className="mb-1 block text-sm font-semibold text-navy-dark"
          >
            Customer Locality / Address
          </label>
          <input
            id="rcpt-cust-addr"
            type="text"
            placeholder="e.g. Selayur, Chennai"
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            className="site-input !min-h-[42px]"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="rcpt-tech"
              className="mb-1 block text-sm font-semibold text-navy-dark"
            >
              Attended By (Optional)
            </label>
            <input
              id="rcpt-tech"
              type="text"
              placeholder="Technician name"
              value={technicianName}
              onChange={(e) => setTechnicianName(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="rcpt-pay" className="mb-1 block text-sm font-semibold text-navy-dark">
              Payment Mode
            </label>
            <select
              id="rcpt-pay"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              className="site-input !min-h-[42px]"
            >
              <option value="Cash">Cash</option>
              <option value="UPI / GPay">UPI / GPay</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Card">Card</option>
            </select>
          </div>
        </div>

        {/* Service Items Builder */}
        <div className="border-t border-slate-200 pt-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-bold text-navy-dark">Service Line Items</h3>
            <button
              type="button"
              onClick={addItem}
              className="site-btn-primary !min-h-[38px] !px-3 !py-1.5 !text-sm"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Item</span>
            </button>
          </div>

          <div className="space-y-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-2.5 rounded border border-slate-200 bg-ice-bg p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Item #{idx + 1}
                  </span>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove item ${idx + 1}`}
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  list="vr-service-presets"
                  value={item.description}
                  onChange={(e) => updateItem(item.id, { description: e.target.value })}
                  placeholder="Service or spare part description"
                  className="site-input !min-h-[40px] !text-sm"
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">Qty</label>
                    <input
                      type="number"
                      min={1}
                      value={item.qty}
                      onChange={(e) =>
                        updateItem(item.id, { qty: Math.max(1, Number(e.target.value) || 1) })
                      }
                      className="site-input !min-h-[40px] !text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Rate (Rs.)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="10"
                      value={item.rate}
                      onChange={(e) =>
                        updateItem(item.id, { rate: Math.max(0, Number(e.target.value) || 0) })
                      }
                      className="site-input !min-h-[40px] !text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <datalist id="vr-service-presets">
            {AC_SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title} />
            ))}
            <option value="Copper Pipe & Insulation" />
            <option value="Outdoor Wall Bracket" />
            <option value="Capacitor Replacement" />
          </datalist>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="rcpt-discount"
              className="mb-1 block text-sm font-semibold text-navy-dark"
            >
              Discount (Rs.)
            </label>
            <input
              id="rcpt-discount"
              type="number"
              min={0}
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="rcpt-notes" className="mb-1 block text-sm font-semibold text-navy-dark">
              Receipt Note
            </label>
            <input
              id="rcpt-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
        </div>
      </div>

      {/* Right: Export Actions + Printable Live Receipt Sheet */}
      <div className="space-y-4 xl:col-span-7">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded border border-slate-200 bg-white p-4">
          <p className="text-sm font-semibold text-navy-dark">
            Live Receipt Preview (Print PDF or Download PNG)
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="site-btn-primary !min-h-[42px] !px-4 !text-sm"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              disabled={downloadingPng}
              onClick={() => void handleDownloadImage()}
              className="site-btn-warm !min-h-[42px] !px-4 !text-sm disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{downloadingPng ? 'Generating...' : 'Download PNG'}</span>
            </button>
          </div>
        </div>

        {/* Printable Receipt Sheet */}
        <div
          id="vr-receipt-sheet"
          className="overflow-hidden rounded border border-slate-300 bg-white"
        >
          <div className="h-2.5 bg-navy-dark" />

          <div className="p-5 sm:p-8">
            {/* Receipt Header */}
            <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-start">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src="/images/vr-logo.png"
                    alt="VR AC Technicians logo"
                    className="h-11 w-auto object-contain"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-navy-dark">{BUSINESS_INFO.name}</h3>
                    <p className="text-xs font-semibold text-slate-600">
                      {BUSINESS_INFO.shortTagline}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-700">{BUSINESS_INFO.addressPlaceholder}</p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  Phone: {BUSINESS_INFO.phoneDisplay} / {BUSINESS_INFO.secondaryPhoneDisplay}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-lg font-bold tracking-wide text-navy-dark">SERVICE RECEIPT</p>
                <p className="mt-1.5 text-sm font-semibold text-slate-700">
                  Receipt No: <span className="text-navy-dark">{receiptNo}</span>
                </p>
                <p className="mt-0.5 text-sm text-slate-700">
                  Date: {formatDisplayDate(receiptDate)}
                </p>
                <p className="mt-0.5 text-sm text-slate-700">Payment: {paymentMode}</p>
              </div>
            </div>

            {/* Customer & Technician Details */}
            <div className="mt-5 grid gap-4 rounded border border-slate-200 bg-ice-bg p-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Billed To Customer
                </p>
                <p className="mt-1 text-base font-bold text-navy-dark">
                  {customerName.trim() || 'Walk-in / Customer'}
                </p>
                <p className="mt-0.5 text-sm text-slate-700">
                  Phone: {customerPhone.trim() || '-'}
                </p>
                <p className="mt-0.5 text-sm text-slate-700">
                  Address: {customerAddress.trim() || 'Chennai'}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Attended By
                </p>
                <p className="mt-1 text-base font-bold text-navy-dark">
                  {technicianName.trim() || BUSINESS_INFO.name}
                </p>
                <p className="mt-0.5 text-sm text-slate-700">Payment Mode: {paymentMode}</p>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="mt-6 overflow-x-auto rounded border border-slate-200">
              <table className="site-table !text-sm">
                <thead>
                  <tr>
                    <th className="w-10">#</th>
                    <th>Service Description</th>
                    <th className="text-right">Qty</th>
                    <th className="text-right">Rate</th>
                    <th className="text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, idx) => {
                    const lineTotal = Math.max(0, item.qty) * Math.max(0, item.rate);
                    return (
                      <tr key={item.id}>
                        <td className="text-slate-500">{idx + 1}</td>
                        <td className="font-semibold text-navy-dark">
                          {item.description || 'AC Service'}
                        </td>
                        <td className="text-right">{item.qty}</td>
                        <td className="text-right">{formatInr(item.rate)}</td>
                        <td className="text-right font-bold text-navy-dark">
                          {formatInr(lineTotal)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="mt-5 flex flex-col items-end space-y-2">
              <div className="flex w-full max-w-xs justify-between text-sm text-slate-700">
                <span>Subtotal</span>
                <span className="font-semibold text-navy-dark">{formatInr(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex w-full max-w-xs justify-between text-sm text-slate-700">
                  <span>Discount</span>
                  <span className="font-semibold text-warm">- {formatInr(discountAmount)}</span>
                </div>
              )}
              <div className="flex w-full max-w-xs items-center justify-between rounded bg-navy-dark px-4 py-3 text-base font-bold text-white">
                <span>GRAND TOTAL</span>
                <span>{formatInr(grandTotal)}</span>
              </div>
            </div>

            {/* Footer Note & Signature */}
            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 text-sm text-slate-600 sm:flex-row sm:items-end">
              <p className="max-w-md">{notes}</p>
              <p className="shrink-0 font-bold text-navy-dark">Authorized Signature</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
