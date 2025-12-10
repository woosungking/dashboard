/***************************************************************************************  
 * System Name		:	Himed
 * Job Name 		:	
 * File Name 		:  Dashboard.tsx
 * Creator 	    :	
 * Make Date 		:	2025-12-27
 *                                                                                        
 * Description  	: DashBoard Main Page
 *                  - 진행률 카드 컴포넌트 4개
 *                  - 진행률 바 컴포넌트 2개
 *                  - Bar 차트 컴포넌트 3개
 *                  - Multi Axis Line 차트 컴포넌트 1개	                                                                   
 *--------------------------------------------------------------------------------------- 
 * Modify Date     	Modifier  	Modify Description                                     
 *--------------------------------------------------------------------------------------- 
 * 2025-12-27        김우성   000000 디지털 병리 대시보드                                                                                      
 *--------------------------------------------------------------------------------------- 
 ****************************************************************************************/


 //=======================================================================================
// Include 
//---------------------------------------------------------------------------------------

import '../assets/test.css';
import MultiAxisChart from '../components/chartJS/MultiAxisChart'; //Line 차트 컴포넌트
import BarChart from '../components/chartJS/BarChart'; //Bar 차트 컴포넌트
import MainFrame from '../components/MainFrame'; //메인 프레임 컴포넌트
import Progress2 from '../components/Progress2'; //진행률(카드) 컴포넌트
import Progress from '../components/Progress'; //진행률(Progress Bar) 컴포넌트
import SideBar from '../components/SideBar'; //사이드바 컴포넌트
import NavBar from '../components/NavBar'; //네비게이션 바 컴포넌트
import { useSignalR } from '../hook/useDashboardData'; //SignalR 훅
import { useEffect, useState, useContext } from 'react'; // 리액트 훅

import { GlobalInstCDContext } from '../context/InstContext'; //글로벌 컨텍스트(기관코드)
import React from 'react';
import '../css/Dashboard.css' //  대시보드 CSS

import type { CytoImmunMoleProgress, MorphometryProgress, ProcessStatusSummary, ReadingProgress, ReadingProgress2, ScannedSlideProgress, TodayExamAndGross, TodayExamAndGrossSummary, WeeklyBlockSummary, WeeklyTrend }  from '../type/types';

//=======================================================================================
// Default Style
//---------------------------------------------------------------------------------------

// 우측 ChartJS 요소 너비 스타일
const leftChartScaleStyle: React.CSSProperties = {
  marginLeft: '1%',
  marginBottom: '0.8%',
};

const rightChartScaleStyle: React.CSSProperties = {
  marginRight: '1.5%',
};

const leftChartScaleStyle2: React.CSSProperties = {
  marginLeft: '1%',
  marginBottom: '3%',
};

const rightChartScaleStyle2: React.CSSProperties = {
  marginRight: '1.5%',
};

//=======================================================================================
// 유틸 함수
//--------------------------------------------------------------------------------------- 

// 랜덤 숫자 생성 함수
const getRandomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

