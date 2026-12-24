import { useState } from "react";
import "./App.css";

// ============================================================================
// ✏️ [포트폴리오 데이터 수정 영역]
// 아래 데이터(프로필, 기술 스택, 프로젝트 3개)의 텍스트와 링크만 수정하면
// 화면에 자동으로 깔끔하게 반영됩니다.
// ============================================================================
const PORTFOLIO_DATA = {
  profile: {
    role: "BACKEND & FULL-STACK DEVELOPER",
    name: "조예나",
    headline:
      "데이터 정합성과 시스템 안정성을 기반으로, 엔드투엔드 서비스를 구축하는 개발자입니다.",
    subIntro:
      "Spring Framework·MyBatis·Oracle DB 기반의 API 아키텍처 설계와 트랜잭션 제어에 강점이 있으며, React·JSP를 활용한 클라이언트 연동까지 주도적으로 수행합니다.",
    avatar: "/profile.jpg",
    email: "whdpsk_46720@naver.com",
    githubUrl: "https://github.com/a77528221-alt",
    blogUrl: "", // 블로그나 노션 이력서 링크 (사용하지 않으면 "" 빈 문자열로 두세요)
  },

  skillCategories: [
    {
      category: "Languages & Web",
      skills: ["Java", "SQL", "JavaScript", "HTML/CSS"],
    },
    {
      category: "OS",
      skills: [],
    },
    {
      category: "Framework + Library",
      skills: ["Spring Framework", "Spring Boot", "MyBatis", "React", "JSP"],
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

  projects: [
    {
      id: 1,
      number: "01",
      title: "제때약(Jette-Yak) · 스마트 복약 관리 플랫폼",
      period: "2026.09.14 - 2026.10.08 (총 25일)",
      role: "4인 팀 (팀장) · 백엔드 & 풀스택 (캘린더·가족·알림 담당)",
      summary:
        "처방전 OCR·DUR(의약품안전사용서비스) 분석을 바탕으로 개인 및 가족 그룹의 복약 스케줄과 실시간 알림을 통합 관리하는 웹/PWA 서비스입니다. 체험판은 첫 접속 시 30초 정도 걸릴 수 있습니다.",
      tags: [
        "Java",
        "Spring Framework",
        "MyBatis",
        "Oracle DB",
        "REST API",
        "React",
      ],
      image: "/project-jetteyak.png",
      details: [
        "복약 일정 조회·추가·삭제, 복용 체크, 월별 요약 등 캘린더 API 7개와 화면 구현",
        "가족 초대·수락, 비회원 가족 프로필 등록, 구성원 삭제 등 가족 API 6개의 초기 버전 구현",
        "가족 전체의 일정을 모아 보는 가족 캘린더·체크리스트와 인쇄용 복약 보고서 구현",
      ],
      highlight:
        "모든 페이지에서 동작하는 30분 전·정시 복약 알림을 구현하고, 정각 기준으로 확인하도록 개선",
      troubleshooting: {
        problem:
          "페이지에 들어온 시점부터 60초마다 복약 시간을 검사해, 알림이 설정한 시각보다 최대 1분 가까이 늦을 수 있는 문제 발생",
        solution:
          "현재 시각에서 다음 분 00초까지 남은 시간을 밀리초 단위로 계산해 setTimeout으로 첫 검사 시점을 맞추고, 이후 setInterval로 60초마다 검사하도록 변경",
        result:
          "분이 바뀌는 시점에 맞춰 알림을 확인하도록 개선하고, 캘린더뿐 아니라 전체 페이지에서 동작하도록 확장",
      },
      links: {
        github: "https://github.com/a77528221-alt/Jette-Yak",
        docs: "",
        demo: "https://jette-yak-portfolio-demo.onrender.com/login",
        video: "https://youtu.be/I-fsd66Os_8",
      },
    },
    {
      id: 2,
      number: "02",
      title: "Frade · 실시간 주식 모의투자 플랫폼",
      period: "2026.08.20 - 2026.09.08 (총 20일)",
      role: "5인 팀 · 풀스택 (메인 대시보드·전체 화면 UI 담당)",
      summary:
        "키움증권 WebSocket과 SSE 기반 실시간 시세·지수 스트리밍 및 모의 매매, 투자 커뮤니티를 제공하는 서비스입니다.",
      tags: [
        "Java",
        "Spring Framework",
        "MyBatis",
        "Oracle DB",
        "SSE / WebSocket",
        "JSP / JS",
      ],
      image: "/project-frade.png",
      details: [
        "메인 대시보드 화면 구현 및 인기 종목 TOP 10·인기 게시글 TOP 5 연결",
        "로그인·마이페이지·주식·커뮤니티 등 10개 화면의 UI를 일관된 디자인으로 통합",
        "공통 내비게이션 바의 구조와 스타일 개선",
      ],
      highlight:
        "팀원별로 나눠 만든 화면의 디자인을 통일해 서비스 전체에서 일관된 사용 경험 제공",
      troubleshooting: {
        problem:
          "메인 대시보드 진입 시마다 외부 증권사 API를 직접 호출해 KOSPI 차트와 실시간 랭킹을 가져오면 응답 지연이 발생하고, 서버의 차트 데이터 리스트(List<Object[]>)를 JSP 차트 스크립트로 전달할 때 JSON 변환 오류가 발생하면 대시보드 페이지 전체가 열리지 않는 문제 발생",
        solution:
          '백그라운드 스케줄러가 주기적으로 갱신해 둔 서버 인메모리 캐시(StockMemoryCache·StockRankingCache)에서 시세와 차트 데이터를 즉시 조회하도록 개선했습니다. 또한 차트 리스트를 Jackson ObjectMapper(writeValueAsString)로 JSON 문자열 변환 시 try-catch로 JsonProcessingException을 잡아, 변환에 실패하더라도 기본 빈 배열("[]")을 내려주도록 방어 로직을 구현',
        result:
          "외부 API 중복 호출을 제거해 대시보드 로딩 지연을 해소했으며, 차트 데이터 매핑 오류가 발생하더라도 에러 페이지 대신 인기 종목·커뮤니티 등 대시보드 전체 화면이 정상 렌더링되도록 안정성 확보",
      },
      links: {
        github: "https://github.com/a77528221-alt/frade",
        docs: "",
        demo: "",
        video: "", // 시연 영상 링크 입력란
      },
    },
    {
      id: 3,
      number: "03",
      title: "니옷내옷 · 코디 매칭 및 옷장 공유 서비스",
      period: "2026.08.07 - 2026.09.02 (총 27일)",
      role: "2인 팀 · 프론트엔드 (메인 옷장 화면·훔쳐오기·의상 레이어링 담당)",
      summary:
        "레트로 윈도우 탐색기 콘셉트의 화면에서 두 캐릭터의 옷장을 오가며 의상을 입히거나 상대방 옷을 가져와 코디하고, 착용 조합에 따른 데이트 결과를 확인하는 웹 서비스입니다.",
      tags: ["React", "JavaScript", "React Router", "HTML/CSS", "Vite"],
      image: "/project-niotneot.png",
      details: [
        "두 캐릭터의 방을 오가며 옷을 입히는 메인 옷장 화면 구현",
        "상대방 옷장의 아이템을 가져오는 '훔쳐오기' 기능 구현",
        "신체와 의상을 7단계(z-index)로 나눠 겹침 순서 구현",
      ],
      highlight:
        "팀 성과: SNS 조회수 1.52만 회, 링크 클릭 300회 달성 (2026.09.13 기준)",
      troubleshooting: {
        problem:
          "양말이 '악세사리' 탭에 있어, 악세사리와 같은 순서로 그리면 신발 위에 겹쳐 보이는 문제 발생",
        solution:
          "옷장에서 보이는 탭 분류와 캐릭터 위에 그려지는 위치를 분리해, 양말은 어느 탭에서 골라도 항상 신발 아래 레이어에 그려지도록 구현",
        result:
          "악세사리 탭에서 양말을 골라도 신발과 자연스러운 순서로 겹쳐 보이도록 개선",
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
  const [selectedProject, setSelectedProject] = useState(null);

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
            <a href="#projects">프로젝트 (3)</a>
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
                안녕하세요, 백엔드·풀스택 개발자 <strong>{profile.name}</strong>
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
        {/* [섹션 3] 핵심 프로젝트 3선 (한눈에 보이는 3열 레이아웃) */}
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

          <div className="projects-three-grid">
            {projects.map((proj) => (
              <article key={proj.id} className="project-card">
                {/* 썸네일 & 프로젝트 번호 */}
                <div className="project-thumb">
                  <img src={proj.image} alt={proj.title} />
                  <span className="project-number-badge">
                    PROJECT {proj.number}
                  </span>
                </div>

                <div className="project-body">
                  {/* 기간 및 담당 역할 */}
                  <div className="project-meta">
                    <span className="project-period">{proj.period}</span>
                    <span className="project-role">{proj.role}</span>
                  </div>

                  {/* 프로젝트명 & 한 줄 소개 */}
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-summary">{proj.summary}</p>

                  {/* 사용 기술 태그 */}
                  <div className="project-tags">
                    {proj.tags.map((tag, i) => (
                      <span key={i} className="tag-badge">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 주요 구현 내용 (자세히 넣을 수 있는 불릿 리스트) */}
                  <div className="project-details-box">
                    <p className="details-label">주요 내용 및 역할</p>
                    <ul className="project-details-list">
                      {proj.details.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 핵심 성과 강조 */}
                  <div className="highlight-box">
                    <span>{proj.highlight}</span>
                  </div>

                  {/* 하단 링크 및 상세보기 버튼 영역 */}
                  <div className="project-footer">
                    <div className="project-links">
                      {proj.links.github && (
                        <a
                          href={proj.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="link-btn primary">
                          GitHub ↗
                        </a>
                      )}
                      {proj.links.docs && (
                        <a
                          href={proj.links.docs}
                          target="_blank"
                          rel="noreferrer"
                          className="link-btn secondary">
                          상세 문서 ↗
                        </a>
                      )}
                      {proj.links.demo && (
                        <a
                          href={proj.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="link-btn secondary">
                          배포 링크 ↗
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
                    </div>

                    {proj.troubleshooting && (
                      <button
                        type="button"
                        className="detail-modal-btn"
                        onClick={() => setSelectedProject(proj)}>
                        트러블슈팅 보기 +
                      </button>
                    )}
                  </div>
                </div>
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

      {/* =================================================== */}
      {/* 프로젝트 상세 내용 / 트러블슈팅 모달                 */}
      {/* =================================================== */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge">
                  PROJECT {selectedProject.number} · {selectedProject.period}
                </span>
                <h3 className="modal-title">{selectedProject.title}</h3>
                <p className="modal-role">{selectedProject.role}</p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="닫기">
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h4>프로젝트 개요</h4>
                <p>{selectedProject.summary}</p>
              </div>

              <div className="modal-section">
                <h4>주요 구현 내용</h4>
                <ul className="modal-list">
                  {selectedProject.details.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              {selectedProject.troubleshooting && (
                <div className="modal-section">
                  <h4>트러블슈팅 및 성과</h4>
                  <div className="ts-grid">
                    <div className="ts-item problem">
                      <span className="ts-tag">문제 상황 (Problem)</span>
                      <p>{selectedProject.troubleshooting.problem}</p>
                    </div>
                    <div className="ts-item solution">
                      <span className="ts-tag">해결 방법 (Solution)</span>
                      <p>{selectedProject.troubleshooting.solution}</p>
                    </div>
                    <div className="ts-item result">
                      <span className="ts-tag">결과 및 성과 (Result)</span>
                      <p>{selectedProject.troubleshooting.result}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              {selectedProject.links.github && (
                <a
                  href={selectedProject.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn primary">
                  GitHub 저장소 이동 ↗
                </a>
              )}
              {selectedProject.links.docs && (
                <a
                  href={selectedProject.links.docs}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn secondary">
                  상세 문서 보기 ↗
                </a>
              )}
              {selectedProject.links.demo && (
                <a
                  href={selectedProject.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn secondary">
                  배포 사이트 ↗
                </a>
              )}
              {selectedProject.links.video && (
                <a
                  href={selectedProject.links.video}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn secondary">
                  시연 영상 보기 ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
