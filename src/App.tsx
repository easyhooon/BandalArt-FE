import { useState, type CSSProperties } from 'react'
import { ArrowUpRightIcon, PlusIcon } from '@phosphor-icons/react'
import PrivacyPolicy from './PrivacyPolicy'
import { getPrivacyLocale } from './privacyRoutes'
import { templates } from './templates'

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.nexters.bandalart'
const APP_STORE_URL =
  'https://apps.apple.com/kr/app/%EB%B0%98%EB%8B%A4%EB%9D%BC%ED%8A%B8-%EB%B6%80%EB%8B%B4-%EC%97%86%EB%8A%94-%EB%A7%8C%EB%8B%A4%EB%9D%BC%ED%8A%B8-%EA%B3%84%ED%9A%8D%ED%91%9C/id6743101965'
const CONTACT_EMAIL = 'mraz3068@gmail.com'

// 앱의 5×5 배치와 같다. 가운데가 핵심 목표, 6·8·16·18번 칸이 세부 목표다.
const gridCells = [
  '건강검진 받기',
  '운동 3회',
  '물 2L',
  '새 취미 시작',
  '혼자 여행',
  '12시 전 취침',
  '건강',
  '스트레칭',
  '도전',
  '한 달에 책 1권',
  '가족 전화',
  '손편지 쓰기',
  '2027 새해 목표',
  '외국어',
  '버킷 리스트',
  '친구와 약속',
  '관계',
  '올해 단어',
  '기록',
  '월간 사진',
  '고마운 마음 전하기',
  '부모님과 식사',
  '한 줄 일기',
  '주간 회고',
  '연말에 돌아보기',
]
const completedCells = [1, 2, 7, 10, 13, 17, 19, 23]
const completionRate = (completedCells.length / gridCells.length) * 100

const subGoalCells = [6, 8, 16, 18]

const steps = [
  {
    title: '중심 목표를 정하고',
    description: '2027년에 가장 이루고 싶은 목표 하나를 가운데에 적어요.',
    filled: [] as number[],
    completed: [] as number[],
  },
  {
    title: '작은 행동으로 나누고',
    description: '세부 목표 4개를 정하고, 실천할 행동으로 남은 칸을 채워요.',
    filled: subGoalCells,
    completed: [] as number[],
  },
  {
    title: '하나씩 달성해요',
    description: '완료한 칸을 표시하며 목표에 가까워지는 흐름을 확인해요.',
    filled: subGoalCells,
    completed: completedCells,
  },
]

// 앱 온보딩의 예시 기록과 같다. 문자열 하나가 한 주(월요일부터)의 하루 완료 수다.
const heatmapWeeks = [
  '0100010', '1000100', '0102000', '1010010', '0120100', '1013001', '0210110', '1201020',
  '2140201', '1320150', '2142030', '1512104', '3241270', '4153141', '2471520', '121',
]

function StoreLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`store-links${compact ? ' store-links--compact' : ''}`} aria-label="앱 다운로드">
      <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="store-button store-button--dark">
        <img className="store-button__brand-icon" src="/assets/apple.svg" alt="" width="22" height="22" />
        <span className="store-button__label">
          <span className="store-button__caption">iPhone에서</span>
          <strong>App Store</strong>
        </span>
        <ArrowUpRightIcon className="store-button__arrow" size={18} weight="bold" aria-hidden="true" />
      </a>
      <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="store-button store-button--light">
        <img className="store-button__brand-icon" src="/assets/googleplay.svg" alt="" width="22" height="22" />
        <span className="store-button__label">
          <span className="store-button__caption">Android에서</span>
          <strong>Google Play</strong>
        </span>
        <ArrowUpRightIcon className="store-button__arrow" size={18} weight="bold" aria-hidden="true" />
      </a>
    </div>
  )
}

// 앱의 BandalartChart와 같은 배치. 세부 목표마다 2×3 또는 3×2 묶음으로 나뉜다.
const boardGroups = [
  [0, 1, 2, 5, 6, 7],
  [3, 4, 8, 9, 13, 14],
  [10, 11, 15, 16, 20, 21],
  [17, 18, 19, 22, 23, 24],
]

function BandalartBoard({ filled, completed, labels }: { filled: number[]; completed: number[]; labels?: string[] }) {
  return (
    <div className="bandalart-board" aria-hidden="true">
      {boardGroups.map((group) => (
        <div key={group[0]} className="bandalart-board__group">
          {group.map((index) => (
            <span
              key={index}
              className={[
                filled.includes(index) ? 'is-category' : '',
                completed.includes(index) ? 'is-complete' : '',
              ].filter(Boolean).join(' ')}
            >
              {labels && (labels[index] ? <b>{labels[index]}</b> : <PlusIcon className="cell-plus" weight="bold" />)}
              {completed.includes(index) && (
                <svg viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="9.25" />
                  <path d="M6.109 10.556 8.068 12.123C8.528 12.491 9.195 12.436 9.588 11.998L13.887 7.222" />
                </svg>
              )}
            </span>
          ))}
        </div>
      ))}
      <span className="is-main">{labels && <b>{labels[12]}</b>}</span>
    </div>
  )
}

