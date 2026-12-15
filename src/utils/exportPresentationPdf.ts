import { jsPDF } from 'jspdf';
import { domToCanvas } from 'modern-screenshot';
import { BRAND_ASSETS } from '../data/jewelleryData';

export interface PdfExportProgress {
  current: number;
  total: number;
}

const waitFrames = (count = 2) =>
  new Promise<void>((resolve) => {
    const step = (remaining: number) => {
      if (remaining <= 0) {
        resolve();
        return;
      }
      window.requestAnimationFrame(() => step(remaining - 1));
    };
    step(count);
  });

const waitForImages = async (container: HTMLElement) => {
  const imgs = Array.from(container.querySelectorAll('img')).filter((img) => {
    const cls = typeof img.className === 'string' ? img.className : '';
    return !cls.includes('opacity-0');
  });

  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        window.setTimeout(done, 3000);
      });
    }),
  );
};

async function renderOffscreenSlide(html: string): Promise<HTMLCanvasElement> {
  const host = document.createElement('div');
  host.setAttribute('data-pdf-slide-host', 'true');
  host.style.position = 'fixed';
  host.style.left = '-20000px';
  host.style.top = '0';
  host.style.width = '1440px';
  host.style.height = '810px';
  host.style.overflow = 'hidden';
  host.style.pointerEvents = 'none';
  host.style.zIndex = '-1';
  host.innerHTML = html;

  document.body.appendChild(host);

  try {
    const slideEl = host.firstElementChild as HTMLElement;
    await waitForImages(slideEl);
    await waitFrames(3);

    return await domToCanvas(slideEl, {
      width: 1440,
      height: 810,
      scale: 2,
      backgroundColor: '#FAF9F6',
      maximumCanvasSize: 16384,
      timeout: 15000,
    });
  } finally {
    host.remove();
  }
}

function buildCoverSlideHtml(logoSrc: string, heroFirstViewDataUrl: string): string {
  return `
    <div style="width:1440px;height:810px;background:#FAF9F6;color:#161514;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,sans-serif;position:relative;display:flex;align-items:center;justify-content:space-between;padding:64px 72px;box-sizing:border-box;overflow:hidden;">
      <div style="position:absolute;inset:24px;border:1px solid #E5E2DC;pointer-events:none;"></div>
      <div style="position:absolute;top:-140px;right:-120px;width:540px;height:540px;border-radius:9999px;background:radial-gradient(circle,rgba(142,115,62,0.11),transparent 70%);pointer-events:none;"></div>

      <!-- Left Column: Logo & Option 01 Title -->
      <div style="position:relative;z-index:2;width:450px;display:flex;flex-direction:column;justify-content:space-between;height:100%;padding:28px 0;box-sizing:border-box;">
        <div>
          <img src="${logoSrc}" alt="Al Hashimi Pearls" style="height:88px;width:auto;object-fit:contain;filter:invert(1);" />
        </div>

        <div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
            <span style="display:inline-block;width:32px;height:1px;background:#8E733E;"></span>
            <span style="font-size:11px;font-weight:600;letter-spacing:0.24em;text-transform:uppercase;color:#8E733E;">
              Website Design Presentation
            </span>
          </div>

          <h1 style="margin:0;font-family:'Playfair Display',Georgia,serif;font-size:70px;line-height:1.02;font-weight:500;letter-spacing:-0.02em;color:#161514;">
            Option 01
          </h1>

          <p style="margin:14px 0 0 0;font-family:'Playfair Display',Georgia,serif;font-size:24px;line-height:1.25;font-weight:400;color:#4C4742;">
            Al Hashimi Pearls · Editorial Flagship
          </p>

          <p style="margin:22px 0 0 0;font-size:13.5px;line-height:1.75;font-weight:400;color:#6B6560;max-width:390px;">
            A refined editorial luxury storefront crafted around natural Bahraini pearls, rare gemstones, and architectural split storytelling.
          </p>
        </div>

        <div style="border-top:1px solid #E5E2DC;padding-top:18px;display:flex;flex-direction:column;gap:7px;font-size:10.5px;letter-spacing:0.16em;text-transform:uppercase;color:#7A746E;">
          <div>01 · Cover &amp; First View Showcase</div>
          <div>02 · Complete Full-Page Preview</div>
          <div>03 · Closing Note</div>
        </div>
      </div>

      <!-- Right Column: Laptop Mockup Displaying Option 01 First View -->
      <div style="position:relative;z-index:2;width:790px;display:flex;flex-direction:column;align-items:center;justify-content:center;">
        <!-- Laptop Lid / Screen -->
        <div style="width:716px;background:#141414;border-radius:18px 18px 4px 4px;padding:15px 15px 18px 15px;box-sizing:border-box;border:2px solid #2C2A27;box-shadow:0 32px 64px -18px rgba(22,21,20,0.28);position:relative;">
          <!-- Camera Dot -->
          <div style="width:6px;height:6px;border-radius:9999px;background:#3A3835;margin:0 auto 10px auto;"></div>
          <!-- Website Viewport -->
          <div style="width:100%;aspect-ratio:16/10;overflow:hidden;background:#141414;border-radius:4px;border:1px solid #2A2825;">
            <img src="${heroFirstViewDataUrl}" alt="Option 01 First View" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block;" />
          </div>
        </div>

        <!-- Laptop Aluminum Base -->
        <div style="width:788px;height:18px;background:linear-gradient(180deg,#E2DFD9 0%,#C2BEB5 58%,#9B968D 100%);border-radius:2px 2px 14px 14px;position:relative;box-shadow:0 18px 34px -8px rgba(22,21,20,0.32);">
          <div style="width:94px;height:5px;background:#9A958C;border-radius:0 0 6px 6px;margin:0 auto;"></div>
        </div>
      </div>
    </div>
  `;
}

