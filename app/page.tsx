import type { Metadata } from "next";
import Link from "next/link";
import { CourseGrid, FAQ, SiteShell, ExternalLink } from "./ui";
import { courses, homeFaqs, partnerUrl, siteUrl, updatedDate } from "./site-data";

export const metadata: Metadata = {
  title: "엔지니어랩 인강 선택과 할인쿠폰 안내",
  description: "엔지니어랩 전기·소방 자격증과 공기업 NCS 강의 선택 기준, 제휴 페이지와 쿠폰함에서 할인 조건을 확인하는 순서를 안내합니다.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "엔지니어랩 강의와 할인 혜택을 한눈에",
    description: "과정별 선택 기준과 제휴 할인 혜택 확인 순서를 살펴보세요.",
    url: siteUrl,
    images: [{ url: `${siteUrl}/assets/og/engineerlab-guide-home.jpg`, width: 1200, height: 630, alt: "전기·소방 자격증 학습 자료가 놓인 엔지니어랩 정보 가이드 대표 이미지" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "엔지니어랩 강의와 할인 혜택을 한눈에",
    description: "과정별 선택 기준과 제휴 할인 혜택 확인 순서를 살펴보세요.",
    images: [`${siteUrl}/assets/og/engineerlab-guide-home.jpg`],
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "엔지니어랩 가이드",
  url: siteUrl,
  inLanguage: "ko-KR",
  description: "전기·소방 자격증과 공기업·NCS 강의 선택을 돕는 비공식 정보 가이드",
  image: `${siteUrl}/assets/og/engineerlab-guide-home.jpg`,
};

export default function Home() {
  return (
    <SiteShell currentPath="/">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <section className="hero section-pad" aria-labelledby="home-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">전기·소방 자격증부터 공기업 전기직까지</p>
            <h1 id="home-title">엔지니어랩 강의와<br />할인 혜택을 한눈에</h1>
            <p className="hero-lead">과정별 강의 선택 기준과 학습 흐름을 비교하고, 제휴 페이지에서 할인 혜택을 확인하는 방법을 살펴보세요.</p>
            <div className="button-row">
              <ExternalLink className="button primary" href={partnerUrl}>공식 제휴 페이지에서 쿠폰 받기</ExternalLink>
              <a className="button secondary" href="#courses">강의 분야 살펴보기</a>
            </div>
            <p className="fine-print">쿠폰 대상 상품·유효기간·중복 할인 조건은 공식 페이지에서 최종 확인해야 합니다.</p>
          </div>
          <aside className="code-card compact"><div className="code-card-label"><span>COUPON GUIDE</span><strong>4만원·2만원 쿠폰</strong></div><img className="coupon-cover" src="/assets/coupon-guide/step-01.webp" alt="제휴 페이지에서 쿠폰 받기 안내 그림" width="1200" height="1500" /><Link className="button secondary full" href="/secret-code/">11장으로 발급 순서 보기</Link><p>상품당 쿠폰 1개 적용. 발급일부터 30일이며 교재는 제외됩니다. 공식 안내를 확인하세요.</p></aside>
        </div>
      </section>

      <section className="section-pad compact-section" aria-labelledby="overview-title">
        <div className="container intro-grid">
          <div>
            <p className="section-kicker">학습 구조</p>
            <h2 id="overview-title">강의 수보다 먼저 볼 것은<br />나에게 맞는 학습 흐름입니다</h2>
          </div>
          <div className="prose">
            <p>엔지니어랩에서는 전기·소방 분야 자격증과 공기업 취업 준비 과정을 확인할 수 있습니다. 온라인 VOD는 반복 수강, 배속, 모바일 학습에 적합하지만 수강 기간과 이용 범위는 과정마다 다를 수 있습니다.</p>
            <p>필기 이론에서 기출문제, 실기 대비, 파이널 학습으로 이어지는지 확인하고, 오프라인 과정이나 첨삭·모의고사가 필요하다면 선택한 상품에 포함되는지 공식 페이지에서 비교하세요.</p>
          </div>
        </div>
      </section>

      <section id="courses" className="section-pad tint-section" aria-labelledby="courses-title">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">분야별 안내</p><h2 id="courses-title">준비 목표에 맞는 과정부터 확인하세요</h2></div>
            <p>자격증 종류와 현재 학습 단계가 다르면 확인해야 할 강의 구성도 달라집니다.</p>
          </div>
          <CourseGrid courses={courses} />
        </div>
      </section>

      <section className="section-pad" aria-labelledby="criteria-title">
        <div className="container split-panel">
          <div>
            <p className="section-kicker">수강 전 판단 기준</p>
            <h2 id="criteria-title">결제 전에 아홉 가지를 확인하세요</h2>
            <p className="muted">유명한 강의인지보다 내 일정과 취약 과목에 맞는 구성이 있는지가 더 중요합니다.</p>
          </div>
          <ul className="check-grid">
            {["비전공자도 이해할 수 있는 설명", "필기 개념과 실기 문제의 연결", "기출문제 풀이 과정과 반복 범위", "실기 답안 작성 방법", "시험일까지 완강 가능한 분량", "교재와 강의 순서의 연결", "모바일·배속 수강 조건", "질문 답변과 첨삭 지원 여부", "수강 기간과 최신 시험 기준"].map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section-pad dark-section" aria-labelledby="steps-title">
        <div className="container">
          <p className="section-kicker light">제휴 할인 확인 순서</p>
          <h2 id="steps-title">쿠폰 받기부터 강좌 결제까지 4단계</h2>
          <ol className="step-grid">
            {["제휴 페이지에서 특별 할인쿠폰 즉시 받기를 누릅니다.", "기존 회원은 로그인 후 다시 쿠폰 받기를 누르고, 신규 회원은 가입을 진행합니다.", "마이페이지 → 쿠폰 → 보유쿠폰에서 발급 내역을 확인합니다.", "대상 강좌를 선택하고 결제 화면에서 쿠폰과 최종 금액을 확인합니다."].map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}
          </ol>
          <div className="center-row"><Link className="button warm" href="/secret-code/">제휴 할인 확인 방법 자세히 보기</Link></div>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="faq-title">
        <div className="container narrow"><p className="section-kicker">자주 묻는 질문</p><h2 id="faq-title">강의와 할인 혜택을 확인할 때</h2><FAQ items={homeFaqs} /></div>
      </section>

      <section className="section-pad final-cta">
        <div className="container final-cta-inner">
          <div><p className="section-kicker">수강 전 마지막 확인</p><h2>제휴 혜택과 쿠폰 조건을 확인하세요</h2><p>발급 여부와 최종 적용 조건은 연결되는 공식 페이지에서 확인하세요.</p></div>
          <ExternalLink className="button primary" href={partnerUrl}>공식 제휴 페이지에서 혜택 확인하기</ExternalLink>
        </div>
      </section>
      <p className="verified container">안내 수정일: {updatedDate}</p>
    </SiteShell>
  );
}
