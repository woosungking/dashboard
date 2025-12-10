// -----------------------------------------------------------------------------
// 접수건수 (WeeklyTrend)
// - todayExamCount: 오늘 접수된 검사 건수 (정수)
// - weekAgoExamCount: 1주 전 동일 요일에 접수된 검사 건수 (정수)
// -----------------------------------------------------------------------------
export interface WeeklyTrend {
    todayExamCount: number        // 오늘 접수된 검사 건수
    weekAgoExamCount: number      // 지난주 같은 요일의 접수 건수
}



// -----------------------------------------------------------------------------
// 육안 검사 현황 (TodayExamAndGrossSummary)
// - todayGrossImageCount: 오늘 촬영된 육안 이미지 수 (정수)
// - weekAgoGrossImageCount: 1주 전 동일 요일의 육안 이미지 수 (정수)
// -----------------------------------------------------------------------------
export interface TodayExamAndGrossSummary {
    todayGrossImageCount: number      // 오늘 촬영된 육안 이미지 수
    weekAgoGrossImageCount: number    // 지난주 같은 요일의 육안 이미지 수
}



// -----------------------------------------------------------------------------
// 스캔 완료 현황 (ScannedSlideProgress)
// - scannedSlideCount: 오늘 기준 스캔 완료 슬라이드 수 (정수)
// - weekAgoScannedSlideCount: 1주 전 동일 요일의 스캔 완료 슬라이드 수 (정수)
// -----------------------------------------------------------------------------
export interface ScannedSlideProgress {
    scannedSlideCount: number           // 오늘 기준 스캔 완료 슬라이드 수
    weekAgoScannedSlideCount: number    // 지난주 같은 요일의 스캔 완료 슬라이드 수
}



// -----------------------------------------------------------------------------
// 형태계측 현황 (MorphometryProgress)
// - aiResultCount: AI가 분석 완료한 계측(형태계측) 결과 수 (정수)
// -----------------------------------------------------------------------------
export interface MorphometryProgress {
    aiResultCount: number // AI(인공지능)가 분석 완료한 계측 결과 수
    weekAgoAiResultCout: number
 
}



// -----------------------------------------------------------------------------
// 판독 대기 (ReadingProgress)
// - readingWaitingCount: 판독 대기 중인 슬라이드 수 (정수)
// - readingTotalCount: 판독 관련 총 슬라이드 수 (정수) — 보통 waiting + completed
// -----------------------------------------------------------------------------
export interface ReadingProgress {
    readingWaitingCount: number      // 판독 대기 중인 슬라이드 수
     readingTotalCount: number        // 판독 총 개수 (대기 + 완료)
}

// -----------------------------------------------------------------------------
// 판독 완료 (ReadingProgress)
// - readingCompletedCount: 판독 완료된 슬라이드 수 (정수)
// - readingTotalCount: 판독 관련 총 슬라이드 수 (정수) — 보통 waiting + completed
// -----------------------------------------------------------------------------
export interface ReadingProgress2 {
    readingCompletedCount: number    // 판독 완료된 슬라이드 수
    readingTotalCount: number        // 판독 총 개수 (대기 + 완료)
}



// -----------------------------------------------------------------------------
// 현재 진행 현황 (ProcessStatusSummary)
// - previousDayBlockCount: 전일 생성된 파라핀 블록 수 (정수)
// - sectioningCount: 박절(Sectioning) 작업 건수 (정수)
// - embeddingCount: 포매(Embedding) 작업 건수 (정수)
// - scannedSlideCount: 스캔 완료 슬라이드 수 (정수)
// -----------------------------------------------------------------------------
export interface ProcessStatusSummary {
    previousDayBlockCount: number // 전일 생성된 블록 수
    embeddingCount: number        // 포매(Embedding) 작업 건수
    sectioningCount: number       // 박절(Sectioning) 작업 건수
    scannedSlideCount: number     // 스캔 완료 슬라이드 수
}



// -----------------------------------------------------------------------------
// 접수·육안 요약 (TodayExamAndGross)
// - todayExamCount: 오늘 접수된 검사 건수 (정수)
// - todayGrossImageCount: 오늘 촬영된 육안 이미지 수 (정수)
// -----------------------------------------------------------------------------
export interface TodayExamAndGross {
    todayExamCount: number         // 오늘 접수된 검사 건수
    todayGrossImageCount: number   // 오늘 촬영된 육안 이미지 수
}



// -----------------------------------------------------------------------------
// 최근 7일 블록 저장 현황 (WeeklyBlockSummary)
// - weeklyBlockCounts: 날짜별 블록 생성 수 목록
//   - receiptDate: 접수 날짜(ISO 8601 문자열 권장, 예: '2025-12-04T00:00:00')
//   - blockCount: 해당일 생성된 파라핀 블록 수 (정수)
// -----------------------------------------------------------------------------
export interface WeeklyBlockSummary {
    weeklyBlockCounts: {
        rcepDate: string  // 접수 날짜 (ISO 8601 권장), 배열임
        blockCount: number   // 해당일 생성된 파라핀 블록 수
    }[]
}



// -----------------------------------------------------------------------------
// 세포·면역·분자 검사 현황 (CytoImmunMoleProgress)
// - cytologyCount: 세포학(Cytology) 검사 건수 (정수)
// - immunohistochemistryCount: 면역조직화학 검사 건수 (IHC, ImmunoHistoChemistry) (정수)
// - molecularTestCount: 분자/유전자 검사 건수 (정수)
// -----------------------------------------------------------------------------
export interface CytoImmunMoleProgress {
    cytologyCount: number                    // 세포학(Cytology) 검사 건수
    immunohistochemistryCount: number        // 면역조직화학(IHC) 검사 건수
    molecularTestCount: number               // 분자/유전자 검사 건수
}


export interface DailyBlockCount {
    rcepDate: string;
    blockCount: number;
}

export interface DashboardMessage {
    examCount: number;
    weekAgoExamCount: number;
    grossImageCount: number;
    weekAgoGrossImageCount: number;
    scanedSlideCout: number;
    weekAgoScanedSlideCout: number;
    aiResultCout: number;
    weekAgoAiResultCout: number;
    readingWaitCount: number;
    readingCompletedCount: number;
    readingAllCount: number;
    previousDayBlockCount: number;
    embeddingCount: number;
    sectioningCount: number;
    immunoCount: number;
    cytologyCount: number;
    molecularCount: number;
    weeklyBlockCounts?: DailyBlockCount[];
}


export interface DashBoardData{
    weeklyTrend: WeeklyTrend;
    todayExamAndGrossSummary: TodayExamAndGrossSummary;
    scannedSlideProgress: ScannedSlideProgress;
    morphometryProgress: MorphometryProgress;
    readingProgress: ReadingProgress;
    readingProgress2: ReadingProgress2;
    processStatusSummary: ProcessStatusSummary;
    todayExamAndGross: TodayExamAndGross;
    weeklyBlockSummary: WeeklyBlockSummary;
    cytoImmunMoleProgress: CytoImmunMoleProgress;    
}