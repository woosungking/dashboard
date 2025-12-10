import { http, HttpResponse } from 'msw';
import { DUMMY_INSPECTION_DATA_UPDATED, SLIDE_ITEMS, SLIDE_MODAL_ITEMS } from './Mock';
import type { InspectItems, SlideItems } from '../slideList(v2)/type/types';

export const handlers = [
  //=======================================================================================
  // 검사 목록 -- GET
  //---------------------------------------------------------------------------------------
  http.get('http://localhost:13612/api/biospy', ({ request }) => {

    const url = new URL(request.url);

    // 검색 조건
    const ptNo = url.searchParams.get('ptNo') ?? '';
    const pid = url.searchParams.get('pid') ?? '';
    const status = url.searchParams.get('status') ?? '';
    console.log("asdasd44444444444444444444444444444444444444444444444444444");
    console.log(ptNo);
    // 페이징 계산
    const offset = Number(url.searchParams.get('offset') ?? '0');
    const limitPage = Number(url.searchParams.get('limitPage') ?? '10');

    // DUMMY_DATA 복사
    const data = DUMMY_INSPECTION_DATA_UPDATED;

    // 필터링
    const filteredData = data.filter(item => {
      // ptNo: 병리 번호 포함 여부
      const ptNoMatch = !ptNo || item.ptNo.toLowerCase().includes(ptNo.toLowerCase());

      // pid: 등록 번호 포함 여부
      const pidMatch = !pid || item.pid.toLowerCase().includes(pid.toLowerCase());

      // status: 공백 제거 후 비교
      const statusMatch = !status || item.status?.trim() === status.trim();

  

      // 모두 참이면 필터 통과
      return ptNoMatch && pidMatch && statusMatch;
    });

    const pagedData = filteredData.slice(offset, offset + limitPage);

    return HttpResponse.json({
      data: pagedData,
      totalCount: filteredData.length,
    });
  }),

  //=======================================================================================
  // 슬라이드 목록 -- GET
  //---------------------------------------------------------------------------------------
  http.get('http://localhost:13612/api/slide', ({ request }) => {
    const url = new URL(request.url);

    // 검색 조건
    // const ptNo = url.searchParams.get('ptNo') ?? '';
    // const patNm = url.searchParams.get('patNm') ?? '';
    // const barCodeNum = url.searchParams.get('slidBrcdCont') ?? '';

    // DUMMY_DATA 복사
    const data = SLIDE_ITEMS;

    // // 필터링
    // const filteredSlideItem2: SlideItems[] = data.filter(item =>
    //   (!ptNo || item.ptNo.includes(ptNo)) &&
    //   (!patNm || item.patNm.includes(patNm)) &&
    //   (!barCodeNum || item.slidBrcdCont.includes(barCodeNum))
    // );

    // console.log('전체 필터링 데이터:', filteredSlideItem2);

    return HttpResponse.json({
      data: data,
      totalCount: data.length,
    });
  }),


  //=======================================================================================
  // 슬라이드 모달 -- GET
  //---------------------------------------------------------------------------------------
  http.get('http://localhost:13612/api/modal', ({ request }) => {
    // DUMMY_DATA 복사
    const data = SLIDE_MODAL_ITEMS;

    return HttpResponse.json({
      data: data
    });
  }),
];
