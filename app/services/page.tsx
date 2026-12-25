import Link from 'next/link';
import SiteLinks from '@/components/site-links';
import { PseoHeader } from '@/components/pseo-page';
import { site } from '@/lib/site';
import { pseoService } from '@/lib/pseo';
import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata('บริการ ' + site.name, pseoService.description, '/services/');

export default function ServicesPage() {
  return <div className="pseo-shell"><PseoHeader /><main id="main-content" className="pseo-main"><section className="pseo-index-hero"><h1>เริ่มจากงานเดียว<br />ที่วัดผลได้</h1><p>หน้านี้บอกว่าบริการแรกที่วางไว้เริ่มอย่างไรและจะได้อะไร ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p></section><section className="pseo-section"><Link className="pseo-index-card" href={`/services/${pseoService.slug}/`}><div><p className="pseo-eyebrow">{pseoService.name}</p><h2>{pseoService.title}</h2><p>{pseoService.intent}</p></div><span aria-hidden="true">↗</span></Link></section><footer className="pseo-footer"><span>{site.name}</span><span>ยังไม่เปิดรับงาน</span><SiteLinks /></footer></main></div>;
}
