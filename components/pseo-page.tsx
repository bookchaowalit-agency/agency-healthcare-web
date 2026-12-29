import Link from 'next/link';
import SiteLinks from '@/components/site-links';
import { readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { pseoService, type PseoService } from '@/lib/pseo';
import { serviceStructuredData } from '@/lib/structured-data';

export function PseoHeader() {
  return <header className="pseo-header"><Link className="pseo-brand" href="/"><span className="pseo-brand-mark" aria-hidden="true">{String(site.number).padStart(2, '0')}</span><span><strong>{site.name}</strong><small>{site.thaiName}</small></span></Link><nav className="pseo-nav" aria-label="เมนู service"><Link href="/">หน้าแรก</Link><Link href={`/services/${pseoService.slug}/`}>บริการ</Link></nav></header>;
}

export function PseoLandingPage({ service = pseoService }: { service?: PseoService }) {
  const readiness = readinessCopy(service.agencyStatus);
  const structuredDataJson = serviceStructuredData(service);
  return <div className="pseo-shell"><PseoHeader /><main id="main-content" className="pseo-main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson }} />
    <nav className="pseo-breadcrumb" aria-label="Breadcrumb"><Link href="/services/">บริการ</Link><span aria-hidden="true">/</span><strong aria-current="page">{service.name}</strong></nav>
    <section className="pseo-hero" aria-labelledby="pseo-title"><div><h1 id="pseo-title">{service.title}</h1><p className="pseo-lede">{service.context}</p><div className="pseo-actions"><Link className="pseo-button" href="/">กลับหน้าแรก</Link><a className="pseo-text-link" href="#readiness">ตอนนี้รับงานหรือยัง <span aria-hidden="true">↓</span></a></div></div><aside className="pseo-aside"><p className="pseo-eyebrow">เหมาะเมื่อคุณ</p><strong>{service.intent}</strong><dl><div><dt>เหมาะกับใคร</dt><dd>{service.buyer}</dd></div><div><dt>สถานะ</dt><dd>{readiness.label}</dd></div></dl></aside></section>
    <section className="pseo-section" aria-labelledby="workflow-title"><div className="pseo-section-heading"><div><h2 id="workflow-title">เริ่มอย่างไร</h2></div><p>เริ่มจากงานเรื่องเดียว เล็กพอจะวัดผลและตรวจรับได้ ก่อนตัดสินใจขยายต่อ</p></div><ol className="pseo-steps">{service.workflow.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol></section>
    <section className="pseo-section pseo-grid" aria-label="สิ่งที่จะได้และข้อจำกัด"><article className="pseo-card pseo-card-dark"><h2>สิ่งที่จะได้</h2><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></article><article className="pseo-card"><h2>สิ่งที่เรายังไม่อ้าง และข้อจำกัด</h2><ul>{service.evidence.map((item) => <li key={item}>{item}</li>)}</ul></article></section>
    <section id="readiness" className="pseo-section pseo-readiness" aria-labelledby="readiness-title"><div><h2 id="readiness-title">ตอนนี้ยังไม่เปิดรับงาน</h2></div><p>{service.readiness}</p></section>
    <footer className="pseo-footer"><span>{site.name}</span><span>{readiness.label} · ยังไม่เปิดรับงาน</span><SiteLinks /></footer>
  </main></div>;
}
