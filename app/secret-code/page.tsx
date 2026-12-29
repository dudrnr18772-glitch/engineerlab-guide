import type { Metadata } from "next";
import { Breadcrumbs, ExternalLink, FAQ, SecretCodeCard, SiteShell } from "../ui";
import { courses, partnerUrl, siteUrl, type FAQItem } from "../site-data";
import Link from "next/link";

const pageUrl = `${siteUrl}/secret-code/`;
const faqs: FAQItem[] = [
  { question: "회원가입할 때 시크릿코드를 입력하나요?", answer: "현재 회원가입에는 시크릿코드 입력 절차가 없습니다. 제휴 페이지에서 혜택 안내를 확인한 뒤 필요한 경우 가입하고 로그인하세요." },
  { question: "쿠폰 발급 여부는 어디에서 확인하나요?", answer: "로그인 후 마이페이지의 쿠폰 메뉴에서 보유 쿠폰과 사용 기간을 확인하세요. 표시되지 않으면 제휴 페이지의 발급 조건을 확인하세요." },
  { question: "기존 회원도 혜택을 받을 수 있나요?", answer: "기존 회원에게 제공되는 혜택은 공식 제휴 페이지의 대상 조건을 확인하세요. 로그인 후 쿠폰 발급 안내가 표시되는지 살펴보세요." },
  { question: "결제할 때 무엇을 확인하나요?", answer: "선택한 강의에 적용 가능한 쿠폰을 결제 화면에서 확인하고, 할인 후 금액과 교재 포함 여부를 살펴보세요." },
];

export const metadata: Metadata = {
  title: "엔지니어랩 제휴 할인쿠폰 확인 방법",
  description: "엔지니어랩 회원가입 시 시크릿코드 입력 절차가 없어졌습니다. 공식 제휴 페이지에서 혜택 안내를 확인하고 마이페이지 쿠폰함과 결제 화면에서 적용 조건을 살펴보세요.",
  alternates: { canonical: "/secret-code/" },
  openGraph: { title: "엔지니어랩 제휴 할인쿠폰 확인 방법", description: "제휴 페이지와 마이페이지에서 쿠폰 조건을 확인하는 순서를 안내합니다.", url: pageUrl, images: [{ url: `${siteUrl}/assets/og/engineerlab-guide-home.jpg`, width: 1200, height: 630, alt: "엔지니어랩 강의 안내" }] },
  twitter: { card: "summary_large_image", title: "엔지니어랩 제휴 할인쿠폰 확인 방법", description: "제휴 페이지와 쿠폰함에서 혜택을 확인하세요.", images: [`${siteUrl}/assets/og/engineerlab-guide-home.jpg`] },
};

const steps = [
  { title: "제휴 페이지 확인", text: "공식 제휴 페이지에서 현재 표시되는 혜택과 대상 조건을 확인하세요." },
  { title: "가입 또는 로그인", text: "신규 회원은 공식 안내에 따라 가입하고 기존 회원은 로그인하세요. 가입 화면에서 시크릿코드를 입력할 필요는 없습니다." },
  { title: "마이페이지 쿠폰 확인", text: "쿠폰 메뉴에서 보유 쿠폰, 사용 기간과 적용 가능한 상품을 확인하세요." },
  { title: "결제 화면 확인", text: "강의를 선택한 뒤 결제 화면에서 사용 가능한 쿠폰과 최종 결제 금액을 확인하세요." },
];

export default function CouponPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "엔지니어랩 제휴 할인쿠폰 확인 방법", url: pageUrl, inLanguage: "ko-KR", dateModified: "2026-12-29" };
  return <SiteShell currentPath="/secret-code/">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <section className="guide-hero coupon-hero"><div className="container"><Breadcrumbs current="제휴 할인쿠폰 안내" /><div className="coupon-hero-grid"><div><p className="eyebrow">COUPON GUIDE</p><h1>엔지니어랩 제휴 할인쿠폰 확인 방법</h1><p className="guide-lead">회원가입 시 시크릿코드 입력 절차는 없습니다. 제휴 페이지의 혜택 안내를 확인하고 로그인 후 마이페이지에서 쿠폰을 살펴보세요.</p></div><SecretCodeCard /></div></div></section>
    <div className="container guide-layout"><aside className="toc"><strong>목차</strong><a href="#steps">확인 순서</a><a href="#terms">사용 조건 확인</a><a href="#existing-members">기존 회원 안내</a><a href="#payment">결제 전 확인</a><a href="#faq">자주 묻는 질문</a></aside>
      <article className="guide-content">
        <section id="steps"><p className="section-kicker">확인 순서</p><h2>제휴 페이지에서 결제까지</h2><ol className="number-list">{steps.map((step, index) => <li key={step.title}><span>{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol><ExternalLink className="button primary" href={partnerUrl}>공식 제휴 페이지 확인하기</ExternalLink></section>
        <section id="terms" className="alert-box"><p className="section-kicker">사용 전 확인</p><h2>쿠폰 조건에서 살펴볼 항목</h2><ul><li>발급 대상과 발급 가능 기간</li><li>강의별 적용 가능 여부와 할인 금액</li><li>쿠폰 만료일과 다른 쿠폰의 중복 사용 여부</li><li>교재 포함 여부와 별도 구매 금액</li></ul><p>혜택과 조건은 공식 페이지 및 본인 쿠폰함에서 확인하세요.</p></section>
        <section id="existing-members"><p className="section-kicker">기존 회원</p><h2>이미 가입했다면</h2><p>기존 계정으로 로그인하고 마이페이지의 쿠폰 메뉴를 확인하세요. 발급 대상이나 보유 쿠폰에 대한 문의는 공식 고객센터를 이용하세요.</p></section>
        <section id="payment" className="checklist-box"><p className="section-kicker">결제 전</p><h2>쿠폰 적용 후 결제금액 확인</h2><ul>{["쿠폰함에서 발급 여부와 만료일 확인", "선택한 강의에 사용할 수 있는 쿠폰 확인", "할인 적용 후 최종 결제금액 확인"].map(item => <li key={item}><span aria-hidden="true"></span>{item}</li>)}</ul><ExternalLink className="button primary" href={partnerUrl}>제휴 혜택 확인하기</ExternalLink></section>
        <section><p className="section-kicker">강의 살펴보기</p><h2>과정별 안내</h2><div className="related-links">{courses.map(course => <Link key={course.slug} href={`/${course.slug}/`}><strong>{course.name}</strong><span>{course.title} →</span></Link>)}</div></section>
        <section id="faq"><p className="section-kicker">자주 묻는 질문</p><h2>제휴 쿠폰 확인</h2><FAQ items={faqs} /></section>
      </article>
    </div>
  </SiteShell>;
}
