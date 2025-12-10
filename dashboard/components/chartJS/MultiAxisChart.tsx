/***************************************************************************************  
 * System Name		:	Himed
 * Job Name 		:	
 * File Name 		:  Dashboard.tsx
 * Creator 	    :	
 * Make Date 		:	2025-12-27
 *                                                                                        
 * Description  	: Line Chart Component
 *                       - Multi Axis Line 차트 컴포넌트(Chart.JS)                  
 *--------------------------------------------------------------------------------------- 
 * Modify Date     	Modifier  	Modify Description                                     
 *--------------------------------------------------------------------------------------- 
 * 2025-12-27        김우성   000000 디지털 병리 대시보드                                                                                      
 *--------------------------------------------------------------------------------------- 
 ****************************************************************************************/

/*//=======================================================================================
// include
//---------------------------------------------------------------------------------------*/

//Chart.JS 관련 import(기능이 필요하다면 공식문서 보고 수동 등록 할 것)
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Chart.js 구성요소 등록
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import '../../css/AxisChart.css';

//=======================================================================================
// Default Style
//---------------------------------------------------------------------------------------

// 라벨s: X축에 데이터를 그려줌
// Todo: 실제 데이터로 교체 필요
const labels = ['11/19', '11/20', '11/21', '11/22', '11/23', '11/24', '11/25'];

//=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------
const MultiAxisChart = ({
  chartScale,
  labels,
  data
}: {
  chartScale?: React.CSSProperties;
  labels: string[],
  data: number[]

}) => {


//=======================================================================================
// 창 크기 감지 및 반응형 폰트 사이즈 설정
//---------------------------------------------------------------------------------------
  // 창 너비 상태 관리 
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
    // 창 크기 변경 감지
    useEffect(() => {
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);
  
    // 화면 크기에 따라 폰트사이즈 계산
    const getFontSize = () => {
      if (windowWidth >= 5120) return 60; 
      if (windowWidth >= 3840) return 40; 
      if (windowWidth >= 1920) return 20; 
      return 15;
    };
  
    const fontSize = getFontSize();
  
  // Chart.js Options
  const options = {
    responsive: true,
    interaction: { mode: 'index' as const, intersect: false },
    stacked: false,
    plugins: {
      legend: { display: false }, // 차트 상단 범례 설정
      title: { display: false, text: 'Chart.js Line Chart - Multi Axis' }, // 차트 상단 제목 설정
    },
    layout: { padding: { top: 20, bottom: 20, left: 15, right: 15 } }, // 차트 내부 여백 설정
    scales: { // 축 설정
      y: { // Y축 설정
        type: 'linear' as const,
        display: true,
        position: 'left' as const, // Y축 위치 설정
        ticks: { font: { size: fontSize }, color: '#94A3A9' }, // Y축 글씨 설정
        min: 0,
        grid: { color: '#777676ff', borderColor: '#000', lineWidth: 1 }, // Y축 그리드 설정
        border: { dash: [2, 4] },
      },
      x: { // X축 설정
        ticks: { font: { size: fontSize, family: 'Arial', weight: 'normal' }, color: '#94A3A9' },
        grid: { color: '#FFFFFF', borderColor: '#000', lineWidth: 0, borderDash: [5, 5] },
      },
    },
  };

  const dataSet = {
    labels,
    datasets: [
      {
        label: '최근 7일 블록 저장 수량',
        data: data,
        borderColor: '#2577F0',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        yAxisID: 'y',
        tension: 0.4,
      },
    ],
  };

  return (
    <div
      className="multi-axis-chart-wrapper"
      style={{
      '--chart-margin-left': chartScale?.marginLeft,
      '--chart-margin-right': chartScale?.marginRight,
      '--chart-margin-top': chartScale?.marginTop,
      '--chart-margin-bottom': chartScale?.marginBottom
      } as React.CSSProperties}
    >
      <p className='multi-axis-chart-title'>최근 7일 블록 저장 수량</p>
      <Line options={options} data={dataSet} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

export default MultiAxisChart;