//=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------
function ChartTest() {
  const { globalInstCD } = useContext(GlobalInstCDContext); // 글로벌 기관코드 컨텍스트 사용
  const dashboardData = useSignalR(globalInstCD); // SignalR 훅 사용

  // 디버그: 받은 데이터 콘솔에 출력
  // ToDo: 실제 데이터 활용 로직 추가
  useEffect(() => {
    console.log('받은 데이터:', dashboardData);
  }, [dashboardData]);


  const [amount, setAmount] = useState(999); // 오늘 수량
  const [prevWeekSum, setPrevWeekSum] = useState(999); // 전주 수량
  const [prevWeekSum2, setPrevWeekSum2] = useState(999);
  const [prevWeekSum3, setPrevWeekSum3] = useState(999);
  const [prevWeekSum4, setPrevWeekSum4] = useState(999);

// 10초마다 랜덤 값으로 갱신
   useEffect(() => {
    const interval = setInterval(() => {
      setAmount(getRandomInt(200, 99));
      setPrevWeekSum(getRandomInt(1, 100)+100);
      setPrevWeekSum2(getRandomInt(13, 100)+20);
      setPrevWeekSum3(getRandomInt(1, 89)+30);
      setPrevWeekSum4(getRandomInt(10, 99)+10);
    }, 10000);

    return () => clearInterval(interval);
  }, []); 

const [data, setData] = useState([1, 2, 3, 650]);

// 10초마다 랜덤 값으로 갱신
useEffect(() => {
  const timer = setInterval(() => {
    setData(data.map(() => Math.floor(Math.random() * 700))); // 0~699 랜덤
  }, 10000); // 3초마다 갱신
  return () => clearInterval(timer);
}, []);
// 차트 레이블 및 타이틀
  const titleText = '현재진행현황'; // 현재 진행 현황 title
  const labels = ['전일 블록', '포메', '박절', '스캔완료']; // 현재 진행 상황 label

  const titleText2 = '접수 & 육안검사';
  const labels2 = ['금일 접수', '육안검사']; // 접수 & 육안검사 label

  const titleText4 = '면역 & 세포 & 분자'; // 면역 & 세포 & 분자 title
  const labels3 = ['면역', '세포', '분자']; // 면역 & 세포 & 분자 label
  
  
  const titleText3 = '최근 7일 블록 저장 수량';
  
// 카드 타이틀
  const title = '접수 건수';
  const title2 = '육안 검사';
  const title3 = '스캔 완료';
  const title4 = '형태 계측';
  const title5 = '판독 대기';
  const title6 = '판독 완료';

//=======================================================================================
// 상태 관리
//---------------------------------------------------------------------------------------
  const [weeklyTrend, setWeeklyTrend] = React.useState<WeeklyTrend>({
        todayExamCount: 0,
        weekAgoExamCount: 0
  });

  const [todayExamAndGrossSummary, setTodayExamAndGrossSummary] = React.useState<TodayExamAndGrossSummary>({
        todayGrossImageCount:0,
        weekAgoGrossImageCount:0
  });

  const [scannedSlideProgress, setScannedSlideProgress] = React.useState<ScannedSlideProgress>({
        scannedSlideCount: 0,           // 오늘 기준 스캔 완료 슬라이드 수
        weekAgoScannedSlideCount: 0    // 지난주 같은 요일의 스캔 완료 슬라이드 수

  });

  const [morphometryProgress, setMorphometryProgress] = React.useState<MorphometryProgress>({
        aiResultCount: 0,
        weekAgoAiResultCout: 0
      });

  const [readingProgress, setReadingProgress] = React.useState<ReadingProgress>({
        readingWaitingCount: 0,      // 판독 대기 중인 슬라이드 수
        readingTotalCount: 0        // 판독 총 개수 (대기 + 완료)
  });


  const [readingProgress2, setReadingProgress2] = React.useState<ReadingProgress2>({
       readingCompletedCount: 0,
       readingTotalCount: 0,
  });


  // 현재 진행 현황 (ProcessStatusSummary)
  const [processStatusSummary, setProcessStatusSummary] = React.useState<ProcessStatusSummary>({
      previousDayBlockCount: 0,
      embeddingCount: 0,
      sectioningCount: 0,
      scannedSlideCount: 0,
    });


  // 접수·육안 요약 (TodayExamAndGross)
  const [todayExamAndGross, setTodayExamAndGross] = React.useState<TodayExamAndGross>({
      todayExamCount: 0,
      todayGrossImageCount: 0,
    });


  // 최근 7일 블록 저장 현황 (WeeklyBlockSummary)
  const [weeklyBlockSummary, setWeeklyBlockSummary] = React.useState<WeeklyBlockSummary>({
      weeklyBlockCounts: [],
    });


  // 세포·면역·분자 검사 현황 (CytoImmunMoleProgress)
  const [cytoImmunMoleProgress, setCytoImmunMoleProgress] = React.useState<CytoImmunMoleProgress>({
      cytologyCount: 0,
      immunohistochemistryCount: 0,
      molecularTestCount: 0,
    });

//=======================================================================================
// API 호출 및 HOOK
//---------------------------------------------------------------------------------------


// SiginalR 호출 HOOK
const dashboardMessage = useSignalR(globalInstCD);

useEffect(()=>{
  if(!dashboardData) return;

  if(dashboardData.weeklyTrend){
    console.log(weeklyTrend.todayExamCount);
    console.log(weeklyTrend.weekAgoExamCount);
    setWeeklyTrend(dashboardData.weeklyTrend);
  }
  if(dashboardData.todayExamAndGross){
    setTodayExamAndGrossSummary(dashboardData.todayExamAndGrossSummary);
  }
  if(dashboardData.scannedSlideProgress){
    setScannedSlideProgress(dashboardData.scannedSlideProgress);
  }
  if(dashboardData.morphometryProgress){
    setMorphometryProgress(dashboardData.morphometryProgress);
  }
  if(dashboardData.readingProgress){
    setReadingProgress(dashboardData.readingProgress);
  }
  if(dashboardData.readingProgress2){
    setReadingProgress2(dashboardData.readingProgress2);
  }
  if(dashboardData.processStatusSummary){
    setProcessStatusSummary(dashboardData.processStatusSummary);
  }
  if(dashboardData.todayExamAndGross){
    setTodayExamAndGross(dashboardData.todayExamAndGross);
  }
  if(dashboardData.weeklyBlockSummary){
    setWeeklyBlockSummary(dashboardData.weeklyBlockSummary);
  }
  if(dashboardData.cytoImmunMoleProgress){
    setCytoImmunMoleProgress(dashboardData.cytoImmunMoleProgress);
  }
  
},[dashboardMessage]);

useEffect(()=>{
  console.log("값 변경.. 대시 보드 업데이트");

},[weeklyTrend, todayExamAndGrossSummary,scannedSlideProgress,morphometryProgress,readingProgress,readingProgress2,processStatusSummary,todayExamAndGross,weeklyBlockSummary,cytoImmunMoleProgress]);


const convertProgressStatusSumToArr = (
  processStatusSummary: ProcessStatusSummary
): number[] => {
  return [
    processStatusSummary.previousDayBlockCount,
    processStatusSummary.embeddingCount,
    processStatusSummary.sectioningCount,
    processStatusSummary.scannedSlideCount
  ];
};

const convertTodayExamAndGrossToArr = (todayExamAndGross:TodayExamAndGross):number[] => {
  return[
    todayExamAndGross.todayExamCount,
    todayExamAndGross.todayGrossImageCount
  ]
};

const convertWeeklyBlockSumToMap = (weeklyBlockSummary:WeeklyBlockSummary) =>{
  const rcepDateArr = Array.from(weeklyBlockSummary.weeklyBlockCounts.map(item => {
    //EX ) 2025-12-05T00:00:00
    return item.rcepDate.slice(5,10)
  }));
  const blockCtnArr = Array.from(weeklyBlockSummary.weeklyBlockCounts.map(item => {
    return item.blockCount;
  }))
  
  const resultMap = new Map<string, number[] | string[]>();
  resultMap.set("blockCount",blockCtnArr);
  resultMap.set("rcepDate",rcepDateArr);
  return resultMap;
}

const convertCytoImmunMoleProgressToArr = (cytoImmunMoleProgress:CytoImmunMoleProgress) => {
  return[
    cytoImmunMoleProgress.immunohistochemistryCount,
    cytoImmunMoleProgress.cytologyCount,
    cytoImmunMoleProgress.molecularTestCount
  ]
}

//  렌더링
  return (
    <MainFrame>
      <NavBar />
      <div className="progress-section">
        <Progress2 title={title} todaySum={weeklyTrend.todayExamCount} prevWeekSum={weeklyTrend.weekAgoExamCount} />
        <Progress2 title={title2} todaySum={todayExamAndGrossSummary.todayGrossImageCount} prevWeekSum={todayExamAndGrossSummary.weekAgoGrossImageCount} />
        <Progress2 title={title3} todaySum={scannedSlideProgress.scannedSlideCount} prevWeekSum={scannedSlideProgress.weekAgoScannedSlideCount} />
        <Progress2 title={title4} todaySum={morphometryProgress.aiResultCount} prevWeekSum={morphometryProgress.weekAgoAiResultCout} />

        <Progress title={title5} todaySum={readingProgress.readingTotalCount} compSum={readingProgress.readingWaitingCount} />
        <Progress title={title6} todaySum={readingProgress2.readingTotalCount} compSum={readingProgress2.readingCompletedCount} />
      </div>

      <div className="chart-section">
        <BarChart
          data={convertProgressStatusSumToArr(processStatusSummary)}
          labels={labels}
          titleText={titleText}
          chartScale={leftChartScaleStyle}
        />
        <BarChart
          data={convertTodayExamAndGrossToArr(todayExamAndGross)}
          labels={labels2}
          titleText={titleText2}
          chartScale={rightChartScaleStyle}
        />
        <MultiAxisChart chartScale={leftChartScaleStyle2}
         labels={convertWeeklyBlockSumToMap(weeklyBlockSummary).get("rcepDate") as string[] ?? []}
         data = {convertWeeklyBlockSumToMap(weeklyBlockSummary).get("blockCount") as number[] ?? []}
        />
        <BarChart
          data={convertCytoImmunMoleProgressToArr(cytoImmunMoleProgress)}
          labels={labels3}
          titleText={titleText4}
          chartScale={rightChartScaleStyle2}
        />
      </div>

     <SideBar></SideBar>
    </MainFrame>
  );
}

export default ChartTest;
