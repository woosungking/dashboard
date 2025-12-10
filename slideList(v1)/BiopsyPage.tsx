import React, { useEffect, useState } from 'react';
import './css/BiopsyPage.css';
import MainFrame from './component/MainFrame';
import SearchConditionBox from './component/BiopsySearchConditionBox';
import ListSection from './component/ListSection';
import SlideListSection from './component/SlideListSection';
import SlideSearchConditionBox from './component/SlideSearchConditionBox';
import SlideListDetailModal from './SlideListDetailModal';
import {totalCount,itemsPerPage  } from '../testAPI/Mock';
import type { InspectionItem, BiopsySearchParams, SlideSearchParams, SlideItem, SearchParams } from './type/types';
import {getBiopsyList, getSlideList} from './api/apis'

    
const Biopsypage: React.FC = () => {

/*//=======================================================================================
// API 요청
//---------------------------------------------------------------------------------------*/   
const fetchBiopsyPageData = async (
  offset: number,
  itemsPerPage: number,
  searchParams: BiopsySearchParams
): Promise<InspectionItem[]> => {
  try {
    const response = await getBiopsyList(offset, itemsPerPage, searchParams);

    return response.data.data; 
  } catch (error) {
    console.error(error);
    return [];
  }
};


const fetchSlidePageData = async (
  searchParams: SlideSearchParams
): Promise<SlideItem[]> => {
  try {
    console.log("wowowowowow");
    console.log(searchParams);
    const response = await getSlideList(searchParams);
    return response.data.data; 
  } catch (error) {
    console.error(error);
    return [];
  }
};




/*//=======================================================================================
// 검색 조건에 들어갈 Data State 정의부
//---------------------------------------------------------------------------------------*/
    //검사 검색조건에 들어 갈 Data State
    const [biopsySearchParams, setBiopsySearchParams] = useState<BiopsySearchParams>({
        ptNo: '', // 병리번호
        patNm: '', // 환자이름
        region: '', // 지역
        acptStat: '', // 접수상태
        pid: ""     // 환자번호
    });
    
    //슬라이드 검색조건에 들어 갈 Data State
    const [slideSearchParams, setSlideSearchParams] = useState<SlideSearchParams>({
        ptNo: '', // 병리번호
        patNm: '', // 환자이름
        region: '', // 지역
        slidBrcdCont: '', // 바코드 번호
        pid: ""     // 환자번호
    });

    
/*//=======================================================================================
// 모달 관련 State 정의부
//---------------------------------------------------------------------------------------*/
    //모달에 뿌려줄 Slide에서 선택된 아이템 State
    const [selectedItem, setSelectedItem] = useState<InspectionItem | null>(null);

    //slide 그리드 ON/OFF State
    const [isSliceModalOpen, setIsSliceModalOpen] = useState(false);

    //모달 관련 ON/OFF State
    const [isModalOpen, setIsModalOpen] = useState(false);

/*//=======================================================================================
// 페이징 처리 관련 State 정의부
//---------------------------------------------------------------------------------------*/

    //페이징 처리를 위한 State
    //const [currentPage, setCurrentPage] = useState(1);
    

/*//=======================================================================================
// 핸들러 정의부
//---------------------------------------------------------------------------------------*/
    // 검색 조건 변경 핸들러
    const handleBiopsySearchChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        console.log(e.target.value);
        setBiopsySearchParams({ ...biopsySearchParams, [e.target.name]: e.target.value });
    };
    
    const handleSlideSearchChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        console.log(e.target.value);
        setSlideSearchParams({ ...slideSearchParams, [e.target.name]: e.target.value });
    };
    
    // "검사목록조회" 그리드 행 클릭 핸들러
    //   => 슬라이스 화면으로 전환
    const handleBiopsyRowClick = (item: InspectionItem) => {
        setIsSliceModalOpen(true);   // 슬라이스 화면 전환
        setSelectedItem(item); // 전환과 동시에 어떤 요소가 선택되었는지 저장
        
    };

    const handleBiopsyBackClick = () => {
        console.log('슬라이드 상세 모달 닫기');
        setIsSliceModalOpen(false);  // 검사목록 화면 전환
        setSelectedItem(null); // 닫힐때 선택 된 요소 상태 Flush
    }
    
    // "슬라이드조회" 그리드 행 클릭 핸들러
    //   - 슬라이드 상세 모달 오픈
    const handleSlideRowClick = (item: InspectionItem) => {
        setSelectedItem(item); // 현제 클릭 된 아이템을 상태에 저장
        setIsModalOpen(true)  // 모달 오픈
    };

    // 슬라이드 상세 모달 닫기 핸들러
    const handleSlideDetailModalClose = () => {

        setIsModalOpen(false);
    };

