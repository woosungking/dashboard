/***************************************************************************************  
 * System Name		:	Himed
 * Job Name 		:	
 * File Name 		:  Dashboard.tsx
 * Creator 	    :	
 * Make Date 		:	2025-12-27
 *                                                                                        
 * Description  	: BarChart Component
 *                       -  Bar 차트 컴포넌트(Chart.JS)                  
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
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

import '../../css/BarChart.css'; //   Bar 차트 CSS
import React, { useState, useEffect } from "react"; //  리액트 훅

//=======================================================================================
// 유틸 함수
//---------------------------------------------------------------------------------------



//=======================================================================================
// Default Style
//---------------------------------------------------------------------------------------


//=======================================================================================
// Type | Interface
//---------------------------------------------------------------------------------------
// Chart Scale Style 타입 정의
type ChartScaleStyle = Partial<Pick<React.CSSProperties,
  | 'marginLeft'
  | 'marginRight'
  | 'marginTop'
  | 'marginBottom'
  | 'margin'
  | 'width'
  | 'height'
  | 'minWidth'
  | 'minHeight'
>>;

// BarChart Props 타입 정의
interface BarChartProps {
  chartScale?: ChartScaleStyle;
  titleText: string;
  data: number[];
  labels: string[];
}

//=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------
const BarChart: React.FC<BarChartProps> = ({
  chartScale,
  titleText,
  data,
  labels,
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


//=======================================================================================
// Chart.JS Options
//---------------------------------------------------------------------------------------
const options = {
  //캔들 관련 애니메이션 설정
  animation: {
  duration: 1000, // 1초 동안 애니메이션(바가 올라오거나 내려갈떄 스르륵)
  easing: 'easeOutQuart', // 애니메이션 속도 곡선
  onComplete: function (this: import('chart.js').Chart) {
    const chart = this;
    const ctx = chart.ctx as CanvasRenderingContext2D; // ★ 타입 캐스팅

    ctx.font = 'bold 14px'; // 바 상단 텍스트 스타일 설정
    ctx.fillStyle = 'white'; // 바 상단 텍스트 색상 설정
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    chart.data.datasets.forEach((dataset, i) => {
    const meta = chart.getDatasetMeta(i);
    meta.data.forEach((bar, index) => {
    if (!bar) return; // bar가 null이면 건너뛰기

    const data = dataset.data[index];
    if (data == null) return; // data가 null이면 건너뛰기

    ctx.fillText(data.toString(), (bar as any).x, (bar as any).y - 5);
      });
    });
    },
  },
  responsive: true,
  stacked: false,
  interaction: {
    mode: 'index' as const,
    intersect: false,
  },
  plugins: {
    datalabels: {
            font: {
                size: fontSize, 
                weight: 'bold' 
            }
          },
    legend: { // 차트 상단 범례 설정
      display: false, // 숨김
    },
    title: { // 차트 싱딘 제목 설정
      display: false, // 숨김
      text: 'Chart.js Line Chart - Multi Axis',
    },
    
  },
  elements: {
    // 캔들 너비 설정
    bar: {
      inflateAmount: -2,
      barPercentage: 0.5
    }
  },
  layout: {
    padding: {
      top: 20,    // 위쪽 여백
      bottom: 20, // 아래쪽 여백
      left: 15,   // 왼쪽 여백
      right: 15   // 오른쪽 여백
    }
  },
  // 축 관련 설정
  scales: {
    // Y축 설정
    y: {
      beginAtZero: true,
      ticks: { 
        font: {// Y축 글씨 설정
          size: fontSize,
          family: 'pretendard',
          weight: 'normal',
        },
        color: '#94A3A9', // 글씨 색상
      },
      min: 0,
      //max: 4,
      grid: { // Y축 그리드 설정
        color: '#B4B8BD',
        borderColor: '#000',
        lineWidth: 1, 
      },
      border: {//그리드 점선 굵기
        dash: [2, 4],
      },
    },
    x: {
      beginAtZero: true,
      ticks: {
        font: {
          size: fontSize,
          family: 'pretendard',
          weight: 'normal',
        },
        color: '#94A3A9', // 글씨 색상
      },
      grid: {
        color: '#B4B8BD',
        borderColor: '#000',
        lineWidth: 0,
        categoryPercentage: 0.3,
      }
    }
  }
};

  //상위에서 컴포넌트로 부터 받은 데이터로 차트 구성
  const chartData = {
    labels: labels,
    datasets: [
      {
        label: titleText,
        data: data,
        backgroundColor: '#2577F0',
      }
    ],
  };

  return (
<div
  className="bar-chart-wrapper"
  style={{
    '--chart-margin-left': chartScale?.marginLeft,
    '--chart-margin-right': chartScale?.marginRight,
    '--chart-margin-top': chartScale?.marginTop,
    '--chart-margin-bottom': chartScale?.marginBottom
  } as React.CSSProperties}
>
  <p className="bar-chart-title">{titleText}</p>
  <Bar options={options} data={chartData} />
</div>

  );
};

export default BarChart;
