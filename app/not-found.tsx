import Link from 'next/link';

export default function NotFound() {
  return <main id="main-content" className="site-main"><section className="story-section"><h1>ไม่พบหน้านี้</h1><div><p>ลิงก์อาจพิมพ์ผิด หรือหน้านี้ถูกย้ายไปแล้ว</p><Link className="pseo-home-link" href="/">กลับหน้าแรก</Link></div></section></main>;
}
