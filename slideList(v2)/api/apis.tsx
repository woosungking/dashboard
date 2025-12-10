import axios, { Axios } from 'axios'
import type { InspectItems, InspectSearchParams, SlideItems  } from '../type/types'

// 검사 항목 조회
export const getInspectionItems = (
    offset:number,
    limitPage:number,
    searchParams:InspectSearchParams
) => {
    console.log(searchParams);
    const response = axios.get('http://localhost:13612/api/biospy', {
    params: {
        offset, // offset
        limitPage, // 페이장 최대 요소 갯수
        // ========== inspectSearchParms ==========
        status: searchParams.status,
        ptNo: searchParams.ptNo, // 병리 번호
        pid: searchParams.pid, // 등록번호
        rcrpDt: searchParams.rcepDt, // 접수일시
        recpEndDt: searchParams.recpEndDt
        }
    });
    console.log("API 실행 후 응답값(getInspectionItems) ==> ",response);
    return response;
}

// 슬라이드 항목 조회
export const getSlideItems = (
    searchParams:InspectSearchParams
) => {

    const response = axios.get('http://localhost:13612/api/slide',{
        params: {
            ptNo: searchParams.ptNo,
        }
    })
    console.log("API 실행 후 응답값(getSlideItems) ==> ", response);
    return response;
}

// 슬라이드 상세 항목 조회
export const getSlideModalItems = (
    searchParams: SlideItems
) => {
    const response = axios.get('http://localhost:13612/api/modal',{
      params: {
        ptNo: searchParams.ptNo,
        ImgSlidId: searchParams.ImgSlidIds
      }  
    })
    
    console.log("API 실행 후 응답값(getSlideDetailItems) ==>", response);
    return response;
}