// -----------------------------------------------------------------------------
// 검사 검색 조건 
// -----------------------------------------------------------------------------
export interface InspectSearchParams{
    rcepDt: string; // 접수 일자
    recpEndDt: string // 접수 일자
    ptNo: string;  // 병리 번호
    pid: string; // 등록 번호
    status: string; // 판독 상태
    slidBrcdCont: string; // 바코드 번호
}


// -----------------------------------------------------------------------------
// 검사 리스트 항목
// -----------------------------------------------------------------------------
export interface InspectItems{
    no: number; // 순번
    ptNo: string; // 병리번호
    ptNm: string; // 검사명
    status: string; // 판독 상태
    done: string; // 스캔완료 건수
    total: string; // 스캔중 건수
    pid: string; // 등록번호
    patNm: string; // 환저명
    birth: string; // 생년월일
    SexCd: string // 성별
    drNm:string //판독의
}

// -----------------------------------------------------------------------------
// 슬라이드 리스트 항목
// -----------------------------------------------------------------------------
export interface SlideItems{
    ptNo: string; // 병리 번호
    blockNm: string; // 블록 이름
    spcnNm: string; // 검체명
    spcnCd: string; // 검체코드
    status:string;
    slidBrcdCont: string; //바코드 번호
    dyeNm: string; // 염색명
    analysisType: string; // 분석타입
    morpKndCd: string; // 형태계측 코드
    firstWriteDT: string; // 삽입 일시
    lastUpdateDT: string; // 등록 일시
    ImgSlidIds: string[]; // 슬라이드 이미지 아이디
}

export interface SlideImageItem{

}
// -----------------------------------------------------------------------------
//모달 상세 항목(추가 해야함)
// -----------------------------------------------------------------------------
export interface SlidModalItems{

    ptNo: string; // 병리 번호
    patNm: string; // 환자명
    scanStat: string; //접수상태
    slidBrcdCont: string; //바코드 번호
    
    pid: string; // 등록 번호
    
    
    
    dyeNm: string; // 염색명
    dyeCd: string; // 염색코드
    morpKndCd: string; // 형태계측 코드
    morpTrgetYn: string; // 형태계측 대상
    morpReqDt: string; // 형태계측 요청시간
    morpResDt: string; // 형태 계측 완료 시간
    morpURL: string; // 령태계측 URL
    morpDir: string; // 형태계측 pdf 경로
    imgSlidId: string; // 이미지 슬라이드 id
    imgDir: string; // 이미지 파이 경로
    insDt: string; // 생성시간
    delDt: string; // 삭제시간
    jsonData: string; // jsonData
    
}