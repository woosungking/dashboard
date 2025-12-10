import React, { useEffect, useState } from 'react';
import MainFrame from './component/MainFrame';
import SlideListDetailModal from './component/SlideListDetailModal';
import SearchBox from '../slideList(v2)/component/SearchBox'
import type { InspectItems, InspectSearchParams, SlideItems, SlidModalItems} from './type/types';
import {getInspectionItems, getSlideItems, getSlideModalItems} from './api/apis'
import InspectionCard from '../slideList(v2)/component/InspectionCard';
import SlideCard from './component/SlideCard';

const InspectionPage: React.FC = () => {

/*//=======================================================================================
// API 요청
//---------------------------------------------------------------------------------------*/   
const fetchInspectPageData = async (
  offset: number,
  itemsPerPage: number,
  searchParams: InspectSearchParams
): Promise<InspectItems[]> => {
  try {
    const response = await getInspectionItems(offset, itemsPerPage, searchParams);
    return response.data.data; 
  } catch (error) {
    console.error(error);
    return [];
  }
};

const fetchSlidePageData = async (
  selectedItem:InspectItems
) =>{
  try{
    const searchParams:InspectSearchParams = {
      rcepDt: "", // 접수 일자
      recpEndDt: "", // 접수 일자
      ptNo: selectedItem.ptNo,  // 병리 번호
      pid: "", // 등록 번호
      status: "", // 판독 상태
      slidBrcdCont: "" // 바코드 번호
    }
    const response = await getSlideItems(searchParams);
    return response.data.data;
    
  }catch(error){

  }
}

const fetchSlideModalData = async (
  selectedItem:SlideItems
) =>{
  try{
    const searchParams: SlideItems = {
      ptNo: "",
      blockNm: "",
      spcnNm: "",
      spcnCd: "",
      status: "",
      slidBrcdCont: "",
      dyeNm: "",
      analysisType: "",
      morpKndCd: "",
      firstWriteDT: "",
      lastUpdateDT: "",
      ImgSlidIds: []
    };

    const response = await getSlideModalItems(searchParams);
    return response.data.data;
    
  }catch(error){

  }
}


/*//=======================================================================================
// 검색 조건에 들어갈 Data State 정의부
//---------------------------------------------------------------------------------------*/
    //검사 검색조건에 들어 갈 Data State
    const [inspectSearchParams, setInspectSearchParams] = useState<InspectSearchParams>({
        ptNo: '', // 병리번호
        pid: '', // 등록번호
        rcepDt: '', // 접수일시
        recpEndDt:'', // 접수일시 
        slidBrcdCont: '', // 바코드 번호
        status: ""     // 검사상태
    });
    
    // 검사 목록에 들어 갈 Data
    const [currentInspectListItems, setCurrentInspectListItems] = React.useState<InspectItems[]>([]);
    
    // 검사목록 에서 선택된 아이템 State
    const [selectedInspectItem, setSelectedInspectItem] = React.useState<InspectItems>();

    // 슬라이드 목록에 들어갈 Data
    const [currentSlideListItems, setCurrentSlideListItems] = React.useState<SlideItems[]>([]);

    //슬라이드 목록 에서 선택된 아이템
    const [selectedSlideItem, setSelectedSlideItem] = React.useState<SlideItems | null>(null);

    // 모달에 들어 갈 Data
    const [currentSlideModalItems, setCurrentSlideModalItems] = React.useState<SlidModalItems | null>(null);


/*//=======================================================================================
// 핸들러 정의부
//---------------------------------------------------------------------------------------*/

//검색 박스 조회 버튼 클릭시 발생
const onSearchBoxBtnClick = async() => {
  console.log("-------------------------");
  console.log(inspectSearchParams);
  // 첫 검색이므로, pagenumber는 1로 고정
  const data = await fetchInspectPageData(0,10,inspectSearchParams);
  setCurrentInspectListItems(data);
  console.log("--------------------------------------");
  console.log(data);
}

// 페이지 이동시 발생
const onInspectSlidPageChange= async(pageNumber:number)=>{
  console.log("현재 페이지 : ", pageNumber);
  const data = await fetchInspectPageData(pageNumber-1, 10, inspectSearchParams);
  setCurrentInspectListItems(data);
  
}


//페이지 첫 랜더링 시 데이터 조회
useEffect(() => {

  // 검색 기록 초기화
  setInspectSearchParams({
        ptNo: '', // 병리번호
        pid: '', // 등록번호
        rcepDt: '', // 접수일시
        recpEndDt:'', // 접수일시 
        slidBrcdCont: '', // 바코드 번호
        status: ""     // 검사상태
  })
  const initParams: InspectSearchParams = {
    rcepDt: '',
    recpEndDt: '',
    ptNo: "",      // 병리 번호
    pid: "",       // 등록 번호
    status: "",    // 판독 상태
    slidBrcdCont: "" // 바코드 번호
  };
  const fetchData = async () => {
    try {
      const data = await fetchInspectPageData(1, 10, initParams);
      setCurrentInspectListItems(data);
    } catch (error) {
      console.error("데이터 fetch 실패:", error);
    }
  };
  fetchData();
}, []);

const isFirst1 = React.useRef(true);
useEffect(()=>{
    if (isFirst1.current) {
     isFirst1.current = false;
     return; // 🔥 최초 렌더 때 실행 막기
    }
    console.log("슬라이드 데이터 조회중!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
    const fetchData = async() => {
      try{
        const data = await fetchSlidePageData(selectedInspectItem as InspectItems);
        setCurrentSlideListItems(data);
      } catch(error){
        console.error("데이터 fetch 실패:", error);
      }    
    }
    
    fetchData();
},[selectedInspectItem]);

const isFirst2 = React.useRef(true);
useEffect(()=>{
    if (isFirst2.current) {
     isFirst2.current = false;
     return; // 🔥 최초 렌더 때 실행 막기
    }  
  const fetchData = async()=>{
    const data = await fetchSlideModalData(selectedSlideItem as SlideItems)
    setCurrentSlideModalItems(data);
  }
  
  fetchData();
  
},[selectedSlideItem]);

return (
    <MainFrame>
      <SearchBox searchParams={inspectSearchParams} updateParam={setInspectSearchParams} onBtnClick={onSearchBoxBtnClick}></SearchBox>
      <InspectionCard 
        onPageChange={onInspectSlidPageChange}
        totalPage={100}
        data={currentInspectListItems as InspectItems[]}
        updateSelectedInspectListItems={setSelectedInspectItem as React.Dispatch<React.SetStateAction<InspectItems>>}
        />
      <SlideCard
       data={currentSlideListItems}
       updateSelectedSlideItem={setSelectedSlideItem as React.Dispatch<React.SetStateAction<SlideItems>>
     }
      />
      <SlideListDetailModal
        data={currentSlideModalItems}
        updateSlideModalItems={setCurrentSlideModalItems}
      />
    </MainFrame>
);

    
};


export default InspectionPage;
