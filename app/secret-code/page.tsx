import type { Metadata } from "next";
import { Breadcrumbs, ExternalLink, FAQ, SiteShell } from "../ui";
import { CouponSteps } from "../coupon-steps";
import { courses, partnerUrl, siteUrl } from "../site-data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "엔지니어랩 할인쿠폰 발급 방법과 사용 순서",
  description: "엔지니어랩 제휴 할인쿠폰을 신규·기존 회원이 확인하는 순서와 마이페이지 쿠폰함, 강좌 결제 시 적용 조건을 안내합니다.",
  alternates: { canonical: "/secret-code/" },
  openGraph: { title: "엔지니어랩 할인쿠폰 발급 방법", description: "제휴 페이지에서 쿠폰 받기부터 결제 확인까지 안내합니다.", url: `${siteUrl}/secret-code/`, images: [{ url: `${siteUrl}/assets/coupon-guide/step-01.webp`, width: 1200, height: 1500, alt: "엔지니어랩 할인쿠폰 발급 안내" }] }
};
const faqs = [
  { question: "기존 회원도 받을 수 있나요?", answer: "기존 계정으로 로그인한 뒤 제휴 페이지로 돌아와 특별 할인쿠폰 즉시 받기를 다시 누르세요. 보유쿠폰에서 발급 여부를 확인하세요." },
  { question: "가입할 때 시크릿코드를 입력하나요?", answer: "현재 가입 절차에는 시크릿코드 입력이 없습니다. 제휴 페이지의 쿠폰 받기 버튼을 이용하세요." },
  { question: "6만원을 한 강좌에서 모두 쓸 수 있나요?", answer: "공식 제휴 안내는 4만원과 2만원 쿠폰으로 구성됩니다. 상품당 쿠폰 한 개만 적용되므로 결제 화면에서 사용할 수 있는 쿠폰을 확인하세요." },
  { question: "결제 화면에 쿠폰이 없으면 어떻게 하나요?", answer: "쿠폰을 받은 계정인지, 보유쿠폰의 사용 기한과 대상 상품이 맞는지 확인하세요. 해결되지 않으면 공식 고객센터에 문의하세요." }
];
export default function CouponPage() {
  return <SiteShell currentPath="/secret-code/">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "엔지니어랩 할인쿠폰 발급 방법과 사용 순서", url: `${siteUrl}/secret-code/`, dateModified: "2026-12-29" }) }} />
    <section className="guide-hero coupon-hero"><div className="container"><Breadcrumbs current="할인쿠폰 발급 방법" />
      <p className="eyebrow">엔지니어랩 제휴 할인</p><h1>엔지니어랩 할인쿠폰 발급 방법</h1>
      <p className="guide-lead">공식 제휴 페이지에서 쿠폰 받기를 누른 뒤 로그인 또는 가입을 진행하세요. 쿠폰함에서 발급 내역을 확인하고 대상 강좌의 결제 화면에서 적용하세요.</p>
      <div className="button-row"><ExternalLink className="button primary" href={partnerUrl}>공식 제휴 페이지에서 쿠폰 받기</ExternalLink><a className="button secondary" href="#steps">이미지로 순서 보기</a></div>
      <p className="fine-print">공식 안내 기준 4만원·2만원 쿠폰, 발급일부터 30일. 상품당 1개 적용, 교재 제외. 실제 조건은 공식 페이지에서 확인하세요.</p>
    </div></section>
    <div className="container guide-layout"><aside className="toc"><strong>목차</strong><a href="#steps">발급 순서</a><a href="#use">강좌 결제 적용</a><a href="#faq">자주 묻는 질문</a></aside>
      <article className="guide-content"><section id="steps"><p className="section-kicker">이미지 안내</p><h2>신규·기존 회원 쿠폰 발급 순서</h2><CouponSteps /></section>
      <section id="use" className="checklist-box"><p className="section-kicker">수강신청</p><h2>강좌를 고르고 쿠폰 적용하기</h2>
        <ol><li>쿠폰을 받은 계정으로 로그인하고 제휴 페이지에서 대상상품 보기를 확인하세요.</li><li>대상 강좌를 선택하고 수강신청을 누르세요.</li><li>결제 화면에서 사용 가능한 쿠폰을 선택하고 할인 후 금액을 확인하세요.</li></ol>
        <ExternalLink className="button primary" href={partnerUrl}>공식 제휴 페이지에서 대상상품 보기</ExternalLink>
      </section><section><h2>과정별 강의 선택 안내</h2><div className="related-links">{courses.map(c => <Link key={c.slug} href={`/${c.slug}/`}><strong>{c.name}</strong><span>강의 선택 기준 →</span></Link>)}</div></section>
      <section id="faq"><h2>할인쿠폰 자주 묻는 질문</h2><FAQ items={faqs} /></section>
      <p className="article-disclosure">제휴 활동 안내 · 이 링크를 통한 가입 또는 구매로 운영자에게 수수료가 발생할 수 있습니다. 안내 그림은 이용 순서의 예시입니다.</p>
      </article></div>
  </SiteShell>;
}