function BandalartGrid() {
  return (
    <div className="grid-card" aria-hidden="true">
      <div className="grid-card__head">
        <span><img src="/assets/emoji/1f3af.webp" alt="" width="28" height="28" /></span>
        <div>
          <small>~2027년 12월 31일</small>
          <strong>2027 새해 목표</strong>
        </div>
        <em>{completionRate}%</em>
      </div>
      <BandalartBoard filled={subGoalCells} completed={completedCells} labels={gridCells} />
      <div className="grid-card__progress"><span style={{ width: `${completionRate}%` }} /></div>
    </div>
  )
}

function templateCells({ title, subGoals }: (typeof templates)[number]) {
  const cells = Array<string>(25).fill('')
  cells[12] = title
  boardGroups.forEach((group, groupIndex) => {
    const subGoal = subGoals[groupIndex]
    const taskCells = group.filter((index) => !subGoalCells.includes(index))
    cells[subGoalCells[groupIndex]] = subGoal.title
    subGoal.tasks.forEach((task, taskIndex) => { cells[taskCells[taskIndex]] = task })
  })
  return cells
}

function mainColor(color: string) {
  return { '--main-color': color } as CSSProperties
}

function TemplatePicker() {
  const [selected, setSelected] = useState(templates[0])

  return (
    <div className="template-picker">
      <ul className="template-list" role="list">
        {templates.map((template) => (
          <li key={template.title}>
            <button type="button" style={mainColor(template.color)} aria-pressed={template === selected} onClick={() => setSelected(template)}>
              <img src={`/assets/emoji/${template.emoji}.webp`} alt="" width="40" height="40" loading="lazy" />
              <span>
                <strong>{template.title}</strong>
                <small>{template.summary}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="template-preview">
        <div className="template-preview__text" aria-live="polite">
          <h3>{selected.title} 템플릿</h3>
          <p>{selected.summary}</p>
        </div>
        <ul className="visually-hidden">
          {selected.subGoals.map(({ title, tasks }) => (
            <li key={title}>{title}: {tasks.join(', ')}</li>
          ))}
        </ul>
        <div className="template-preview__board" key={selected.title} style={mainColor(selected.color)}>
          <BandalartBoard filled={subGoalCells} completed={[]} labels={templateCells(selected)} />
        </div>
        <p className="template-preview__hint">남은 칸은 내 목표로 채우면 돼요.</p>
        <StoreLinks compact />
      </div>
    </div>
  )
}

function heatmapLevel(count: number) {
  if (count >= 7) return 4
  if (count >= 4) return 3
  if (count >= 2) return 2
  return count
}

function Heatmap() {
  return (
    <div className="heatmap" aria-hidden="true">
      {heatmapWeeks.flatMap((week, weekIndex) =>
        [...week].map((count, day) => (
          <span key={`${weekIndex}-${day}`} className={`level-${heatmapLevel(Number(count))}`} />
        )),
      )}
    </div>
  )
}

function App() {
  const privacyLocale = getPrivacyLocale(window.location.pathname)

  if (privacyLocale) {
    return <PrivacyPolicy locale={privacyLocale} />
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">본문으로 바로가기</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="반다라트 홈">
            <img src="/app-icon.png" alt="" width="36" height="36" />
            <span>반다라트</span>
          </a>
          <nav className="header-nav" aria-label="주요 메뉴">
            <a href="#how">사용 방법</a>
            <a href="#templates">템플릿</a>
            <a href="#features">주요 기능</a>
            <a href="/privacy">개인정보처리방침</a>
          </nav>
          <a className="header-cta" href="#download">앱 다운로드</a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero__inner">
            <div className="hero__copy">
              <h1>2027년 목표,<br /><mark>한 칸씩 채워요.</mark></h1>
              <p className="hero__description">
                81칸 만다라트가 부담스러웠다면 5×5, 25칸이면 충분해요.<br className="desktop-break" /> 로그인 없이 새해 목표 템플릿으로 바로 시작하세요.
              </p>
              <StoreLinks />
            </div>
            <div className="hero__visual">
              <div className="hero__shape hero__shape--one" />
              <div className="hero__shape hero__shape--two" />
              <BandalartGrid />
            </div>
          </div>
        </section>

        <section className="steps" id="how" aria-labelledby="steps-title">
          <div className="section-shell">
            <div className="section-heading">
              <h2 id="steps-title">새해 목표,<br />세 단계면 시작할 수 있어요.</h2>
            </div>
            <ol className="step-list">
              {steps.map(({ title, description, filled, completed }, index) => (
                <li key={title}>
                  <BandalartBoard filled={filled} completed={completed} />
                  <strong>{index + 1}. {title}</strong>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="templates" id="templates" aria-labelledby="templates-title">
          <div className="section-shell">
            <div className="section-heading">
              <h2 id="templates-title">빈칸이 막막하면<br />템플릿 10종을 쓰세요.</h2>
              <p>하나를 눌러 어떤 목표가 들어 있는지 보세요.</p>
            </div>
            <TemplatePicker />
          </div>
        </section>

        <section className="features" id="features" aria-label="주요 기능">
          <article className="feature feature--dark">
            <div className="feature__inner">
              <div className="feature__copy">
                <h2>한 해 계획이<br />한 화면에 담겨요</h2>
                <p>핵심 목표 하나를 네 가지 방향으로 나누고, 스무 칸의 실천으로 구체화해요.</p>
              </div>
              <div className="phone-stage phone-stage--mint">
                <div className="phone phone--full">
                  <img src="/assets/screen-goal.webp" alt="2027 갓생 살기 목표를 25칸으로 나눈 반다라트 화면" width="720" height="1397" loading="lazy" />
                </div>
              </div>
            </div>
          </article>

          <article className="feature feature--light">
            <div className="feature__inner feature__inner--reverse">
              <div className="feature__copy">
                <h2>색과 이모지로<br />나답게 구분해요</h2>
                <p>목표에 어울리는 이모지와 색상을 고르고 마감일과 메모를 더해, 다시 보고 싶은 계획을 만들어요.</p>
              </div>
              <div className="phone-stage phone-stage--sky">
                <div className="phone phone--short">
                  <img src="/assets/screen-edit.webp" alt="목표 이모지와 색상 테마를 고르는 반다라트 화면" width="720" height="1565" loading="lazy" />
                </div>
              </div>
            </div>
          </article>

          <article className="feature feature--soft">
            <div className="feature__inner">
              <div className="feature__copy">
                <h2>여러 개의 목표도<br />한곳에서 관리해요</h2>
                <p>운동, 공부, 저축처럼 서로 다른 목표를 각각의 반다라트로 만들고 달성률을 한눈에 확인해요.</p>
              </div>
              <div className="phone-stage phone-stage--yellow">
                <div className="phone">
                  <img src="/assets/screen-list.webp" alt="여러 반다라트와 달성률을 보여주는 목록 화면" width="720" height="1565" loading="lazy" />
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className="support" aria-labelledby="support-title">
          <div className="section-shell">
            <div className="section-heading">
              <h2 id="support-title">작심삼일을 막아주는<br />기록과 알림.</h2>
            </div>
            <div className="habit">
              <div className="habit__record">
                <div>
                  <h3>16주 잔디와 연속 달성</h3>
                  <p>완료한 날이 쌓일수록 칸이 진해져요.</p>
                </div>
                <Heatmap />
              </div>
              <dl className="habit__list">
                <div>
                  <dt>주간 회고와 마감일 알림</dt>
                  <dd>한 주를 돌아보고 중요한 날을 챙겨요.</dd>
                </div>
                <div>
                  <dt>홈 화면 위젯</dt>
                  <dd>앱을 열지 않아도 진행률이 보여요.</dd>
                </div>
                <div>
                  <dt>클라우드 백업</dt>
                  <dd>앱을 다시 설치해도 같은 기기에서 복원해요.</dd>
                </div>
              </dl>
            </div>
            <div className="support__cards">
              <div className="support-card support-card--dark">
                <div>
                  <strong>다크 모드</strong>
                  <p>늦은 밤에도 눈이 편안해요.</p>
                </div>
                <div className="phone">
                  <img src="/assets/screen-dark.webp" alt="다크 모드로 본 반다라트 화면" width="720" height="1565" loading="lazy" />
                </div>
              </div>
              <div className="support-card support-card--share">
                <div>
                  <strong>9:16 스토리 공유</strong>
                  <p>새해 다짐을 이미지 한 장으로 남겨요.</p>
                </div>
                <div className="story-card">
                  <BandalartGrid />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="download" id="download" aria-labelledby="download-title">
          <div className="download__inner">
            <img
              src="/assets/store-graphic.png"
              alt="당신의 목표를 더욱 선명하게, 반다라트 앱 화면"
              width="512"
              height="250"
              className="download__graphic"
              loading="lazy"
            />
            <div className="download__content">
              <div className="download__copy">
                <h2 id="download-title">2027년의 첫 칸,<br />오늘 채워보세요.</h2>
                <p>무료로 시작할 수 있고, 로그인도 필요 없어요.</p>
              </div>
              <StoreLinks compact />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand brand--footer" href="#top" aria-label="반다라트 홈">
            <img src="/app-icon.png" alt="" width="32" height="32" />
            <span>반다라트</span>
          </a>
          <p>부담 없는 만다라트 계획표로 목표를 더욱 선명하게.</p>
          <a href="/privacy">개인정보처리방침</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>문의하기</a>
          <small>© {new Date().getFullYear()} BandalArt</small>
        </div>
      </footer>
    </div>
  )
}

export default App
