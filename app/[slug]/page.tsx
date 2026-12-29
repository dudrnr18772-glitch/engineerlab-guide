import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs, FAQ, SiteShell } from "../ui";
import { courses, getCourse, siteUrl, updatedDate } from "../site-data";
import { courseDecisions } from "../course-decisions";

export function generateStaticParams() { return courses.map((course) => ({ slug: course.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  const url = `/${course.slug}/`;
  return {
    title: course.metaTitle,
    description: course.description,
    alternates: { canonical: url },
    openGraph: {
      title: course.metaTitle,
      description: course.description,
      url: `${siteUrl}${url}`,
      images: [{ url: `${siteUrl}${course.ogImage}`, width: 1200, height: 630, alt: course.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: course.metaTitle,
      description: course.description,
      images: [`${siteUrl}${course.ogImage}`],
    },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const currentPath = `/${course.slug}/`;
  const decision = courseDecisions[course.slug];
  const related = course.related.map((item) => getCourse(item)).filter(Boolean);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: course.title, description: course.description, url: `${siteUrl}${currentPath}`, image: `${siteUrl}${course.ogImage}`, primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${course.ogImage}`, width: 1200, height: 630, caption: course.ogAlt }, inLanguage: "ko-KR", dateModified: updatedDate },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "홈", item: siteUrl }, { "@type": "ListItem", position: 2, name: course.name, item: `${siteUrl}${currentPath}` }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: course.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ];
  return <SiteShell currentPath={currentPath}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <section className="guide-hero"><div className="container"><Breadcrumbs current={course.name} /><div className="guide-hero-grid"><div><p className="eyebrow">{course.name} COURSE GUIDE</p><h1>{course.title}</h1><p className="guide-lead">{course.summary}</p><div className="button-row"><Link className="button primary" href="/secret-code/">쿠폰 발급 순서 확인하기</Link><a className="button secondary" href="#course-choice">과정 비교하기</a>{course.instructors.length > 0 && <a className="text-link" href="#instructors">관련 강사 살펴보기 <span aria-hidden="true">↓</span></a>}</div></div><aside className="quick-box"><strong>이 과정의 주요 대상</strong><p>{course.audience}</p><a href="#checklist">수강 전 체크리스트 <span aria-hidden="true">→</span></a></aside></div></div></section>

    <div className="container guide-layout"><aside className="toc" aria-label="페이지 목차"><strong>목차</strong><a href="#needed">이 과정이 필요한 경우</a><a href="#curriculum">학습 과정</a>{course.instructors.length > 0 && <a href="#instructors">관련 강사</a>}<a href="#course-choice">공식 대상상품 비교</a><a href="#criteria">강의 선택 기준</a><a href="#checklist">수강 전 체크리스트</a><a href="#faq">자주 묻는 질문</a></aside><article className="guide-content">
      <section id="course-choice" className="decision-panel">
        <p className="section-kicker">공식 대상상품 비교</p>
        <h2>{decision.keyword} 선택 기준</h2>
        <p>{decision.answer}</p>
        {decision.products.length > 0 && <div className="decision-grid">{decision.products.map(option =>
          <article key={option.name}>
            <div className="decision-heading"><h3>{option.name}</h3><span>{option.period}</span></div>
            <p>{option.detail}</p><p className="decision-check"><strong>확인할 점</strong> · {option.check}</p>
          </article>
        )}</div>}
        <p className="decision-note">{decision.note}</p>
        <Link className="button primary" href="/secret-code/">쿠폰 발급 절차 먼저 보기 <span aria-hidden="true">→</span></Link>
        <p className="decision-source">공식 제휴 대상상품 및 상세 기준 · 2026년 12월 29일 확인. 구성과 혜택은 변경될 수 있습니다.</p>
      </section>
      <section id="needed"><p className="section-kicker">시작 전 점검</p><h2>이 과정이 필요한 경우</h2><ul className="feature-list">{course.needs.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></section>
      <section id="curriculum"><p className="section-kicker">학습 흐름</p><h2>{course.name} 공부는 이렇게 연결해 보세요</h2><div className="curriculum-list">{course.curriculum.map((item, index) => <div key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div></section>
      {course.instructors.length > 0 && <section id="instructors"><p className="section-kicker">관련 강사</p><h2>담당 영역과 설명 방식을 비교하세요</h2><p className="section-intro">강사 사진 대신 담당 분야 중심으로 정리했습니다. 경력과 실제 개설 강의는 최신 공식 페이지에서 확인하세요.</p><div className="instructor-grid">{course.instructors.map((instructor) => <article key={instructor.name}><span className="avatar">{instructor.initials}</span><div><h3>{instructor.name}</h3><strong>{instructor.role}</strong><p>{instructor.note}</p></div></article>)}</div></section>}
      <section id="criteria"><p className="section-kicker">선택 기준</p><h2>샘플 강의와 상품 구성에서 확인할 점</h2><ol className="number-list">{course.criteria.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}</ol><div className="fit-grid"><div><h3>잘 맞을 수 있는 학습자</h3><ul>{course.fits.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="caution"><h3>추가 확인이 필요한 경우</h3><ul>{course.cautions.map((item) => <li key={item}>{item}</li>)}</ul></div></div></section>
      <section id="checklist" className="checklist-box"><p className="section-kicker">결제 전 확인</p><h2>수강 전 체크리스트</h2><ul>{course.checklist.map((item) => <li key={item}><span aria-hidden="true"></span>{item}</li>)}</ul></section>
      <section><p className="section-kicker">함께 살펴보기</p><h2>관련 과정</h2><div className="related-links">{related.map((item) => item && <Link key={item.slug} href={`/${item.slug}/`}><strong>{item.name}</strong><span>{item.title} <b aria-hidden="true">→</b></span></Link>)}<Link href="/secret-code/"><strong>제휴 할인쿠폰 안내</strong><span>쿠폰 확인 순서 살펴보기 <b aria-hidden="true">→</b></span></Link></div></section>
      <section id="faq"><p className="section-kicker">자주 묻는 질문</p><h2>{course.name} 강의를 확인할 때</h2><FAQ items={course.faqs} /></section>
      <section className="inline-cta"><div><span>제휴 할인 안내</span><h2>수강 전 제휴 혜택을 확인하세요</h2><p>쿠폰 안내에서 신규·기존 회원의 발급 순서를 확인한 뒤 공식 제휴 페이지로 이동하세요.</p></div><Link className="button warm" href="/secret-code/">쿠폰 발급 순서 보기 →</Link></section>
      <p className="verified">안내 수정일: {updatedDate}</p><p className="article-disclosure">본 페이지는 강의 선택을 돕기 위한 비공식 정보입니다. 실제 강의 구성, 강사, 혜택 조건은 공식 페이지에서 최종 확인해야 합니다.</p>
    </article></div>
  </SiteShell>;
}

