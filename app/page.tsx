import Link from 'next/link';
import type { ReactNode } from 'react';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

// Page structure: a patient chart. A chart band of fields (buyer / offer / status) opens the record, the content
// sits in stacked chart tabs divided by a pulse line, and readiness closes as a review-boundary note.

const pad = (value: number) => String(value).padStart(2, '0');

function Artifact() {
  return <div className="artifact artifact-clinical" aria-hidden="true"><div className="clinical-pulse"><i /><i /><i /><i /><i /></div><strong>SAFETY FIRST / EVIDENCE NEXT</strong><small>qualified review boundary</small></div>;
}

function PulseLine() {
  return (
    <svg className="chart-pulse" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <polyline points="0,24 520,24 548,24 562,6 580,44 598,14 612,24 640,24 1200,24" />
    </svg>
  );
}

function ChartTab({ tab, id, labelledBy, className, children }: Readonly<{ tab: number; id?: string; labelledBy: string; className?: string; children: ReactNode }>) {
  return (
    <section id={id} className={`chart-tab${className ? ` ${className}` : ''}`} aria-labelledby={labelledBy}>
      <p className="chart-tab-label" aria-hidden="true"><span>TAB</span> {pad(tab)}</p>
      <div className="chart-tab-body">{children}</div>
    </section>
  );
}

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;

  return (
    <div className={`site-shell archetype-${site.design.archetype} chart-page`} data-site={site.slug}>
      <header className="site-header chart-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{pad(site.number)}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="site-main chart-main">
        <section id="top" className="chart-intake" aria-labelledby="chart-title">
          <dl className="chart-band" aria-label="ขอบเขตของ vertical">
            <div className="chart-band-id"><dt>CHART</dt><dd>{pad(site.number)}</dd></div>
            <div><dt>สำหรับใคร</dt><dd><LangText text={site.buyer} /></dd></div>
            <div><dt>เริ่มจาก</dt><dd><LangText text={site.offer} /></dd></div>
            <div><dt>สถานะ</dt><dd><LangText text={readiness.label} /></dd></div>
          </dl>

          <div className="chart-hero">
            <div className="chart-hero-copy">
              <h1 id="chart-title"><LangText text={site.promise} /></h1>
              <p className="hero-thesis"><LangText text={site.design.thesis} /></p>
              <div className="hero-actions">
                <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
                {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
              </div>
              {/* No portfolio link here: the readiness note below holds the page's one link to it (pSEO plan). */}
              {locked ? <p className="locked-note">{site.fit}</p> : null}
              <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="chart-vitals">
              <Artifact />
              <p className="artifact-caption" lang="en">{site.design.artifactCaption}</p>
            </div>
          </div>
        </section>

        <PulseLine />

        <ChartTab tab={1} labelledBy="problem-title" className="chart-tab-story">
          <h2 id="problem-title">โจทย์ที่ต้องทำให้เห็นชัด</h2>
          <p className="chart-story">{site.problem}</p>
        </ChartTab>

        <PulseLine />

        <ChartTab tab={2} id="offer" labelledBy="offer-title">
          <div className="chart-offer-intro"><h2 id="offer-title"><LangText text={site.offer} /></h2><p><LangText text={site.offerDetail} /></p></div>
          <div className="chart-fields">
            <div className="chart-field chart-field-wide">
              <span className="chart-field-label">ขอบเขตตั้งต้น</span>
              <ol className="chart-orders">{site.scope.map((item, index) => <li key={item}><b aria-hidden="true">02.{index + 1}</b><LangText text={item} /></li>)}</ol>
            </div>
            <div className="chart-field"><span className="chart-field-label">สิ่งที่ต้อง build</span><p><LangText text={site.asset} /></p></div>
            <div className="chart-field"><span className="chart-field-label">fit ตอนนี้</span><p><LangText text={site.fit} /></p></div>
          </div>
        </ChartTab>

        <PulseLine />

        <ChartTab tab={3} id="flow" labelledBy="flow-title" className="flow-section chart-tab-flow">
          <h2 id="flow-title">ขั้นตอนทำงาน</h2>
          <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
        </ChartTab>

        <PulseLine />

        <section id="readiness" className="chart-review" aria-labelledby="readiness-title">
          <p className="chart-review-tag" aria-hidden="true">REVIEW BOUNDARY</p>
          <div className="chart-review-grid">
            <div><h2 id="readiness-title">สถานะที่พูดได้ตรง ๆ</h2><p>หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p></div>
            <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <footer className="site-footer chart-footer"><span>SE / {site.name} · CHART {pad(site.number)}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