/*//=======================================================================================
// 핸들러 정의부
//---------------------------------------------------------------------------------------*/


    // 전체 데이터 중 그리드에 표시 할 데이터 상태
    //   - Grid 컴포넌트에 props로 전달 할 상태값
    const [currentBiopsyData, setCurrentBiopsyData] = React.useState<InspectionItem[]>([]);
     
    const [currentSlideData, setCurrentSlideData] = React.useState<SlideItem[]>([]);

    
// page번호가 바뀔때 실행 될 핸들러
const handlePageChange = async (currentPage: number) => {
  const offset = (currentPage - 1) * itemsPerPage;
  const newData = await fetchBiopsyPageData(offset, itemsPerPage, biopsySearchParams);
  setCurrentBiopsyData(newData);
};

// 검사"조회"버튼이 눌릴때 실횅 될 핸들러
const handleBiospySearchBox = async () => {
    setBiopsySearchParams({
        ptNo: '', // 병리번호
        patNm: '', // 환자이름
        region: '', // 지역
        acptStat: '', // 접수상태
        pid: ""     // 환자번호'
    });
    const newData = await fetchBiopsyPageData(0, itemsPerPage, biopsySearchParams); 
    console.log(newData);
    setCurrentBiopsyData(newData);
};

// 슬라이드 "조회"버튼이 눌릴때 실횅 될 핸들러
const handleSlideSearchBox = async () => {
    // 선택된 "검사"의 검사번호,환자아이디와 매칭되는 "슬라이드"를 조회 헤야함.
    const selectedBiopsyItem = selectedItem;
    console.log("선택된 아이템");
    console.log(selectedItem);
    setSlideSearchParams({
      ptNo: selectedBiopsyItem?.ptNo, // 병리번호
      patNm: selectedBiopsyItem?.patNm, // 환자이름
      region: '', // 지역
      slidBrcdCont: '', // 바코드 번호
      pid: ""     // 환자번호

    });
    const newData = await fetchSlidePageData(slideSearchParams); 
    console.log(newData);
    setCurrentSlideData(newData);
};

// 검사 목록 페이지 첫 로드시 필터링 조건 : "없음" 으로 조회
useEffect(()=>{
    const fetchData = async () => {
         const data = await fetchBiopsyPageData(0, itemsPerPage, biopsySearchParams);
         setCurrentBiopsyData(data);
    }
    fetchData();
},[]);

// 슬라이드 목록 페이지 첫 로드시 선택된 "검사" + 필터링 조건: "없음" 으로 조회
useEffect(()=>{
console.log(selectedItem);
if(selectedItem != null){
    const selectedPatientName = selectedItem.patNm;
    const selectedInspectNum = selectedItem.ptNo;
    const params:SlideSearchParams ={
        ptNo: selectedInspectNum, // 병리번호
        patNm: selectedPatientName, // 환자이름
        region: '', // 지역
        slidBrcdCont: '', // 바코드 번호
        pid: ""     // 환자번호
    }

    const fetchData = async () => {
        const data = await fetchSlidePageData(params);
        setCurrentSlideData(data);
    }
    
    fetchData();
    
}
},[isSliceModalOpen]);
return (
    <MainFrame>
        <div className="container"  onClick={(e) => {
                if (e.target === e.currentTarget) {
                    handleBiopsyBackClick();
        }
  }}>
            <div className="header-title">
                <span className="icon-dot">●</span> 
                {isSliceModalOpen ? "검사 목록 조회 > 슬라이드 조회" : "검사 목록 조회"}
            </div>

            {isSliceModalOpen ? (
                <SlideSearchConditionBox  
                    searchParams={slideSearchParams}
                    onChange={handleSlideSearchChange}
                    onSearch={handleSlideSearchBox} 
                />
            ) : (
                <SearchConditionBox
                    searchParams={biopsySearchParams}
                    onChange={handleBiopsySearchChange}
                    onSearch={handleBiospySearchBox}
                />
            )}

            {isSliceModalOpen ? (
                <div style={{
                    width:"100%",
                    height:"100%",
                    position:"relative"
                }}>
                    <SlideListSection 
                        data={currentSlideData}
                        onRowClick={handleSlideRowClick}
                    />
                    <button
                        onClick={()=>{handleBiopsyBackClick()}} 
                        style={{ 
                            width: "100px", 
                            height: "30px", 
                            position: "absolute", 
                            top: "6%",
                            right: "12%",
                            background: "#007bff",
                            color: "white",   
                            border: "none",
                            borderRadius: "4px",  
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                    }}>
                        뒤로가기
                    </button>
                </div>
            ) : (
                <ListSection
                    currentData={currentBiopsyData}
                    totalCount={totalCount}
                    itemsPerPage={itemsPerPage}
                    onRowClick={handleBiopsyRowClick}
                    searchParams={biopsySearchParams}
                    onPageChange={handlePageChange}

                    
                />
            )}
        </div>  

        {isModalOpen && selectedItem && (
                <SlideListDetailModal
                    item={selectedItem}
                    onClose={handleSlideDetailModalClose}
                />
        )}
    </MainFrame>
);

    
};


export default Biopsypage;
