
import type { InspectItems, SlideItems,SlidModalItems } from '../slideList(v2)/type/types';

// 검사 항목 그리드 mock data 1
export const DUMMY_INSPECTION_DATA_UPDATED: InspectItems[] = [
  { no: 1, ptNo: "SE-2024-001", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1001", patNm: "김우성", birth: "1397-05-15", SexCd: "M", drNm: "김우성" },
  { no: 2, ptNo: "SE-2024-002", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1002", patNm: "이순신", birth: "1545-04-28", SexCd: "M", drNm: "박영희" },
  { no: 3, ptNo: "SE-2024-003", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1003", patNm: "이건희", birth: "1504-05-29", SexCd: "F", drNm: "김우성" },
  { no: 4, ptNo: "SE-2024-004", ptNm: "심장 조직검사", status: "스캔진행", done: "10", total: "10", pid: "EX-1004", patNm: "정약용", birth: "1762-09-16", SexCd: "M", drNm: "박영희" },
  { no: 5, ptNo: "SE-2024-005", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1005", patNm: "윤동주", birth: "1917-12-30", SexCd: "M", drNm: "김우성" },
  { no: 6, ptNo: "SE-2024-006", ptNm: "심장 조직검사", status: "스캔진행", done: "10", total: "10", pid: "EX-1006", patNm: "안중근", birth: "1879-09-02", SexCd: "M", drNm: "박영희" },
  { no: 7, ptNo: "SE-2024-007", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1007", patNm: "강감찬", birth: "1948-06-02", SexCd: "M", drNm: "김우성" },
  { no: 8, ptNo: "SE-2024-008", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1008", patNm: "신채호", birth: "1880-12-28", SexCd: "M", drNm: "박영희" },
  { no: 9, ptNo: "SE-2024-009", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1009", patNm: "유관순", birth: "1902-12-16", SexCd: "F", drNm: "김우성" },
  { no: 10, ptNo: "SE-2024-010", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1010", patNm: "김구", birth: "1876-08-29", SexCd: "M", drNm: "박영희" },
  { no: 11, ptNo: "SE-2024-011", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1011", patNm: "장보고", birth: "787-01-01", SexCd: "M", drNm: "김우성" },
  { no: 12, ptNo: "SE-2024-012", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1012", patNm: "이황", birth: "1501-10-26", SexCd: "M", drNm: "박영희" },
  { no: 13, ptNo: "SE-2024-013", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1013", patNm: "허준", birth: "1539-01-01", SexCd: "M", drNm: "김우성" },
  { no: 14, ptNo: "SE-2024-014", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1014", patNm: "윤봉길", birth: "1908-06-21", SexCd: "M", drNm: "박영희" },
  { no: 15, ptNo: "SE-2024-015", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1015", patNm: "김유신", birth: "595-07-21", SexCd: "M", drNm: "김우성" },
  { no: 16, ptNo: "SE-2024-016", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1016", patNm: "이순재", birth: "1944-01-08", SexCd: "M", drNm: "박영희" },
  { no: 17, ptNo: "SE-2024-017", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1017", patNm: "손흥민", birth: "1992-07-08", SexCd: "M", drNm: "김우성" },
  { no: 18, ptNo: "SE-2024-018", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1018", patNm: "박지성", birth: "1981-02-25", SexCd: "M", drNm: "박영희" },
  { no: 19, ptNo: "SE-2024-019", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1019", patNm: "이영애", birth: "1971-01-31", SexCd: "F", drNm: "김우성" },
  { no: 20, ptNo: "SE-2024-020", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1020", patNm: "배용준", birth: "1972-08-29", SexCd: "M", drNm: "박영희" },
  { no: 21, ptNo: "SE-2024-021", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1021", patNm: "류현진", birth: "1987-03-25", SexCd: "M", drNm: "김우성" },
  { no: 22, ptNo: "SE-2024-022", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1022", patNm: "손예진", birth: "1982-02-12", SexCd: "F", drNm: "박영희" },
  { no: 23, ptNo: "SE-2024-023", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1023", patNm: "정우성", birth: "1973-03-20", SexCd: "M", drNm: "김우성" },
  { no: 24, ptNo: "SE-2024-024", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1024", patNm: "김혜수", birth: "1970-09-05", SexCd: "F", drNm: "박영희" },
  { no: 25, ptNo: "SE-2024-025", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1025", patNm: "유재석", birth: "1972-08-14", SexCd: "M", drNm: "김우성" },
  { no: 26, ptNo: "SE-2024-026", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1026", patNm: "강호동", birth: "1970-08-11", SexCd: "M", drNm: "박영희" },
  { no: 27, ptNo: "SE-2024-027", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1027", patNm: "송중기", birth: "1985-09-19", SexCd: "M", drNm: "김우성" },
  { no: 28, ptNo: "SE-2024-028", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1028", patNm: "김연아", birth: "1990-09-05", SexCd: "F", drNm: "박영희" },
  { no: 29, ptNo: "SE-2024-029", ptNm: "앞치마 절도범 집도 수술", status: "스캔대기", done: "5", total: "10", pid: "EX-1029", patNm: "박보검", birth: "1993-06-16", SexCd: "M", drNm: "김우성" },
  { no: 30, ptNo: "SE-2024-030", ptNm: "심장 조직검사", status: "스캔완료", done: "10", total: "10", pid: "EX-1030", patNm: "아이유", birth: "1993-05-16", SexCd: "F", drNm: "박영희" },
];






export const SLIDE_ITEMS: SlideItems[] = [{
  ptNo: "SE-2024-001",
  blockNm: "Block-1",
  spcnNm: "Specimen-1",
  spcnCd: "SPC-1",
  status: "스캔진행",
  slidBrcdCont: "S25-41;2;2;BC;1941",
  dyeNm: "Ki67",
  analysisType: "수동",
  morpKndCd: "MORP-1",
  firstWriteDT: "2025-12-01",
  lastUpdateDT: "2025-12-08",
  ImgSlidIds: ["IMG-1-1-1", "IMG-1-1-2", "IMG-1-1-3"]
},
{
  ptNo: "SE-2024-001",
  blockNm: "Block-1",
  spcnNm: "Specimen-1",
  spcnCd: "SPC-1",
  status: "스캔대기",
  slidBrcdCont: "S25-41;2;2;BC;1941",
  dyeNm: "Ki67",
  analysisType: "수동",
  morpKndCd: "MORP-1",
  firstWriteDT: "2025-12-01",
  lastUpdateDT: "2025-12-08",
  ImgSlidIds: ["IMG-1-1-1", "IMG-1-1-2", "IMG-1-1-3"]
},
{
  ptNo: "SE-2024-001",
  blockNm: "Block-1",
  spcnNm: "Specimen-1",
  spcnCd: "SPC-1",
  status: "스캔대기",
  slidBrcdCont: "S25-41;2;2;BC;1941",
  dyeNm: "Ki67",
  analysisType: "수동",
  morpKndCd: "MORP-1",
  firstWriteDT: "2025-12-01",
  lastUpdateDT: "2025-12-08",
  ImgSlidIds: ["IMG-1-1-1", "IMG-1-1-2", "IMG-1-1-3"]
},
{
  ptNo: "SE-2024-001",
  blockNm: "Block-1",
  spcnNm: "Specimen-1",
  spcnCd: "SPC-1",
  status: "스캔완료",
  slidBrcdCont: "S25-41;2;2;BC;1941",
  dyeNm: "Ki67",
  analysisType: "수동",
  morpKndCd: "MORP-1",
  firstWriteDT: "2025-12-01",
  lastUpdateDT: "2025-12-08",
  ImgSlidIds: ["IMG-1-1-1", "IMG-1-1-2", "IMG-1-1-3"]
},
];

export const SLIDE_MODAL_ITEMS: SlidModalItems={
  ptNo: "SE-2025-001",
  patNm: "홍길동",
  scanStat: "스캔 완료",
  slidBrcdCont: "S25-41;2;2;BC;1941",
  pid: "EX-2025-001",
  dyeNm: "Ki67",
  dyeCd: "DYE-001",
  morpKndCd: "MORP-001",
  morpTrgetYn: "Y",
  morpReqDt: "2025-12-09T10:00:00",
  morpResDt: "2025-12-09T12:00:00",
  morpURL: "https://example.com/morphometry/SE-2025-001",
  morpDir: "/data/morphometry/SE-2025-001.pdf",
  imgSlidId: "IMG-2025-001-1",
  imgDir: "/data/images/IMG-2025-001-1.jpg",
  insDt: "2025-12-09T09:30:00",
  delDt: "",
  jsonData: '{"note":"mock data for testing"}'
}


//전체 건
export const totalCount = 40;
//페이징 갯수
export const itemsPerPage = 10;