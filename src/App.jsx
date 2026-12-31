import { useState } from "react";
import "./App.css";

// ============================================================================
// ✏️ [포트폴리오 데이터 수정 영역]
// 아래 데이터(프로필, 기술 스택, 프로젝트)의 텍스트와 링크만 수정하면
// 화면에 자동으로 깔끔하게 반영됩니다.
// ============================================================================
const PORTFOLIO_DATA = {
  profile: {
    role: "BACKEND-FOCUSED FULL-STACK DEVELOPER",
    name: "조예나",
    headline:
      "API 설계와 데이터 처리에 강점을 두고, 화면까지 연결합니다.",
    subIntro:
      "Spring·MyBatis·Oracle DB 기반 프로젝트에서 캘린더·가족 API와 트랜잭션 처리를 직접 구현하고, React로 화면까지 연결했습니다.",
    avatar: "/profile.jpg",
    email: "whdpsk_46720@naver.com",
    githubUrl: "https://github.com/a77528221-alt",
    blogUrl: "", // 블로그나 노션 이력서 링크 (사용하지 않으면 "" 빈 문자열로 두세요)
  },

  skillCategories: [
    {
      category: "Languages & Web",
      skills: ["Java", "Python", "SQL", "JavaScript", "HTML/CSS"],
    },
    {
      category: "OS",
      skills: [],
    },
    {
      category: "Framework + Library",
      skills: [
        "Spring Framework",
        "Spring Boot",
        "MyBatis",
        "FastAPI",
        "React",
        "JSP",
      ],
    },
    {
      category: "Database",
      skills: ["Oracle DB", "MySQL"],
    },
    {
      category: "Tools",
      skills: ["Git", "GitHub", "Maven", "Vite", "Notion", "Figma"],
    },
  ],

  // 화면에는 아래 순서대로 위에서 아래로 표시됩니다. (어필하고 싶은 순서로 배치)
  projects: [
    {
      id: 1,
      number: "01",
      title: "제때약(Jette-Yak) · 스마트 복약 관리 플랫폼",
      period: "2026.09.14 - 2026.10.08 (총 25일)",
      role: "4인 팀 · 팀장",
      summary:
        "본인과 가족의 복약 일정을 한곳에서 관리하고, 제때 알림을 받을 수 있는 웹/PWA 서비스입니다.",
      notice: "체험판은 첫 접속 시 30초 정도 걸릴 수 있습니다.",
      tags: [
        "Java",
        "Spring Framework",
        "MyBatis",
        "Oracle DB",
        "REST API",
        "React",
      ],
      image: "/project-jetteyak.png",
      // 프로젝트 전체 기능 (팀이 함께 만든 내용)
      features: [
        "처방전 OCR 분석을 통한 약 등록",
        "DUR(의약품안전사용서비스) 기반 주의사항 안내",
        "개인·가족 복약 캘린더와 복약 알림",
        "AI 복약 상담과 커뮤니티",
      ],
      // 본인이 직접 수행한 내용
      myRoles: [
        "프로젝트 주제를 제안해 선정되었으며, 팀장으로서 개발 일정 계획에 참여",
        "복약 일정 조회·추가·삭제, 복용 체크, 월별 요약 등 캘린더 API 7개와 화면 구현",
        "가족 초대·수락, 비회원 가족 프로필 등록, 구성원 삭제 등 가족 API 6개의 초기 버전과 트랜잭션 처리 구현",
        "가족 전체의 일정을 모아 보는 가족 캘린더·체크리스트와 인쇄용 복약 보고서 구현",
        "모든 페이지에서 동작하는 30분 전·정시 복약 알림 구현",
      ],
      troubleshooting: {
        title: "정시보다 늦을 수 있는 복약 알림",
        problem:
          "페이지에 들어온 시점부터 60초마다 복약 시간을 검사해, 알림이 설정한 시각보다 최대 1분 가까이 늦을 수 있었습니다.",
        solution:
          "다음 분 00초까지 남은 시간을 계산해 setTimeout으로 첫 검사 시점을 맞추고, 이후 setInterval로 60초마다 검사하도록 바꿨습니다.",
        result:
          "분이 바뀌는 시점에 맞춰 알림을 확인하게 되었고, 캘린더뿐 아니라 전체 페이지에서 동작하도록 확장했습니다.",
      },
      links: {
        github: "https://github.com/a77528221-alt/Jette-Yak",
        docs: "",
        demo: "https://jette-yak-portfolio-demo.onrender.com/login",
        video: "https://youtu.be/I-fsd66Os_8",
      },
      // 팀 프로젝트가 끝난 뒤 개인으로 학습한 내용
      extraStudy: {
        text: "팀 프로젝트 종료 후 Spring Boot, PostgreSQL, JPA(캘린더), Spring Security, TypeScript 전환 학습 (AI 도구 활용)",
        link: "https://github.com/a77528221-alt/jette-yak-spring-boot",
      },
    },
    {
      id: 2,
      number: "02",
      title: "안전 감지 자동화 119 호출 서비스",
      period: "2026.12.15 - 2026.12.31 (총 17일)",
      role: "3인 팀 · 팀원",
      summary:
        "연기·온도 센서 값과 CCTV 사진을 AI 모델로 함께 분석해 화재 위험을 판정하고, 관리자가 근거를 확인한 뒤 모의 119 접수까지 처리하는 웹 서비스입니다.",
      notice: "",
      tags: ["Python", "XGBoost", "YOLO", "FastAPI", "SQLite", "JavaScript"],
      image: "/project-safety119.png",
      features: [
        "센서와 사진을 함께 보고 즉시 신고·사람 확인·정상으로 판정",
        "사진 속 불꽃·연기 위치와 센서 판정 근거(SHAP) 표시",
        "같은 구역의 반복 경보를 알림 한 건으로 묶어 관리",
        "관리자 확인 후 모의 접수번호 발급과 처리 이력 조회",
      ],
      myRoles: [
        "화재 센서 기록 95,302건으로 XGBoost·LightGBM을 시간 순서로 검증해 비교하고, 오탐이 적은 XGBoost 선정",
        "화재 사진 28,027건으로 YOLO 이미지 모델을 학습하고, 검증 데이터로 판정 기준 설정",
        "센서 모델에 기준값 규칙을 더해 테스트 경보 25건 중 놓친 경보를 6건에서 0건으로 보완",
        "나올 수 없는 센서 값을 고장으로 처리하고, 센서 고장·사진 누락 등 22개 상황의 통합 시험을 진행해 팀 서버에서 모두 통과 확인",
      ],
      troubleshooting: {
        title: "용접 불꽃을 화재로 판정하는 이미지 모델",
        problem:
          "학습 데이터에 용접 장면이 없어, 따로 시험한 용접 사진 314장 중 63장(20.1%)을 화재로 잘못 판정했습니다.",
        solution:
          "용접 사진을 '불 아님'으로 추가해 다시 학습했습니다. 같은 영상의 사진이 학습과 시험에 섞이지 않도록 영상 단위로 나눴습니다.",
        result:
          "같은 용접 사진에서 오탐이 0건으로 줄었습니다. 실내 화재 탐지율은 95.3%에서 94.0%로 조금 낮아져, 사진에서 놓친 화재는 센서로도 확인하도록 했습니다.",
      },
      links: {
        github: "https://github.com/a77528221-alt/safety-119-auto-call",
        docs: "https://a77528221-alt.github.io/safety-119-auto-call/docs/presentation/plan-presentation.html",
        demo: "",
        video: "https://youtu.be/oFRip--FRzo",
      },
    },
    {
      id: 3,
      number: "03",
      title: "클라우드 악성코드 탐지 시스템",
      period: "2026.11.26 - 2026.12.11 (총 16일)",
      role: "3인 팀 · 팀원",
      summary:
        "파일에서 뽑은 특징값을 AI 모델로 분석해 악성 여부를 판정하고, 위험한 파일의 격리 여부와 검사 기록을 관리하는 웹 서비스입니다.",
      notice: "",
      tags: ["Python", "FastAPI", "MySQL", "scikit-learn", "XGBoost", "React"],
      // 팀 공개 저장소의 대시보드 화면 (특정 커밋으로 고정)
      image:
        "https://raw.githubusercontent.com/a77528221-alt/cloud-malware-predictive-detection/fe999dc53ff0d143250e987931b56aaa2153e6af/app/frontend/public/slides/dashboard.png",
      features: [
        "5개 모델을 같은 조건에서 비교해 최종 모델(XGBoost) 선정",
        "JSON 단건 검사와 CSV 일괄 검사",
        "악성 판정 근거와 검사 현황을 보여주는 대시보드",
        "승인제 회원가입과 관리자·일반 사용자 권한 구분",
      ],
      myRoles: [
        "회원·세션·관리자 기록 DB 설계 및 가입·로그인·권한 관리 API 구현",
        "비밀번호 해시 저장, 로그인 5회 실패 시 15분 잠금, 본인 검사 결과만 조회하도록 접근 제한",
        "JSON 단건 검사 API와 화면 구현, 담당 기능의 테스트 코드 작성",
        "Random Forest 모델 실험(테스트 F1 0.990) 및 약 12만 건 데이터로 최종 모델 재검증(F1 0.997)",
      ],
      troubleshooting: {
        title: "중계 서버를 거치면 유지되지 않는 로그인",
        problem:
          "팀원 PC의 개발 서버가 요청을 실제 서버로 넘길 때 로그인 쿠키를 전달하지 않아, 팀원 환경에서 로그인이 되지 않았습니다.",
        solution:
          "요청을 넘길 때는 cookie를, 응답을 돌려줄 때는 set-cookie를 함께 전달하도록 수정했습니다. 그 밖의 헤더는 기존처럼 넘기지 않았습니다.",
        result:
          "실제 서버의 동작은 바꾸지 않고, 팀원 PC에서도 로그인 쿠키가 브라우저와 서버 사이에 전달되도록 했습니다.",
      },
      links: {
        github: "https://github.com/a77528221-alt/cloud-malware-predictive-detection",
        docs: "",
        demo: "",
        video: "", // 시연 영상 링크 입력란
      },
    },
    {
      id: 4,
      number: "04",
      title: "Frade · 실시간 주식 모의투자 플랫폼",
      period: "2026.08.20 - 2026.09.08 (총 20일)",
      role: "5인 팀 · 팀원",
      summary:
        "실제 주식 시세를 바탕으로 가상 자금을 이용해 매매를 연습하고, 투자 정보를 나누는 서비스입니다.",
      notice: "",
      tags: [
        "Java",
        "Spring Framework",
        "MyBatis",
        "Oracle DB",
        "SSE / WebSocket",
        "JSP / JS",
      ],
      image: "/project-frade.png",
      features: [
        "키움증권 API 기반 실시간 시세·차트 제공",
        "시장가·지정가 매수와 매도, 조건 도달 시 자동 체결",
        "예수금·보유 종목·수익률을 보여주는 포트폴리오",
        "투자 커뮤니티와 실시간 인기 종목 순위",
      ],
      myRoles: [
        "메인 대시보드 화면 구현 및 인기 종목 TOP 10·인기 게시글 TOP 5 연결",
        "로그인·마이페이지·주식·커뮤니티 등 10개 화면의 UI를 일관된 디자인으로 통합",
        "공통 내비게이션 바의 구조와 스타일 개선",
      ],
      troubleshooting: {
        title: "아직 완성되지 않은 기능과의 연동",
        problem:
          "메인 화면에 필요한 인기 게시글 조회 기능이 개발 중이라, 완성을 기다리면 화면 작업이 늦어지는 상황이었습니다.",
        solution:
          "Service에 임시 데이터를 넣어 Controller와 화면을 먼저 완성하고, 팀원의 기능이 준비된 뒤 StockService·PostService로 교체했습니다.",
        result:
          "기다리지 않고 화면을 먼저 완성했고, 이후 실제 인기 종목과 게시글 데이터로 연결했습니다.",
      },
      links: {
        github: "https://github.com/a77528221-alt/frade",
        docs: "",
        demo: "",
        video: "", // 시연 영상 링크 입력란
      },
    },
    {
      id: 5,
      number: "05",
      title: "니옷내옷 · 코디 매칭 및 옷장 공유 서비스",
      period: "2026.08.07 - 2026.09.02 (총 27일)",
      role: "2인 팀 · 프론트엔드",
      summary:
        "팬이 두 캐릭터의 옷을 직접 코디하고, 완성한 조합에 따라 숨겨진 콘텐츠를 확인하는 참여형 웹 콘텐츠입니다. 팬덤 이벤트나 굿즈·의류 홍보처럼 참여를 이끌어야 하는 곳에 활용할 수 있습니다.",
      notice: "",
      tags: ["React", "JavaScript", "React Router", "HTML/CSS", "Vite"],
      image: "/project-niotneot.png",
      features: [
        "두 캐릭터의 옷장을 오가며 의상 코디",
        "상대방의 옷을 가져와 입히는 '훔쳐오기'",
        "착용 조합에 따라 달라지는 결과와 비하인드 콘텐츠",
        "팀 성과: SNS 조회수 1.52만 회, 링크 클릭 300회 (2026.09.13 기준)",
      ],
      myRoles: [
        "두 캐릭터의 방을 오가며 옷을 입히는 메인 옷장 화면 구현",
        "상대방 옷장의 아이템을 가져오는 '훔쳐오기' 기능 구현",
        "신체와 의상을 7단계(z-index)로 나눠 겹침 순서 구현",
      ],
      troubleshooting: {
        title: "신발 위에 겹쳐 보이는 양말",
        problem:
          "양말이 '악세사리' 탭에 있어, 악세사리와 같은 순서로 그리면 신발 위에 겹쳐 보였습니다.",
        solution:
          "옷장에서 보이는 탭 분류와 캐릭터 위에 그려지는 위치를 분리해, 양말은 항상 신발 아래에 그려지도록 했습니다.",
        result:
          "악세사리 탭에서 양말을 골라도 신발과 자연스러운 순서로 겹쳐 보이게 되었습니다.",
      },
      links: {
        github: "https://github.com/a77528221-alt/niotneot",
        docs: "",
        demo: "https://niotneot-mjj.web.app/",
        video: "", // 시연 영상 링크 입력란
      },
    },
  ],
};

