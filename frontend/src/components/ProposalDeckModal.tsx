'use client';

import React, { useState, useEffect } from 'react';
import { X, Printer, Sparkles, Loader2, MapPin, Calendar } from 'lucide-react';
import { api } from '@/lib/api';

interface ProposalDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: any[];
  initialAiImageUrl?: string | null;
  pricingBreakdown?: {
    rentalSubtotal?: number;
    transportCost?: number;
    installCost?: number;
    grandTotal?: number;
  } | null;
}

export const ProposalDeckModal: React.FC<ProposalDeckModalProps> = ({
  isOpen,
  onClose,
  selectedItems,
  initialAiImageUrl,
  pricingBreakdown,
}) => {
  const [eventTitle, setEventTitle] = useState('Bespoke Celebration Proposal');
  const [venueName, setVenueName] = useState('Atlantis The Royal, Dubai');
  const [eventDate, setEventDate] = useState('2027-01-05');
  const [aiImageUrl, setAiImageUrl] = useState<string | null>(initialAiImageUrl || null);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState('');

  useEffect(() => {
    if (initialAiImageUrl) setAiImageUrl(initialAiImageUrl);
  }, [initialAiImageUrl]);

  if (!isOpen) return null;

  const primaryTheme = selectedItems[0]?.theme || 'Royal Luxury';
  const rentalSubtotal =
    pricingBreakdown?.rentalSubtotal ??
    selectedItems.reduce((sum, i) => sum + Number(i.price || i.clientPriceAed || 0) * Number(i.quantity || 1), 0);
  const grandTotal = pricingBreakdown?.grandTotal ?? rentalSubtotal;

  const handleGenerateAiForDeck = async () => {
    if (selectedItems.length === 0) return;
    setGeneratingAi(true);
    try {
      const itemSummary = selectedItems
        .map((i) => `${i.name}${i.category?.name ? ` (${i.category.name})` : ''}`)
        .join(', ');
      const res = await api.generateImage({
        itemIds: selectedItems.map((i) => i.id),
        itemDetails: selectedItems.slice(0, 8).map((i) => ({
          id: i.id,
          name: i.name,
          theme: i.theme,
          category: i.category?.name || (typeof i.category === 'string' ? i.category : ''),
          coverImage: i.coverImage,
        })),
        prompt: `Luxury wedding & event setup featuring ${itemSummary}`,
        visualTheme: primaryTheme,
        aspectRatio: '16:9',
      } as any);
      if (res?.resultUrl) {
        setAiImageUrl(res.resultUrl);
      }
    } catch (err) {
      console.error('Proposal AI image error:', err);
    } finally {
      setGeneratingAi(false);
    }
  };

  const getPlacementLabel = (item: any) => {
    const cat = String(item?.category?.name || item?.category || '').toLowerCase();
    const nm = String(item?.name || '').toLowerCase();
    if (cat.includes('entrance') || cat.includes('welcome') || nm.includes('arch') || nm.includes('entrance')) {
      return 'Front Entrance & Central Aisle';
    }
    if (cat.includes('stage') || nm.includes('stage') || nm.includes('backdrop') || nm.includes('led')) {
      return 'Back Center Main Stage';
    }
    if (cat.includes('mandap') || cat.includes('swing') || cat.includes('jhoola') || nm.includes('mandap')) {
      return 'Center Ceremonial Platform';
    }
    if (cat.includes('bar') || cat.includes('photobooth') || nm.includes('bar') || nm.includes('photobooth')) {
      return 'Side Perimeter Activation Zone';
    }
    if (cat.includes('lounge') || cat.includes('furniture') || cat.includes('seating')) {
      return 'Symmetrical Mid-Ground Seating';
    }
    return 'Curated Venue Focal Zone';
  };

  const setupDateLabel = (() => {
    try {
      const d = new Date(eventDate);
      if (!isNaN(d.getTime())) {
        d.setDate(d.getDate() - 1);
        return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      }
    } catch {}
    return 'Day Before Event';
  })();

  const eventDateLabel = (() => {
    try {
      const d = new Date(eventDate);
      if (!isNaN(d.getTime())) {
        return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      }
    } catch {}
    return eventDate;
  })();

  const handleDownloadPdf = async () => {
    const deckEl = document.getElementById('proposal-print-deck');
    if (!deckEl || downloadingPdf) return;
    setDownloadingPdf(true);
    setPdfProgress('Preparing slides...');

    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      // Wait for all images inside the deck to finish loading
      const imgs = Array.from(deckEl.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise<void>((resolve) => {
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            setTimeout(done, 4000);
          });
        })
      );

      const slides = Array.from(deckEl.querySelectorAll<HTMLElement>('.proposal-slide'));
      if (slides.length === 0) return;

      // Exact 16:9 widescreen PDF (960pt x 540pt = 13.333in x 7.5in)
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'pt',
        format: [960, 540],
        compress: true,
      });

      for (let i = 0; i < slides.length; i++) {
        setPdfProgress(`Rendering ${i + 1}/${slides.length}...`);
        const slide = slides[i];
        const canvas = await html2canvas(slide, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: null,
          logging: false,
          windowWidth: 1280,
          onclone: (clonedDoc) => {
            const clonedSlides = clonedDoc.querySelectorAll<HTMLElement>('.proposal-slide');
            const target = clonedSlides[i];
            if (target) {
              target.style.borderRadius = '0px';
              target.style.width = '1280px';
              target.style.height = '720px';
              target.style.maxWidth = 'none';
            }
          },
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.94);
        if (i > 0) pdf.addPage([960, 540], 'landscape');
        pdf.addImage(imgData, 'JPEG', 0, 0, 960, 540, undefined, 'FAST');
      }

      const safeTitle = (eventTitle || 'Four-Seasons-Proposal')
        .replace(/[^a-z0-9]+/gi, '-')
        .replace(/^-+|-+$/g, '');
      pdf.save(`${safeTitle || 'Four-Seasons-Proposal'}.pdf`);
    } catch (err) {
      console.error('Direct PDF generation failed, falling back to print:', err);
      window.print();
    } finally {
      setDownloadingPdf(false);
      setPdfProgress('');
    }
  };

  const displayVisual =
    aiImageUrl || selectedItems[0]?.coverImage || '/reference_assets/luxury_mandap_twilight.jpg';

  const paletteSwatches = [
    { hex: '#F0EFF2', bg: '#F0EFF2', text: '#4E1E14' },
    { hex: '#FFECE1', bg: '#FFECE1', text: '#4E1E14' },
    { hex: '#FFF7F1', bg: '#FFF7F1', text: '#4E1E14' },
    { hex: '#B56F4F', bg: '#B56F4F', text: '#FFFFFF' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm overflow-y-auto p-3 sm:p-6">
      {/* Print Stylesheet: renders #proposal-print-deck as exact 16:9 landscape slides */}
      <style>{`
        @media print {
          @page {
            size: 13.333in 7.5in;
            margin: 0;
          }
          body * {
            visibility: hidden !important;
          }
          #proposal-print-deck,
          #proposal-print-deck * {
            visibility: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          #proposal-print-deck {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .proposal-slide {
            page-break-after: always !important;
            break-after: page !important;
            width: 13.333in !important;
            height: 7.5in !important;
            margin: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
          }
          .proposal-slide:last-child {
            page-break-after: auto !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="max-w-5xl mx-auto space-y-5">
        {/* Top Controls Bar (hidden when printing) */}
        <div className="no-print sticky top-2 z-20 bg-white border border-[#E2D4B7] rounded-2xl p-4 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1 text-xs">
            <div>
              <label className="font-bold text-[#785E1A] block mb-0.5">Event Title</label>
              <input
                type="text"
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-[#DDD5C7] bg-[#FAF8F5] text-[#1E1A16]"
              />
            </div>
            <div>
              <label className="font-bold text-[#785E1A] block mb-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Venue
              </label>
              <input
                type="text"
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-[#DDD5C7] bg-[#FAF8F5] text-[#1E1A16]"
              />
            </div>
            <div>
              <label className="font-bold text-[#785E1A] block mb-0.5 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Event Date
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-[#DDD5C7] bg-[#FAF8F5] text-[#1E1A16]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleGenerateAiForDeck}
              disabled={generatingAi}
              className="px-4 py-2.5 rounded-xl bg-[#4E1E14] hover:bg-[#6E2C1E] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              {generatingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-[#FFECE1]" />}
              <span>{generatingAi ? 'Generating AI...' : aiImageUrl ? 'Regenerate AI Visual' : 'Generate AI Visual'}</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="gold-gradient-btn px-5 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-md disabled:opacity-70"
            >
              {downloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Printer className="w-3.5 h-3.5" />
              )}
              <span>{downloadingPdf ? (pdfProgress || 'Generating PDF...') : 'Download Proposal PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl border border-[#DDD5C7] text-[#474036] hover:bg-[#FAF8F5]"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Slide Proposal Deck (Exact Ajman_Excellence_Award Proposal Format) */}
        <div id="proposal-print-deck" className="space-y-6 pb-8">
          {/* SLIDE 1: COVER PAGE */}
          <div className="proposal-slide relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#4E1E14] text-white flex flex-col justify-between p-10 sm:p-14">
            {/* Concentric Pearl & Ripple Motif */}
            <div className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[38%] aspect-square rounded-full border border-[#D4A78E]/50 bg-[#6A3022]/35 flex items-center justify-center pointer-events-none">
              <div className="w-[68%] aspect-square rounded-full border border-[#D4A78E]/60 bg-[#834231]/55 flex items-center justify-center">
                <div className="w-[40%] aspect-square rounded-full bg-[#FFF7F1] shadow-2xl" />
              </div>
            </div>

            <div className="relative z-10 max-w-xl my-auto space-y-4">
              <span className="text-[11px] font-bold tracking-[0.35em] text-[#D4A78E] uppercase block">
                E V E N T &nbsp; P R O P O S A L
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-white">
                {eventTitle}
              </h1>
              <p className="text-base sm:text-xl text-[#E8C5B3] font-medium">
                {primaryTheme} Edition &nbsp;|&nbsp; Bespoke Decor &amp; Production
              </p>
              <p className="text-xs sm:text-sm text-white/85 pt-1">
                {venueName} &nbsp;|&nbsp; {eventDate}
              </p>
            </div>

            <div className="relative z-10 text-xs text-[#D4A78E]">
              Prepared by Four Seasons Events Organizers
            </div>
          </div>

          {/* SLIDE 2: EVENT OVERVIEW & SCOPE OF WORK */}
          <div className="proposal-slide relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#FFF7F1] text-[#4E1E14] flex flex-col justify-between">
            <div className="h-2.5 w-full bg-[#B56F4F]" />

            <div className="flex-1 px-10 sm:px-14 py-8 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E1E14] mb-5">
                  Event overview
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7">
                  {[
                    { label: 'Venue', value: venueName },
                    { label: 'Event date', value: eventDate },
                    { label: 'Theme', value: primaryTheme },
                    { label: 'Estimated total', value: `AED ${Number(grandTotal).toLocaleString()}` },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl bg-[#FFECE1] border border-[#DFC0AE] p-4 space-y-1.5"
                    >
                      <span className="text-xs font-bold text-[#7C3F28] block">{card.label}</span>
                      <span className="text-xs sm:text-sm font-medium text-[#4E1E14] block leading-snug">
                        {card.value}
                      </span>
                    </div>
                  ))}
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[#7C3F28] mb-3">
                  Scope of work covered in this proposal
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-[#4E1E14]">
                  {selectedItems.map((it) => (
                    <div key={it.id} className="flex items-start gap-2">
                      <span className="text-[#B56F4F] font-bold">•</span>
                      <span>
                        {it.name} ({it.category?.name || 'Decor'}) × {it.quantity || 1}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-start gap-2">
                    <span className="text-[#B56F4F] font-bold">•</span>
                    <span>Dedicated on-site setup, lighting &amp; dismantling crew</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#B56F4F] font-bold">•</span>
                    <span>AI-visualized spatial styling &amp; production coordination</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#B56F4F] pt-3 border-t border-[#EEDBD0]">
                <span>Four Seasons Events Organizers &nbsp;|&nbsp; {eventTitle}</span>
                <span>2</span>
              </div>
            </div>
          </div>

          {/* SLIDE 3: DESIGN CONCEPT & AI CONCEPT VISUAL */}
          <div className="proposal-slide relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#FFF7F1] text-[#4E1E14] flex flex-col justify-between">
            <div className="h-2.5 w-full bg-[#B56F4F]" />

            <div className="flex-1 px-10 sm:px-14 py-8 flex flex-col justify-between">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
                <div className="lg:col-span-5 space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E1E14]">
                    Design concept: {primaryTheme}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4E1E14]/90 leading-relaxed">
                    Crafted specifically for {venueName}, this bespoke concept harmonizes your{' '}
                    {selectedItems.length} selected atelier pieces into one cohesive architectural
                    celebration.
                  </p>
                  <p className="text-xs sm:text-sm text-[#4E1E14]/90 leading-relaxed">
                    Warm ivory tones, sculpted floral installations, and layered ambient lighting
                    carry seamlessly from the grand entrance to the ceremonial centerpiece.
                  </p>

                  <div className="pt-2">
                    <span className="text-xs font-bold text-[#7C3F28] block mb-2">Colour palette</span>
                    <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-[#EEDBD0] w-fit">
                      {paletteSwatches.map((sw) => (
                        <div
                          key={sw.hex}
                          className="w-14 h-14 rounded-full flex items-center justify-center text-[9px] font-bold border border-[#E5D7CE]"
                          style={{ backgroundColor: sw.bg, color: sw.text }}
                        >
                          {sw.hex}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-2xl overflow-hidden border-2 border-[#DFC0AE] shadow-xl bg-[#1A0D09] relative">
                    <div className="aspect-video w-full bg-[#1A0D09]">
                      <img
                        src={displayVisual}
                        alt="AI Concept Render"
                        crossOrigin={displayVisual.startsWith('http') ? 'anonymous' : undefined}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="px-4 py-2 bg-[#4E1E14] text-[#FFF7F1] text-[11px] flex items-center justify-between">
                      <span className="font-semibold">
                        {aiImageUrl ? 'AI-Generated Full-Venue Render (16:9)' : 'Primary Concept Preview'}
                      </span>
                      <span className="text-[#E8C5B3]">{selectedItems.length} Selected Assets</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#B56F4F] pt-3 border-t border-[#EEDBD0]">
                <span>Four Seasons Events Organizers &nbsp;|&nbsp; {eventTitle}</span>
                <span>3</span>
              </div>
            </div>
          </div>

          {/* SLIDE 4: INVENTORY SPECIFICATION & INVESTMENT TABLE */}
          <div className="proposal-slide relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#FFF7F1] text-[#4E1E14] flex flex-col justify-between">
            <div className="h-2.5 w-full bg-[#B56F4F]" />

            <div className="flex-1 px-10 sm:px-14 py-8 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E1E14] mb-5">
                  Selected inventory &amp; commercial summary
                </h2>

                <div className="rounded-xl overflow-hidden border border-[#DFC0AE]">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#4E1E14] text-[#FFF7F1]">
                        <th className="py-2.5 px-4 font-bold">Element / Asset</th>
                        <th className="py-2.5 px-4 font-bold">Category</th>
                        <th className="py-2.5 px-4 font-bold">Theme</th>
                        <th className="py-2.5 px-4 font-bold text-center">Qty</th>
                        <th className="py-2.5 px-4 font-bold text-right">Estimate (AED)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedItems.map((it, idx) => {
                        const unitPrice = Number(it.price || it.clientPriceAed || 0);
                        const qty = Number(it.quantity || 1);
                        return (
                          <tr
                            key={it.id}
                            className={idx % 2 === 0 ? 'bg-[#FFECE1]' : 'bg-white'}
                          >
                            <td className="py-2.5 px-4 font-bold text-[#4E1E14]">{it.name}</td>
                            <td className="py-2.5 px-4 text-[#7C3F28]">{it.category?.name || 'Decor'}</td>
                            <td className="py-2.5 px-4">{it.theme || primaryTheme}</td>
                            <td className="py-2.5 px-4 text-center">{qty}</td>
                            <td className="py-2.5 px-4 text-right font-bold">
                              AED {(unitPrice * qty).toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="bg-[#4E1E14] text-[#FFF7F1]">
                        <td colSpan={4} className="py-3 px-4 font-bold text-right">
                          Estimated Grand Total (incl. logistics &amp; setup)
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-[#FFECE1]">
                          AED {Number(grandTotal).toLocaleString()}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#B56F4F] pt-3 border-t border-[#EEDBD0]">
                <span>Four Seasons Events Organizers &nbsp;|&nbsp; {eventTitle}</span>
                <span>4</span>
              </div>
            </div>
          </div>

          {/* SLIDES 5..N: INDIVIDUAL ELEMENT SPECIFICATION SLIDES (Ajman Page 18 style) */}
          {selectedItems.map((it, idx) => {
            const unitPrice = Number(it.price || it.clientPriceAed || 0);
            const qty = Number(it.quantity || 1);
            const slideNo = 5 + idx;
            return (
              <div
                key={it.id}
                className="proposal-slide relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#FFF7F1] text-[#4E1E14] flex flex-col justify-between"
              >
                <div className="h-2.5 w-full bg-[#B56F4F]" />

                <div className="flex-1 px-10 sm:px-14 py-7 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E1E14] mb-4">
                      {it.name}
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-4">
                      {/* Left: Large Item Visual */}
                      <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#DFC0AE] bg-[#1A0D09] h-56 sm:h-72">
                        <img
                          src={it.coverImage || '/reference_assets/hero_mandap_red.jpg'}
                          alt={it.name}
                          crossOrigin={String(it.coverImage || '').startsWith('http') ? 'anonymous' : undefined}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Right: Technical Specification Card */}
                      <div className="lg:col-span-5 rounded-xl border border-[#DFC0AE] bg-white p-4 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-[#7C3F28] pb-2 mb-3 border-b border-[#EEDBD0]">
                            Technical Specification
                          </div>
                          <table className="w-full text-xs text-left border-collapse">
                            <tbody>
                              <tr className="border-b border-[#F3E6DD]">
                                <td className="py-2 font-bold text-[#7C3F28]">Category</td>
                                <td className="py-2 text-right font-medium">{it.category?.name || 'Atelier Decor'}</td>
                              </tr>
                              <tr className="border-b border-[#F3E6DD]">
                                <td className="py-2 font-bold text-[#7C3F28]">Theme</td>
                                <td className="py-2 text-right font-medium">{it.theme || primaryTheme}</td>
                              </tr>
                              <tr className="border-b border-[#F3E6DD]">
                                <td className="py-2 font-bold text-[#7C3F28]">Placement Zone</td>
                                <td className="py-2 text-right font-medium">{getPlacementLabel(it)}</td>
                              </tr>
                              <tr className="border-b border-[#F3E6DD]">
                                <td className="py-2 font-bold text-[#7C3F28]">Quantity</td>
                                <td className="py-2 text-right font-medium">{qty} No.</td>
                              </tr>
                              <tr className="border-b border-[#F3E6DD]">
                                <td className="py-2 font-bold text-[#7C3F28]">Unit Rate</td>
                                <td className="py-2 text-right font-medium">AED {unitPrice.toLocaleString()}</td>
                              </tr>
                              <tr>
                                <td className="py-2 font-bold text-[#4E1E14]">Line Total</td>
                                <td className="py-2 text-right font-bold text-[#B56F4F]">
                                  AED {(unitPrice * qty).toLocaleString()}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="mt-3 pt-2 border-t border-[#EEDBD0] text-[10px] text-[#7C3F28]">
                          In-house inventory owned &amp; installed by Four Seasons Events Organizers
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-1 text-xs sm:text-sm text-[#4E1E14]">
                      <li>• Positioned at: {getPlacementLabel(it)} for optimal guest flow and visual symmetry</li>
                      <li>• Custom-finished to harmonize with the {primaryTheme} palette at {venueName}</li>
                      <li>• Full rigging, transport, on-site installation, and post-event dismantling included</li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#B56F4F] pt-3 border-t border-[#EEDBD0]">
                    <span>Four Seasons Events Organizers &nbsp;|&nbsp; {eventTitle}</span>
                    <span>{slideNo}</span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* PROPOSED SCHEDULE SLIDE (Ajman Page 19 style) */}
          <div className="proposal-slide relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#FFF7F1] text-[#4E1E14] flex flex-col justify-between">
            <div className="h-2.5 w-full bg-[#B56F4F]" />

            <div className="flex-1 px-10 sm:px-14 py-8 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4E1E14] mb-6">
                  Proposed schedule
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                  <div className="rounded-xl bg-[#FFECE1] border border-[#DFC0AE] p-5 space-y-2 min-h-[210px]">
                    <span className="text-sm font-bold text-[#7C3F28] block">Setup day</span>
                    <span className="text-base font-bold text-[#B56F4F] block">{setupDateLabel}</span>
                    <p className="text-xs sm:text-sm text-[#4E1E14]/90 leading-relaxed pt-1">
                      All installation, rigging, screens, stage, seating, floral styling, and technical checks.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FFECE1] border border-[#DFC0AE] p-5 space-y-2 min-h-[210px]">
                    <span className="text-sm font-bold text-[#7C3F28] block">Event day</span>
                    <span className="text-base font-bold text-[#B56F4F] block">{eventDateLabel}</span>
                    <p className="text-xs sm:text-sm text-[#4E1E14]/90 leading-relaxed pt-1">
                      Ceremony, lighting cues, floral touch-ups, hospitality coordination, and full production support.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FFECE1] border border-[#DFC0AE] p-5 space-y-2 min-h-[210px]">
                    <span className="text-sm font-bold text-[#7C3F28] block">Dismantling and handover</span>
                    <span className="text-base font-bold text-[#B56F4F] block">After the event</span>
                    <p className="text-xs sm:text-sm text-[#4E1E14]/90 leading-relaxed pt-1">
                      Careful removal of all structures and equipment followed by clean venue handover.
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#7C3F28]">
                  Venue access for preparation is coordinated with {venueName} prior to event day.
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#B56F4F] pt-3 border-t border-[#EEDBD0]">
                <span>Four Seasons Events Organizers &nbsp;|&nbsp; {eventTitle}</span>
                <span>{5 + selectedItems.length}</span>
              </div>
            </div>
          </div>

          {/* FINAL SLIDE: THANK YOU (Ajman Page 20 style) */}
          <div className="proposal-slide relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#4E1E14] text-white flex flex-col justify-center p-10 sm:p-16">
            <div className="max-w-xl space-y-3">
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white">
                Thank you
              </h2>
              <p className="text-base sm:text-lg text-[#E8C5B3]">
                Four Seasons Events Organizers &nbsp;|&nbsp; Dubai, UAE
              </p>
              <p className="text-xs sm:text-sm text-white/85 pt-1">
                4seasonsent.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
