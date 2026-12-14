'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Calendar, Download, Printer, RotateCcw, SlidersHorizontal } from 'lucide-react';

interface FieldCalibration {
  fontSize: number;
  offsetX: number;
  offsetY: number;
}

type CalibratedFieldKey = 'fullName' | 'dates' | 'issueDate' | 'refNo' | 'signatory';

const DEFAULT_CALIBRATION: Record<CalibratedFieldKey, FieldCalibration> = {
  fullName: { fontSize: 34, offsetX: 0, offsetY: 0 },
  dates: { fontSize: 21, offsetX: 0, offsetY: 0 },
  issueDate: { fontSize: 17, offsetX: 0, offsetY: 0 },
  refNo: { fontSize: 14, offsetX: 0, offsetY: 0 },
  signatory: { fontSize: 15, offsetX: 0, offsetY: 0 },
};

const FIELD_LABELS: Record<CalibratedFieldKey, string> = {
  fullName: 'Technician Full Name',
  dates: 'From / To Employment Dates',
  issueDate: 'Certificate Issue Date',
  refNo: 'Certificate / Ref. No.',
  signatory: 'Signatory Names & Designations',
};

function makeCertId(): string {
  const y = new Date().getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `VR-CERT-${y}-${suffix}`;
}

function getTodayFormatted(): string {
  return new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatIsoDateToDisplay(iso: string): string {
  if (!iso) return '';
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

const CANVAS_W = 1400;
const CANVAS_H = 990;

export function CertificateGeneratorClient() {
  const [certId, setCertId] = useState<string>(() => makeCertId());
  const [issueDate, setIssueDate] = useState<string>(() => getTodayFormatted());
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [leftSignatoryName, setLeftSignatoryName] = useState('REJOHN VINCE');
  const [leftSignatoryDesignation, setLeftSignatoryDesignation] = useState('CEO');
  const [signatoryName, setSignatoryName] = useState('RIJO VINCE');
  const [signatoryDesignation, setSignatoryDesignation] = useState('MANAGING DIRECTOR');

  const [calibratorOpen, setCalibratorOpen] = useState(true);
  const [selectedField, setSelectedField] = useState<CalibratedFieldKey>('fullName');
  const [calibration, setCalibration] =
    useState<Record<CalibratedFieldKey, FieldCalibration>>(DEFAULT_CALIBRATION);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const sealRef = useRef<HTMLImageElement | null>(null);
  const sigRejohnRef = useRef<HTMLImageElement | null>(null);
  const sigRijoRef = useRef<HTMLImageElement | null>(null);
  const [logoReady, setLogoReady] = useState(false);
  const [sealReady, setSealReady] = useState(false);
  const [sigsReady, setSigsReady] = useState(0);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      logoRef.current = img;
      setLogoReady(true);
    };
    img.src = '/images/vr-logo.png';

    const seal = new Image();
    seal.crossOrigin = 'anonymous';
    seal.onload = () => {
      sealRef.current = seal;
      setSealReady(true);
    };
    seal.src = '/images/vr-seal.png';

    const sigLeft = new Image();
    sigLeft.crossOrigin = 'anonymous';
    sigLeft.onload = () => {
      sigRejohnRef.current = sigLeft;
      setSigsReady((c) => c + 1);
    };
    sigLeft.src = '/images/sig-rejohn.jpg';

    const sigRight = new Image();
    sigRight.crossOrigin = 'anonymous';
    sigRight.onload = () => {
      sigRijoRef.current = sigRight;
      setSigsReady((c) => c + 1);
    };
    sigRight.src = '/images/sig-rijo.jpg';
  }, []);

  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

  const drawCertificate = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      const W = CANVAS_W;
      const H = CANVAS_H;

      // Warm off-white certificate paper background
      ctx.fillStyle = '#FCFBF7';
      ctx.fillRect(0, 0, W, H);

      // Outer & inner navy border frames
      ctx.strokeStyle = '#102A43';
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(36, 36, W - 72, H - 72);

      // Subtle background watermark logo
      if (logoRef.current) {
        ctx.save();
        ctx.globalAlpha = 0.06;
        const wmW = 860;
        const wmH = (logoRef.current.height / Math.max(1, logoRef.current.width)) * wmW;
        ctx.drawImage(logoRef.current, (W - wmW) / 2, (H - wmH) / 2 + 25, wmW, wmH);
        ctx.restore();
      }

      // Top center official logo + brand heading
      if (logoRef.current) {
        const logoH = 92;
        const logoW = (logoRef.current.width / Math.max(1, logoRef.current.height)) * logoH;
        ctx.drawImage(logoRef.current, (W - logoW) / 2, 74, logoW, logoH);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#102A43';
      ctx.font = 'bold 31px Inter, Arial, sans-serif';
      ctx.fillText('VR AC TECHNICIANS', W / 2, 204);

      ctx.fillStyle = '#475569';
      ctx.font = '600 17px Inter, Arial, sans-serif';
      ctx.fillText('AC Specialists and Technicians', W / 2, 232);

      // Left Ref. No. with underline (Calibratable)
      const refCal = calibration.refNo;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#102A43';
      ctx.font = 'bold 15px Inter, Arial, sans-serif';
      ctx.fillText('Ref. No:', 104, 330);

      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(168, 334);
      ctx.lineTo(352, 334);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#0F2D52';
      ctx.font = `bold ${refCal.fontSize}px Inter, Arial, sans-serif`;
      ctx.fillText(certId || '', 260 + refCal.offsetX, 326 + refCal.offsetY);

      // Right Issue Date with underline (Calibratable)
      const dateCal = calibration.issueDate;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#102A43';
      ctx.font = 'bold 20px Inter, Arial, sans-serif';
      ctx.fillText('Date:', W - 304, 330);

      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(W - 246, 334);
      ctx.lineTo(W - 96, 334);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#0F2D52';
      ctx.font = `600 ${dateCal.fontSize}px Inter, Arial, sans-serif`;
      ctx.fillText(issueDate || '', W - 171 + dateCal.offsetX, 326 + dateCal.offsetY);

      // Main Certificate Title
      ctx.textAlign = 'center';
      ctx.fillStyle = '#102A43';
      ctx.font = 'bold 42px Georgia, "Times New Roman", serif';
      ctx.fillText('SERVICE CERTIFICATE', W / 2, 404);

      // Decorative diamond divider with end circles
      ctx.strokeStyle = '#102A43';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 200, 434);
      ctx.lineTo(W / 2 - 22, 434);
      ctx.moveTo(W / 2 + 22, 434);
      ctx.lineTo(W / 2 + 200, 434);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(W / 2 - 203, 434, 3.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(W / 2 + 203, 434, 3.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#102A43';
      ctx.save();
      ctx.translate(W / 2, 434);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-9, -9, 18, 18);
      ctx.restore();

      // Body copy
      ctx.fillStyle = '#1E293B';
      ctx.font = '26px Georgia, "Times New Roman", serif';
      ctx.fillText('This is to certify that', W / 2, 490);

      // Candidate Full Name line + Calibratable Name
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 330, 554);
      ctx.lineTo(W / 2 + 330, 554);
      ctx.stroke();

      const nameCal = calibration.fullName;
      ctx.fillStyle = '#0F2D52';
      ctx.font = `bold ${nameCal.fontSize}px Georgia, "Times New Roman", serif`;
      ctx.fillText(
        fullName || 'Technician Full Name',
        W / 2 + nameCal.offsetX,
        544 + nameCal.offsetY
      );

      // Employment line
      ctx.fillStyle = '#1E293B';
      ctx.font = '24px Georgia, "Times New Roman", serif';
      ctx.fillText(
        'was employed with VR AC TECHNICIANS as an AC Technician from',
        W / 2,
        604
      );

      // From / To underlines + Calibratable Dates
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 245, 664);
      ctx.lineTo(W / 2 - 22, 664);
      ctx.moveTo(W / 2 + 22, 664);
      ctx.lineTo(W / 2 + 245, 664);
      ctx.stroke();

      ctx.fillStyle = '#1E293B';
      ctx.font = '24px Georgia, "Times New Roman", serif';
      ctx.fillText('to', W / 2, 662);
      ctx.fillText('.', W / 2 + 252, 664);

      const datesCal = calibration.dates;
      ctx.fillStyle = '#0F2D52';
      ctx.font = `600 ${datesCal.fontSize}px Inter, Arial, sans-serif`;
      ctx.fillText(
        fromDate.trim() || 'Start Date',
        W / 2 - 134 + datesCal.offsetX,
        654 + datesCal.offsetY
      );
      ctx.fillText(
        toDate.trim() || 'End Date',
        W / 2 + 134 + datesCal.offsetX,
        654 + datesCal.offsetY
      );

      // Character & closing paragraph
      ctx.fillStyle = '#1E293B';
      ctx.font = '24px Georgia, "Times New Roman", serif';
      ctx.fillText(
        'We found the technician hardworking, punctual, sincere, and of good moral',
        W / 2,
        718
      );
      ctx.fillText(
        'character. We wish them all the best in their future endeavors.',
        W / 2,
        766
      );

      // Bottom-left & Bottom-right Signatory Blocks (Calibratable)
      const sigCal = calibration.signatory;
      const leftSigX = 270 + sigCal.offsetX;
      const rightSigX = W - 270 + sigCal.offsetX;
      const sigBaseY = 872 + sigCal.offsetY;

      // Exact signature images above lines (multiply blends white background onto paper)
      const drawSigImg = (img: HTMLImageElement | null, cx: number, bottomY: number) => {
        if (!img) return;
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        const sigH = 68;
        const sigW = (img.width / Math.max(1, img.height)) * sigH;
        ctx.drawImage(img, cx - sigW / 2, bottomY - sigH, sigW, sigH);
        ctx.restore();
      };

      drawSigImg(sigRejohnRef.current, leftSigX, sigBaseY - 22);
      drawSigImg(sigRijoRef.current, rightSigX, sigBaseY - 22);

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(leftSigX - 110, sigBaseY - 26);
      ctx.lineTo(leftSigX + 110, sigBaseY - 26);
      ctx.moveTo(rightSigX - 110, sigBaseY - 26);
      ctx.lineTo(rightSigX + 110, sigBaseY - 26);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#102A43';
      ctx.font = `bold ${sigCal.fontSize}px Inter, Arial, sans-serif`;
      ctx.fillText(leftSignatoryName.trim() || 'REJOHN VINCE', leftSigX, sigBaseY);
      ctx.fillText(signatoryName.trim() || 'RIJO VINCE', rightSigX, sigBaseY);

      ctx.fillStyle = '#102A43';
      ctx.font = `bold ${Math.max(11, sigCal.fontSize - 1)}px Inter, Arial, sans-serif`;
      ctx.fillText(leftSignatoryDesignation.trim() || 'CEO', leftSigX, sigBaseY + 24);
      ctx.fillText(
        signatoryDesignation.trim() || 'MANAGING DIRECTOR',
        rightSigX,
        sigBaseY + 24
      );

      // Bottom-center circular VR AC Technicians Chennai seal
      if (sealRef.current) {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        const sealSize = 132;
        ctx.drawImage(sealRef.current, (W - sealSize) / 2, 800, sealSize, sealSize);
        ctx.restore();
      }
    },
    [
      calibration,
      certId,
      fromDate,
      fullName,
      issueDate,
      leftSignatoryDesignation,
      leftSignatoryName,
      signatoryDesignation,
      signatoryName,
      toDate,
    ]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawCertificate(ctx);
  }, [drawCertificate, logoReady, sealReady, sigsReady]);

  function handleDownloadPng() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    const safeName = (fullName || certId || 'VR-Certificate').replace(/\s+/g, '-');
    link.download = `${safeName}-Certificate.png`;
    link.href = dataUrl;
    link.click();
  }

  function handlePrintPdf() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const win = window.open('', '_blank', 'width=1100,height=800');
    if (!win) {
      window.print();
      return;
    }
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${certId} - VR AC Technicians Certificate</title>
          <style>
            @page { size: A4 landscape; margin: 8mm; }
            body { margin: 0; display: flex; align-items: center; justify-content: center; background: #fff; }
            img { width: 100%; max-width: 100%; height: auto; }
          </style>
        </head>
        <body>
          <img src="${dataUrl}" onload="window.print();" />
        </body>
      </html>
    `);
    win.document.close();
  }

  function updateCalibration(patch: Partial<FieldCalibration>) {
    setCalibration((prev) => ({
      ...prev,
      [selectedField]: { ...prev[selectedField], ...patch },
    }));
  }

  const activeCal = calibration[selectedField];

  return (
    <div className="grid w-full min-w-0 gap-6 xl:grid-cols-12">
      {/* Left Column: Certificate Inputs & Manual Text Calibrator */}
      <div className="no-print -mx-4 w-[calc(100%+2rem)] min-w-0 space-y-5 border-y border-slate-200 bg-white p-5 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-6 xl:col-span-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-navy-dark">Certificate Generator</h2>
            <p className="text-sm text-slate-600">
              Admin-only Service / Experience Certificate builder
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCertId(makeCertId());
              setIssueDate(getTodayFormatted());
            }}
            className="site-btn-outline !min-h-[38px] !px-3 !py-1.5 !text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New ID</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cert-id" className="mb-1 block text-sm font-semibold text-navy-dark">
              Certificate / Ref. No.
            </label>
            <input
              id="cert-id"
              type="text"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="cert-date" className="mb-1 block text-sm font-semibold text-navy-dark">
              Issue Date
            </label>
            <input
              id="cert-date"
              type="text"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cert-fname" className="mb-1 block text-sm font-semibold text-navy-dark">
              First Name
            </label>
            <input
              id="cert-fname"
              type="text"
              placeholder="e.g. Rajesh"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="cert-lname" className="mb-1 block text-sm font-semibold text-navy-dark">
              Last Name
            </label>
            <input
              id="cert-lname"
              type="text"
              placeholder="e.g. Kumar"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cert-from" className="mb-1 block text-sm font-semibold text-navy-dark">
              Employed From
            </label>
            <div className="relative">
              <input
                id="cert-from"
                type="text"
                placeholder="e.g. 10 Jan 2023"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="site-input !min-h-[42px] !pr-11"
              />
              <span
                title="Choose Employed From date from calendar"
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-slate-500 transition-colors hover:bg-sky-50 hover:text-navy-dark"
              >
                <Calendar className="pointer-events-none h-4 w-4" aria-hidden="true" />
                <input
                  id="cert-from-picker"
                  type="date"
                  aria-label="Choose Employed From date from calendar"
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker?.();
                    } catch {
                      // Ignore if showPicker is unsupported
                    }
                  }}
                  onChange={(e) => {
                    if (e.target.value) setFromDate(formatIsoDateToDisplay(e.target.value));
                  }}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </span>
            </div>
          </div>
          <div>
            <label htmlFor="cert-to" className="mb-1 block text-sm font-semibold text-navy-dark">
              Employed To
            </label>
            <div className="relative">
              <input
                id="cert-to"
                type="text"
                placeholder="e.g. 10 Dec 2026"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="site-input !min-h-[42px] !pr-11"
              />
              <span
                title="Choose Employed To date from calendar"
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-slate-500 transition-colors hover:bg-sky-50 hover:text-navy-dark"
              >
                <Calendar className="pointer-events-none h-4 w-4" aria-hidden="true" />
                <input
                  id="cert-to-picker"
                  type="date"
                  aria-label="Choose Employed To date from calendar"
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker?.();
                    } catch {
                      // Ignore if showPicker is unsupported
                    }
                  }}
                  onChange={(e) => {
                    if (e.target.value) setToDate(formatIsoDateToDisplay(e.target.value));
                  }}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cert-lsign" className="mb-1 block text-sm font-semibold text-navy-dark">
              Left Signatory Name
            </label>
            <input
              id="cert-lsign"
              type="text"
              value={leftSignatoryName}
              onChange={(e) => setLeftSignatoryName(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="cert-ldesig" className="mb-1 block text-sm font-semibold text-navy-dark">
              Left Designation
            </label>
            <input
              id="cert-ldesig"
              type="text"
              value={leftSignatoryDesignation}
              onChange={(e) => setLeftSignatoryDesignation(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="cert-sign" className="mb-1 block text-sm font-semibold text-navy-dark">
              Right Signatory Name
            </label>
            <input
              id="cert-sign"
              type="text"
              value={signatoryName}
              onChange={(e) => setSignatoryName(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
          <div>
            <label htmlFor="cert-desig" className="mb-1 block text-sm font-semibold text-navy-dark">
              Right Designation
            </label>
            <input
              id="cert-desig"
              type="text"
              value={signatoryDesignation}
              onChange={(e) => setSignatoryDesignation(e.target.value)}
              className="site-input !min-h-[42px]"
            />
          </div>
        </div>

        {/* Manual Text Size & Position Calibrator */}
        <div className="rounded border border-slate-200 bg-ice-bg p-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setCalibratorOpen((v) => !v)}
              className="flex items-center gap-2 text-sm font-bold text-navy-dark"
            >
              <SlidersHorizontal className="h-4 w-4 text-sky" aria-hidden="true" />
              <span>Text Size &amp; Position Calibrator</span>
            </button>
            <button
              type="button"
              onClick={() => setCalibration(DEFAULT_CALIBRATION)}
              className="text-xs font-semibold text-steel hover:underline"
            >
              Reset All
            </button>
          </div>

          {calibratorOpen && (
            <div className="mt-4 space-y-3.5 border-t border-slate-200 pt-3.5">
              <div>
                <label
                  htmlFor="cal-field"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Select Text Field to Adjust
                </label>
                <select
                  id="cal-field"
                  value={selectedField}
                  onChange={(e) => setSelectedField(e.target.value as CalibratedFieldKey)}
                  className="site-input !min-h-[40px] !text-sm"
                >
                  {(Object.keys(FIELD_LABELS) as CalibratedFieldKey[]).map((key) => (
                    <option key={key} value={key}>
                      {FIELD_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
                  <span>Font Size</span>
                  <span>{activeCal.fontSize}px</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={56}
                  value={activeCal.fontSize}
                  onChange={(e) => updateCalibration({ fontSize: Number(e.target.value) })}
                  className="w-full accent-navy-dark"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
                  <span>Horizontal Position (X)</span>
                  <span>{activeCal.offsetX}px</span>
                </div>
                <input
                  type="range"
                  min={-150}
                  max={150}
                  value={activeCal.offsetX}
                  onChange={(e) => updateCalibration({ offsetX: Number(e.target.value) })}
                  className="w-full accent-navy-dark"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
                  <span>Vertical Position (Y)</span>
                  <span>{activeCal.offsetY}px</span>
                </div>
                <input
                  type="range"
                  min={-120}
                  max={120}
                  value={activeCal.offsetY}
                  onChange={(e) => updateCalibration({ offsetY: Number(e.target.value) })}
                  className="w-full accent-navy-dark"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Live Certificate Preview & Download */}
      <div className="min-w-0 w-full space-y-4 xl:col-span-7">
        <div className="no-print -mx-4 flex w-[calc(100%+2rem)] flex-wrap items-center justify-between gap-3 border-y border-slate-200 bg-white p-4 sm:mx-0 sm:w-full sm:rounded sm:border">
          <p className="text-sm font-semibold text-navy-dark">
            Live Certificate Preview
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
              onClick={handleDownloadPng}
              className="site-btn-warm !min-h-[42px] !px-4 !text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Certificate (PNG)</span>
            </button>
          </div>
        </div>

        <div className="-mx-4 w-[calc(100%+2rem)] overflow-hidden border-y border-slate-300 bg-white p-2 sm:mx-0 sm:w-full sm:rounded sm:border sm:p-4">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            className="h-auto w-full rounded-sm border border-slate-200"
          />
        </div>
      </div>
    </div>
  );
}
