import { ExternalLink } from "./ui";
import { partnerUrl } from "./site-data";

const steps = [
  { title: "전용 페이지에서 쿠폰 받기", text: "공식 제휴 페이지의 ‘특별 할인쿠폰 즉시 받기’를 누르세요.", group: "all", height: 1500 },
  { title: "로그인 안내 확인", text: "로그인이 필요하다는 안내가 나오면 확인을 누르세요.", group: "all", height: 1100 },
  { title: "회원 여부 선택", text: "기존 회원은 로그인 후 제휴 페이지로 돌아와 쿠폰 받기를 다시 누르세요. 신규 회원은 아래 가입 순서를 확인하세요.", group: "all", height: 1300 },
  { title: "기존 회원 쿠폰 받기", text: "로그인 후 제휴 페이지에서 ‘특별 할인쿠폰 즉시 받기’를 다시 누른 뒤 9번으로 이동하세요.", group: "existing", height: 1180 },
  { title: "필수 약관 확인", text: "약관을 읽고 필수 항목에 동의한 뒤 다음을 누르세요.", group: "new", height: 1190 },
  { title: "휴대전화 본인인증", text: "본인 명의 휴대전화로 인증을 진행하세요.", group: "new", height: 1110 },
  { title: "회원정보 입력", text: "아이디와 비밀번호 등 가입 정보를 입력하고 가입하기를 누르세요. 가입 시 시크릿코드 입력은 없습니다.", group: "new", height: 1360 },
  { title: "쿠폰 지급 안내 확인", text: "쿠폰 지급 안내가 표시되면 확인을 누르세요. 안내가 없으면 로그인 후 제휴 페이지에서 다시 쿠폰 받기를 확인하세요.", group: "new", height: 1100 },
  { title: "전체메뉴 열기", text: "오른쪽 위 전체메뉴를 여세요.", group: "all", height: 1030 },
  { title: "마이페이지의 쿠폰 선택", text: "마이페이지를 펼친 뒤 쿠폰 메뉴를 누르세요.", group: "all", height: 1160 },
  { title: "보유쿠폰 확인", text: "보유쿠폰에서 할인 금액과 사용 기한을 확인하세요. 화면은 예시이며 실제 발급 내역을 기준으로 확인하세요.", group: "all", height: 1280 }
] as const;

export function CouponSteps() {
  return <div className="coupon-steps">
    <p>기존 회원은 1~4번 후 9~11번, 신규 회원은 1~3번과 5~11번을 확인하세요.</p>
    {steps.map((step, index) => <section id={`step-${index + 1}`} className="coupon-step" key={step.title}>
      <div><p className="section-kicker">{step.group === "existing" ? "기존 회원" : step.group === "new" ? "신규 회원" : "공통 안내"} · {index + 1}번</p>
      <h3>{step.title}</h3><p>{step.text}</p></div>
      <img src={`/assets/coupon-guide/step-${String(index + 1).padStart(2, "0")}.webp`} alt={`${index + 1}번 ${step.title} 안내 그림`} width="1200" height={step.height} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
      {index === 3 && <a className="text-link" href="#step-9">기존 회원은 9번으로 이동 →</a>}
    </section>)}
    <ExternalLink className="button primary" href={partnerUrl}>공식 제휴 페이지에서 쿠폰 받기</ExternalLink>
  </div>;
}