export default function App() {
  const [copied, setCopied] = useState(false);

  const { profile, skillCategories, projects } = PORTFOLIO_DATA;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="portfolio-wrapper">
      {/* 상단 고정 네비게이션 */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <a href="#about" className="brand-logo">
            {profile.name} <span>PORTFOLIO</span>
          </a>
          <nav className="nav-links">
            <a href="#about">소개</a>
            <a href="#skills">기술 스택</a>
            <a href="#projects">프로젝트 ({projects.length})</a>
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="nav-github-btn">
                GitHub ↗
              </a>
            )}
          </nav>
        </div>
      </header>

      <main className="portfolio-container">
        {/* =================================================== */}
        {/* [섹션 1] 프로필 & 자기소개 요약 (About)               */}
        {/* =================================================== */}
        <section id="about" className="about-card">
          <div className="profile-main">
            <div className="profile-avatar-wrap">
              <img src={profile.avatar} alt={`${profile.name} 프로필 사진`} />
            </div>

            <div className="profile-content">
              <div className="profile-badge-row">
                <span className="role-badge">{profile.role}</span>
              </div>

              <h1 className="name-title">
                안녕하세요, 백엔드 중심 풀스택 개발자{" "}
                <strong>{profile.name}</strong>
                입니다.
              </h1>

              <p className="headline-text">{profile.headline}</p>
              {profile.subIntro && (
                <p className="sub-intro-text">{profile.subIntro}</p>
              )}

              <div className="contact-row">
                <button
                  type="button"
                  className={`contact-chip ${copied ? "is-copied" : ""}`}
                  onClick={handleCopyEmail}>
                  <span>{profile.email}</span>
                  <span className={`copy-status ${copied ? "copied" : ""}`}>
                    {copied ? "복사됨" : "복사"}
                  </span>
                </button>

                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-chip">
                    GitHub 바로가기 ↗
                  </a>
                )}

                {profile.blogUrl && (
                  <a
                    href={profile.blogUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-chip">
                    기술 블로그 / 노션 ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* =================================================== */}
          {/* [섹션 2] 핵심 기술 스택 (Tech Stacks)               */}
          {/* =================================================== */}
          <div id="skills" className="skills-divider">
            <div className="skills-header">
              <span className="section-label">TECH STACKS</span>
            </div>
            <div className="skills-grid">
              {skillCategories
                .filter((group) => group.skills && group.skills.length > 0)
                .map((group, idx) => (
                  <div key={idx} className="skill-group-box">
                    <span className="skill-group-title">{group.category}</span>
                    <div className="skill-pills-wrap">
                      {group.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* [섹션 3] 핵심 프로젝트 (위에서 아래로 하나씩)      */}
        {/* =================================================== */}
        <section id="projects" className="projects-section">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">FEATURED WORKS</span>
              <h2 className="section-title">핵심 프로젝트</h2>
            </div>
            <p className="section-desc">
              프로젝트에서 직접 맡은 역할과 문제 해결 과정을 정리했습니다.
            </p>
          </div>

          <div className="project-list">
            {projects.map((proj) => (
              <article key={proj.id} className="project-card">
                {/* 상단: 프로젝트 소개 & 대표 이미지 */}
                <div className="project-intro">
                  <div className="project-intro-text">
                    <span className="project-number">PROJECT {proj.number}</span>
                    <h3 className="project-title">{proj.title}</h3>
                    <p className="project-meta">
                      <span>{proj.period}</span>
                      <span>{proj.role}</span>
                    </p>
                    <p className="project-summary">{proj.summary}</p>

                    <div className="project-tags">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="tag-badge">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      {proj.links.demo && (
                        <a
                          href={proj.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="link-btn primary">
                          서비스 보기 ↗
                        </a>
                      )}
                      {proj.links.video && (
                        <a
                          href={proj.links.video}
                          target="_blank"
                          rel="noreferrer"
                          className="link-btn secondary">
                          시연 영상 ↗
                        </a>
                      )}
                      {proj.links.docs && (
                        <a
                          href={proj.links.docs}
                          target="_blank"
                          rel="noreferrer"
                          className="link-btn secondary">
                          자료 ↗
                        </a>
                      )}
                      {proj.links.github && (
                        <a
                          href={proj.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="link-btn secondary">
                          GitHub ↗
                        </a>
                      )}
                    </div>
                    {proj.notice && (
                      <p className="project-notice">{proj.notice}</p>
                    )}
                  </div>

                  <div className="project-thumb">
                    <img src={proj.image} alt={`${proj.title} 화면`} />
                  </div>
                </div>

                {/* 중단: 프로젝트 전체 내용과 본인 역할 구분 */}
                <div className="project-columns">
                  <section className="project-block">
                    <h4>프로젝트 주요 내용</h4>
                    <ul>
                      {proj.features.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                  <section className="project-block my-role">
                    <h4>프로젝트 본인 역할</h4>
                    <ul>
                      {proj.myRoles.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* 하단: 본인이 해결한 문제 */}
                {proj.troubleshooting && (
                  <section className="project-trouble">
                    <h4>
                      트러블슈팅 <span>{proj.troubleshooting.title}</span>
                    </h4>
                    <dl className="trouble-steps">
                      <div>
                        <dt>문제</dt>
                        <dd>{proj.troubleshooting.problem}</dd>
                      </div>
                      <div>
                        <dt>해결</dt>
                        <dd>{proj.troubleshooting.solution}</dd>
                      </div>
                      <div>
                        <dt>결과</dt>
                        <dd>{proj.troubleshooting.result}</dd>
                      </div>
                    </dl>
                  </section>
                )}

                {/* 개인 추가 학습 (있는 프로젝트만 표시) */}
                {proj.extraStudy && (
                  <section className="project-extra">
                    <h4>개인 추가 학습</h4>
                    <ul>
                      <li>{proj.extraStudy.text}</li>
                    </ul>
                    <a
                      href={proj.extraStudy.link}
                      target="_blank"
                      rel="noreferrer"
                      className="link-btn secondary">
                      학습 저장소 ↗
                    </a>
                  </section>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* =================================================== */}
      {/* 하단 푸터 (Footer)                                   */}
      {/* =================================================== */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-top">
            <div className="footer-brand-group">
              <div className="footer-brand">
                <strong>{profile.name}</strong>
                <span className="footer-role-divider">·</span>
                <span>{profile.role}</span>
              </div>
              <p className="footer-message">
                끝까지 읽어주셔서 감사합니다. 안정적인 백엔드와 완성도 높은
                서비스를 함께 만들어갈 기회를 기다립니다.
              </p>
            </div>

            <div className="footer-actions">
              <button
                type="button"
                className={`contact-chip ${copied ? "is-copied" : ""}`}
                onClick={handleCopyEmail}>
                <span>{profile.email}</span>
                <span className={`copy-status ${copied ? "copied" : ""}`}>
                  {copied ? "복사됨" : "복사"}
                </span>
              </button>

              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-chip">
                  GitHub ↗
                </a>
              )}

              <a href="#about" className="footer-top-btn">
                맨 위로 ↑
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 {profile.name}. All rights reserved.</span>
            <span>Built with React & Vite, deployed on Vercel</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
