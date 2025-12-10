

// 검색 조건 및 검사 항목 타입 정의
export interface SearchParams {
    ptNo? : string; //검사번호
    patNm? : string; // 환자명
    pid? : string; // 환자번호
    region? : string; // 지역
}

// 검사 목록 조회용 검색 조건 타입 정의
export interface BiopsySearchParams extends SearchParams {
    acptStat? : string;
    patNm? : string;
}
// 슬라이드 목록 조회용 검색 조건 타입 정의
export interface SlideSearchParams extends SearchParams {
    slidBrcdCont? : string;
}

// 검사 항목 그리드용 타입 정의
export interface InspectionItem {
    no?: number; // 순번
    region?: string; // 지역
    ptNo?: string; // 병리번호
    pid?: string; // 등록번호
    patNm?: string; // 환자명
    rcrpDt?: string; // 접수일시
    acptStat?: '스캔 대기' | '스캔 완료' | string; // 검사상태
    lastWorkDt?: string; // 최근작업일시
}

// 슬라이드 항목 그리드용 타입 정의
export interface SlideItem {
    no: number; // 순번
    jobSeq: number; // 작업
    region: string; // 지역
    ptNo: string; // 병리번호
    pid: string; // 등록번호
    patNm: string; // 환자명
    slidBrcdCont: string;//바코드 번호
    dyeNm: string; // 염색명
    morpKndCd: string; // 형태 계측
    rcepDt: string; // 접수일시
    rgstDt: string; // 등록 일시

}

export interface SlideDetailItem {
    no: number; // 순번
    region: string; // 지역
    ptNo: string; // 병리번호
    scanStat: string // 접수상태
    pid: string; // 등록번호
    patNm: string; // 환자명
    insDt: string; // 생성시간
    delDt: string; // 삭제시간
    slidBrcdCont: string;//바코드 번호
    dyeNm: string; // 염색명
    morpTrgetYn: string; // 형태 계측
    morpKndCd: string; // 형태 계측 코드
    morpReqDt: string; // 형태 계측 요청 시간
    morpResDt: string; // 형태 계측 완료 시간
    morpURL: string; // 형태 계측 url
    morpDir: string; // 형태계측 pdf 경로
    imgSlidId: string; //이미지 슬라이드 id
    imgDir: string //이미지 파일 경로
    jsonData: string; // json Data
    
    
    
    
    
    
    
    rcepDt: string; // 접수일시
    rgstDt: string; // 등록 일시
}

export interface SearchConditionBoxProps {
    searchParams: BiopsySearchParams;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onSearch: (searchParams:BiopsySearchParams) => void;
}

export interface PaginationProps {
    totalPages: number;
    onPageChange: (page: number) => void;
}

export interface ListSectionProps {
    currentData: InspectionItem[];
    totalCount: number;
    itemsPerPage: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    onRowClick: (item: InspectionItem) => void;
    isModalOpen: boolean;
    selectedItem: InspectionItem | null;
    onModalClose: () => void;
    searchParams: SearchParams;
}


export interface SlideListSectionProps {
    data?: SlideItem[];
    totalCount?: number;
    onRowClick?: (item: InspectionItem) => void;
    isModalOpen?: boolean;
    selectedItem?: InspectionItem | null;
    onModalClose?: () => void;
}

export interface SlideSearchConditionBoxProps {
    searchParams: SlideSearchParams 
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onSearch: () => void;
}
