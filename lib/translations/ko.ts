import type { Translations } from "./en";

type DeepMutable<T> = {
  -readonly [K in keyof T]: T[K] extends (...args: infer A) => infer R
    ? (...args: A) => R
    : T[K] extends object
      ? DeepMutable<T[K]>
      : T[K] extends string
        ? string
        : T[K];
};

export const ko: DeepMutable<Translations> = {
  nav: {
    address: "주소",
    transactions: "트랜잭션",
    contracts: "컨트랙트",
    tokens: "토큰",
    blocks: "블록",
    analytics: "분석",
    hackathons: "해커톤",
  },
  hero: {
    headline: "탐색하기",
    subtitle: "내 인생을 위한 블록 탐색기.",
    placeholder: "프로젝트, 체인, 스킬, 해커톤 검색...",
    try: "추천:",
    noResults: (q: string) => `"${q}"에 대한 결과 없음`,
  },
  address: {
    title: "주소",
    subtitle: "개발자 프로필",
    overview: "개요",
    specialties: "전문 분야",
    chains: "체인",
    companions: "컴패니언 NFT",
    view: "보기",
    exp: "경력",
  },
  profile: {
    description:
      "Web2와 Web3를 넘나드는 프리랜서 개발자. 해커톤, 실험적 프로젝트, 새로운 블록체인 생태계 탐험을 즐깁니다.",
    specialties: ["Web3 인프라", "스마트 컨트랙트", "DApp 개발"],
  },
  lifeChain: {
    title: "인생 블록체인",
    subtitle: "각 블록은 인생 여정의 이정표입니다",
    blockHeight: "블록 높이",
    timestamp: "타임스탬프",
    description: "설명",
    relatedProjects: "관련 프로젝트",
    confirmations: "컨펌 수",
    status: "상태",
    finalized: "확정됨",
    fork: "포크",
    merge: "병합",
    ongoing: "진행 중",
    blocks: {
      "19980405": {
        event: "탄생",
        description: "체인의 시작. 제네시스 블록 생성.",
      },
      "20140302": {
        event: "고등학교 입학",
        subtitle: "관광고등학교 · 관광영어통역과",
        description: "관광과 영어 통역에 특화된 고등학교 입학.",
      },
      "20171220": {
        event: "첫 직장",
        subtitle: "삼구무역 · 수출 전문",
        description: "수출 전문 무역회사 입사. 첫 직업 경험.",
      },
      "20200302": {
        event: "대학교 입학",
        subtitle: "앙트러프러너십 · IT공학 복수전공",
        description: "앙트러프러너십과 IT공학 복수전공. 개발자 커리어를 위한 기술적 기반 구축.",
      },
      "20230222": {
        event: "블록체인 개발 학원",
        subtitle: "블록체인 개발 부트캠프",
        description: "집중 블록체인 개발 부트캠프. Solidity, 스마트 컨트랙트 아키텍처, dApp 개발 심화 학습.",
      },
      "20230731": {
        event: "첫 블록체인 해커톤",
        subtitle: "SWF Seoul",
        description: "첫 경쟁 블록체인 해커톤 경험. 압박 속에서 프로토타입을 만드는 스릴.",
      },
      "20240601": {
        event: "첫 프리랜스 프로젝트",
        description: "프리랜스 블록체인 개발 시작. 클라이언트를 위한 dApp과 스마트 컨트랙트 구축.",
      },
    },
  },
  transactions: {
    title: "트랜잭션",
    subtitle: "프로젝트 & 기여",
    txnHash: "Txn 해시",
    method: "메소드",
    project: "프로젝트",
    chain: "체인",
    date: "날짜",
    statusLabel: "상태",
    showing: (n: number) => `${n}개 트랜잭션 표시 중`,
    latestTxn: "최신 Txn",
    descriptionLabel: "설명",
    role: "역할",
    techStack: "기술 스택",
  },
  contracts: {
    title: "컨트랙트",
    subtitle: "스마트 컨트랙트 & 저장소",
    contractName: "컨트랙트 이름",
    language: "언어",
    chain: "체인",
    descriptionCol: "설명",
    codePreview: "코드 미리보기",
    viewOnGithub: "GitHub에서 보기",
    verified: (n: number) => `${n}개 검증된 컨트랙트`,
    allVerified: "모두 검증됨",
  },
  tokens: {
    title: "토큰",
    subtitle: "스킬 & 기술 스택",
    token: "토큰",
    symbol: "심볼",
    level: "레벨",
    proficiency: "숙련도",
    nTokens: (n: number) => `${n}개 토큰`,
    totalSupply: (n: number) => `총 공급량: ${n}개 스킬`,
    categories: { all: "전체", chain: "체인", language: "언어", framework: "프레임워크", tool: "도구" },
  },
  blocksSection: {
    title: "블록",
    subtitle: "커리어 타임라인",
    blockHeight: "블록 높이",
    event: "이벤트",
    category: "카테고리",
    produced: (n: number) => `${n}개 블록 생성됨`,
    chainActive: "체인 활성 중",
  },
  analytics: {
    title: "분석",
    subtitle: "개발자 통계",
    totalProjects: "전체 프로젝트",
    chainsExplored: "탐험한 체인",
    hackathonsJoined: "참가 해커톤",
    contractsWritten: "작성한 컨트랙트",
    projectsPerChain: "체인별 프로젝트",
    techStackUsage: "기술 스택 사용률 (%)",
  },
  hackathonsSection: {
    title: "해커톤",
    subtitle: "경쟁적 빌딩 이벤트",
    eventCol: "이벤트",
    project: "프로젝트",
    chain: "체인",
    dateCol: "날짜",
    result: "결과",
    nHackathons: (n: number) => `${n}개 해커톤`,
    alwaysBuilding: "항상 빌딩 중",
    descriptionLabel: "설명",
  },
  easter: {
    gasPrice: "가스비",
    coffeeLevel: "현재 커피 소비 수준",
    networkStatus: "네트워크 상태",
    online: "온라인",
    brain: "두뇌",
    sleep: "수면",
    motivation: "동기부여",
  },
  footer: {
    allSystems: "모든 시스템 정상 운영 중",
    blockHeight: "블록 높이: 20,480+",
  },
};
