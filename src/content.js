const content = {
  brand: {
    name: 'NextDraft',
    tagline: '누군가의 미완성, 당신의 새로운 시작.',
  },
  navigation: [
    { label: '서비스 소개', href: '#about' },
    { label: '프로젝트 탐색', href: '#projects' },
    { label: '주요 기능', href: '#features' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
  ],
  headerCta: '출시 소식 받기',
  ui: {
    menuOpen: '메뉴 열기',
    menuClose: '메뉴 닫기',
    navigationLabel: '주요 메뉴',
    progress: '진행률',
    cardOpenLabel: '상세 정보 보기',
    stepPrefix: '단계',
  },
  hero: {
    headingBefore: '누군가의 미완성,',
    headingHighlight: '당신의 새로운 시작',
    description:
      '멈춰 있던 프로젝트를 발견하고, AI가 분석한 개발 현황과 인수인계 가이드를 통해 새로운 가능성을 이어가세요.',
    primaryCta: '프로젝트 둘러보기',
    secondaryCta: '내 프로젝트 등록하기',
    visualLabel: '아이디어의 다음 장을 여는 프로젝트',
    visualLines: ['발견하고', '이해하고', '이어가다'],
  },
  problem: {
    id: 'about',
    heading: '멈춰 있는 프로젝트와 막막한 첫 시작, 이어줄 방법이 필요합니다.',
    leftTitle: '프로젝트를 이어 맡길 사람을 찾는 분',
    rightTitle: '새로운 프로젝트를 찾는 분',
    leftPoints: [
      '시간과 인력 부족으로 프로젝트를 중단한 경험이 있습니다.',
      '기존에 만든 코드, 디자인, 기획서가 활용되지 못하고 방치됩니다.',
      '프로젝트를 이어서 개발할 사람을 찾기 어렵습니다.',
    ],
    rightPoints: [
      '새로운 아이디어를 발굴하는 데 많은 시간이 필요합니다.',
      '기획부터 초기 개발까지 모든 과정을 처음부터 시작해야 합니다.',
      '자신의 관심 분야와 기술 역량에 적합한 프로젝트를 찾기 어렵습니다.',
    ],
    takeaway:
      '누군가에게 멈춰 있는 프로젝트가 다른 누군가에게는 새로운 출발점이 될 수 있습니다.',
  },
  features: {
    id: 'features',
    heading: '프로젝트의 다음 단계를 연결합니다.',
    items: [
      {
        icon: '◌',
        title: '잠들어 있는 프로젝트를 공유하세요.',
        description:
          '중단된 프로젝트의 소스코드, 디자인, 기획서를 등록하고 새로운 창작자에게 전달할 수 있습니다. 무료 공유, 유료 양도, 공동 개발 등 원하는 거래 방식을 선택할 수 있습니다.',
      },
      {
        icon: '✳',
        title: '시작하기 전에 프로젝트를 이해하세요.',
        description:
          'AI가 프로젝트의 기술 스택, 구현된 기능, 미구현 기능, 잠재적인 문제를 분석하여 새로운 창작자가 프로젝트의 현재 상태를 파악할 수 있도록 돕습니다.',
      },
      {
        icon: '⌕',
        title: '나에게 맞는 프로젝트를 발견하세요.',
        description:
          '사용자의 관심 분야, 보유 기술, 개발 경험, 프로젝트 목표를 기반으로 적합한 프로젝트를 탐색하고 추천받을 수 있습니다.',
      },
      {
        icon: '⌘',
        title: '멈춘 지점부터 다시 시작하세요.',
        description:
          'AI가 기존 산출물을 분석하여 프로젝트 구조, 실행 방법, 주요 기능, 남은 작업을 정리한 인수인계 문서와 개발 로드맵을 제공합니다.',
      },
    ],
  },
  projects: {
    id: 'projects',
    heading: '당신의 다음 프로젝트를 발견하세요.',
    description:
      '다양한 분야의 프로젝트를 탐색하고, 멈춰 있던 아이디어의 새로운 가능성을 발견하세요.',
    demoNote: '아래 프로젝트와 진행률은 서비스 설명을 위한 예시입니다.',
    closeButton: '닫기',
    closeLabel: '프로젝트 상세 정보 닫기',
    completedLabel: '구현 완료',
    remainingLabel: '남은 작업',
    fields: {
      deal: '거래 방식',
      materials: '제공 자료',
      handoff: '인계 방식',
      terms: '이용 조건',
    },
    items: [
      {
        name: '모아보기',
        category: '콘텐츠 큐레이션',
        description: '관심 있는 콘텐츠와 정보를 한곳에 모아 정리하는 웹 서비스',
        mockup: {
          type: 'collection',
          title: '모아보기',
          greeting: '좋은 콘텐츠를 모으는 공간',
          search: '콘텐츠 검색',
          categories: ['전체', '아티클', '영상'],
          cards: [
            { category: '디자인', title: '더 나은 인터페이스를 위한 기록' },
            { category: '라이프', title: '오늘 발견한 새로운 이야기' },
          ],
        },
        technologies: ['React', 'TypeScript', 'Firebase'],
        progress: 65,
        completed: ['회원가입 및 로그인', '콘텐츠 저장', '카테고리 분류'],
        remaining: ['맞춤형 콘텐츠 추천', '검색 기능 개선'],
        deal: '무료 공유',
        materials: ['소스코드', '기획서'],
        handoff: '온라인 미팅 및 문서 전달',
        terms: '등록자가 명시한 라이선스 범위 내 이용',
      },
      {
        name: '하루기록',
        category: '라이프스타일',
        description: '일상의 기록과 습관을 관리하고 돌아보는 모바일 앱',
        mockup: {
          type: 'diary',
          title: '하루기록',
          greeting: '오늘의 기록',
          prompt: '오늘의 기분은 어떤가요?',
          habitsTitle: '오늘의 작은 습관',
          habits: ['가볍게 움직이기', '책 읽기'],
        },
        technologies: ['Flutter', 'Dart', 'Supabase'],
        progress: 40,
        completed: ['사용자 인증', '일기 작성', '데이터 저장'],
        remaining: ['통계 화면', '푸시 알림', '캘린더 기능'],
        deal: '공동 개발자 모집',
        materials: ['소스코드', 'UI 디자인'],
        handoff: '인수인계 문서 및 온라인 미팅',
        terms: '기존 개발자와 협의',
      },
      {
        name: '로컬메이트',
        category: '로컬 커뮤니티',
        description: '동네의 공간과 소식을 탐색하고 공유하는 지역 기반 서비스',
        mockup: {
          type: 'local',
          title: '로컬메이트',
          search: '장소나 동네 검색',
          categories: ['카페', '작업 공간', '문화 공간'],
          nearbyTitle: '우리 동네 발견하기',
          nearbyDescription: '지금 가까운 공간을 둘러보세요.',
        },
        technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
        progress: 75,
        completed: ['지도 기반 장소 탐색', '장소 등록', '즐겨찾기'],
        remaining: ['사용자 리뷰', '알림 기능', '모바일 최적화'],
        deal: '유료 양도',
        materials: ['소스코드', '디자인', '기획서', '데이터베이스 설계'],
        handoff: '코드 저장소 및 문서 전달',
        terms: '별도 저작재산권 양도 계약에 따름',
      },
    ],
  },
  process: {
    id: 'how-it-works',
    heading: '등록부터 인계까지, 새로운 시작을 함께합니다.',
    description: '복잡한 과정 없이 프로젝트의 다음 단계를 준비하세요.',
    steps: [
      {
        number: '01',
        title: '프로젝트 등록',
        description:
          '이어갈 사람을 찾고 싶은 프로젝트의 소스코드, 디자인, 기획서 등의 산출물을 등록합니다. 거래 방식과 이용 조건을 설정합니다.',
      },
      {
        number: '02',
        title: 'AI 분석',
        description:
          'AI가 프로젝트의 기술 스택, 개발 현황, 구현된 기능, 남은 작업을 분석하여 프로젝트 정보를 정리합니다.',
      },
      {
        number: '03',
        title: '탐색 및 매칭',
        description:
          '사용자는 프로젝트를 탐색하고 자신의 관심 분야와 기술 역량에 적합한 프로젝트를 찾습니다.',
      },
      {
        number: '04',
        title: '프로젝트 인계',
        description:
          '참여자 간 거래 조건과 권리 범위를 확인한 후 프로젝트를 인계받습니다. AI가 제공하는 인수인계 문서와 개발 로드맵을 활용하여 개발을 이어갑니다.',
      },
    ],
  },
  faq: {
    id: 'faq',
    heading: '자주 묻는 질문',
    items: [
      {
        question: 'NextDraft는 어떤 서비스인가요?',
        answer:
          '중단된 프로젝트의 코드와 디자인, 기획 자료를 AI로 분석하고, 프로젝트를 이어갈 새로운 창작자와 연결하는 플랫폼입니다.',
      },
      {
        question: 'AI는 프로젝트를 어떻게 분석하나요?',
        answer:
          '제공된 자료를 바탕으로 기술 스택과 구현된 기능, 남은 작업을 정리해 프로젝트를 이해하고 다시 시작하는 데 필요한 정보를 제공합니다.',
      },
      {
        question: '프로젝트를 인계받으면 저작권도 함께 이전되나요?',
        answer:
          '저작권이나 이용 권한은 자동으로 이전되지 않습니다. 프로젝트별 이용 조건과 라이선스 범위를 확인하고, 필요한 경우 참여자 간 별도 계약을 진행해야 합니다.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    heading: '당신의 다음 프로젝트가 기다리고 있습니다.',
    description:
      'NextDraft의 새로운 시작에 함께하세요. 출시 소식과 서비스 관련 정보를 가장 먼저 전달해 드립니다.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력해 주세요',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '등록이 완료되었습니다. NextDraft 소식을 가장 먼저 전해드릴게요.',
    duplicate: '이미 등록된 이메일 주소입니다.',
    storageError: '브라우저 저장소에 접근할 수 없어 등록하지 못했습니다. 저장소 설정을 확인해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
    privacyNotice: '이메일 주소는 이 브라우저에만 저장되며 서버로 전송되지 않습니다.',
  },
  footer: {
    about: '서비스 소개',
    privacy: '개인정보 처리 및 이용 조건 안내',
    copyright: '© NextDraft. All rights reserved.',
  },
}

export default content