function buildThanksSlideHtml(logoSrc: string): string {
  return `
    <div style="width:1440px;height:810px;background:#141414;color:#FFFFFF;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,sans-serif;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px;box-sizing:border-box;text-align:center;overflow:hidden;">
      <div style="position:absolute;inset:26px;border:1px solid rgba(192,164,131,0.28);pointer-events:none;"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(circle at center,rgba(192,164,131,0.12),transparent 60%);pointer-events:none;"></div>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;max-width:780px;">
        <img src="${logoSrc}" alt="Al Hashimi Pearls" style="height:82px;width:auto;object-fit:contain;margin-bottom:36px;" />

        <div style="width:56px;height:1px;background:#C0A483;margin-bottom:30px;"></div>

        <h2 style="margin:0;font-family:'Playfair Display',Georgia,serif;font-size:78px;line-height:1.06;font-weight:400;letter-spacing:-0.01em;color:#FFFFFF;">
          Thanks for Watching
        </h2>

        <p style="margin:24px 0 0 0;font-size:12px;letter-spacing:0.26em;text-transform:uppercase;color:#C0A483;">
          Al Hashimi Pearls · Option 01 Presentation
        </p>
      </div>
    </div>
  `;
}

export async function exportPresentationPdf(
  onProgress?: (progress: PdfExportProgress) => void,
): Promise<void> {
  const rootEl = document.documentElement;
  const prevScrollY = window.scrollY;

  const sections = Array.from(
    document.querySelectorAll<HTMLElement>('[data-pdf-section]'),
  ).filter((el) => el.offsetHeight > 0 && el.offsetWidth > 0);

  if (sections.length === 0) {
    throw new Error('No sections found to export.');
  }

  const totalSteps = sections.length + 2; // Sections + Cover + Closing
  rootEl.setAttribute('data-pdf-capture', 'true');

  try {
    if ('fonts' in document && document.fonts?.ready) {
      await document.fonts.ready;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    await waitFrames(3);

    const sectionCanvases: HTMLCanvasElement[] = [];

    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      onProgress?.({ current: i + 1, total: totalSteps });

      if (i > 0) {
        section.scrollIntoView({ behavior: 'auto', block: 'center' });
        await waitFrames(3);
      }

      await waitForImages(section);
      await waitFrames(2);

      const rectWidth = Math.max(section.getBoundingClientRect().width, 320);
      const scale = Math.min(2.2, Math.max(1.75, 2200 / rectWidth));

      const canvas = await domToCanvas(section, {
        scale,
        backgroundColor: '#FFFFFF',
        maximumCanvasSize: 16384,
        timeout: 15000,
        filter: (node) => {
          if (node instanceof HTMLElement && node.dataset.pdfHide === 'true') {
            return false;
          }
          return true;
        },
        onCloneEachNode: (cloned) => {
          if (cloned instanceof HTMLElement) {
            const cls = typeof cloned.className === 'string' ? cloned.className : '';
            if (cloned.tagName === 'VIDEO') {
              cloned.style.opacity = '0';
              cloned.style.visibility = 'hidden';
            }
            if (!cls.includes('opacity-0') && !cls.includes('pointer-events-none')) {
              if (cloned.style.opacity && Number.parseFloat(cloned.style.opacity) < 1) {
                cloned.style.opacity = '1';
              }
              if (
                cloned.style.transform &&
                cloned.style.transform !== 'none' &&
                !cls.includes('-translate-') &&
                !cls.includes('translate-')
              ) {
                cloned.style.transform = 'none';
              }
            }
          }
        },
      });

      sectionCanvases.push(canvas);
    }

    // Step: Render Page 1 Cover Slide (Logo + Option 01 + Laptop with Hero First View)
    onProgress?.({ current: sections.length + 1, total: totalSteps });
    const heroFirstViewDataUrl = sectionCanvases[0].toDataURL('image/jpeg', 0.94);
    const coverCanvas = await renderOffscreenSlide(
      buildCoverSlideHtml(BRAND_ASSETS.transparentLogo, heroFirstViewDataUrl),
    );

    // Step: Render Page 3 Closing Slide (Thanks for Watching)
    onProgress?.({ current: totalSteps, total: totalSteps });
    const thanksCanvas = await renderOffscreenSlide(
      buildThanksSlideHtml(BRAND_ASSETS.transparentLogo),
    );

    // Assemble 3-Page Presentation PDF
    const slideWidthMm = 297;
    const slideHeightMm = 167; // 16:9 HD Landscape Slide

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: [slideWidthMm, slideHeightMm],
      compress: true,
    });

    // PAGE 1: Cover Slide
    pdf.addImage(
      coverCanvas.toDataURL('image/jpeg', 0.94),
      'JPEG',
      0,
      0,
      slideWidthMm,
      slideHeightMm,
      undefined,
      'FAST',
    );

    // PAGE 2: Complete Full-Page Preview of Option 01 (stitched seamlessly edge-to-edge)
    const fullPageWidthMm = 297;
    const sectionHeightsMm = sectionCanvases.map(
      (c) => fullPageWidthMm * (c.height / Math.max(c.width, 1)),
    );
    const rawTotalHeightMm = sectionHeightsMm.reduce((acc, h) => acc + h, 0);
    // Keep strictly within PDF 1.7 max 5,080mm height limit
    const heightScale = rawTotalHeightMm > 4800 ? 4800 / rawTotalHeightMm : 1;
    const page2WidthMm = fullPageWidthMm * heightScale;
    const page2HeightMm = rawTotalHeightMm * heightScale;

    pdf.addPage([page2WidthMm, page2HeightMm], page2HeightMm > page2WidthMm ? 'portrait' : 'landscape');

    let cursorY = 0;
    for (let i = 0; i < sectionCanvases.length; i++) {
      const h = sectionHeightsMm[i] * heightScale;
      pdf.addImage(
        sectionCanvases[i].toDataURL('image/jpeg', 0.92),
        'JPEG',
        0,
        cursorY,
        page2WidthMm,
        h,
        undefined,
        'FAST',
      );
      cursorY += h;
    }

    // PAGE 3: Thanks for Watching
    pdf.addPage([slideWidthMm, slideHeightMm], 'landscape');
    pdf.addImage(
      thanksCanvas.toDataURL('image/jpeg', 0.94),
      'JPEG',
      0,
      0,
      slideWidthMm,
      slideHeightMm,
      undefined,
      'FAST',
    );

    pdf.save('Al-Hashimi-Pearls-Option-01-Presentation-HD.pdf');
  } finally {
    rootEl.removeAttribute('data-pdf-capture');
    window.scrollTo({ top: prevScrollY, behavior: 'auto' });
  }
}
