/***************************************************************************************  
 * System Name		:	Himed
 * Job Name 		:	
 * File Name 		:  Dashboard.tsx
 * Creator 	    :	
 * Make Date 		:	2025-12-27
 *                                                                                        
 * Description  	: main Frame Component
 *                       - 대시보드 메인 프레임 컴포넌트                  
 *--------------------------------------------------------------------------------------- 
 * Modify Date     	Modifier  	Modify Description                                     
 *--------------------------------------------------------------------------------------- 
 * 2025-12-27        김우성   000000 디지털 병리 대시보드                                                                                      
 *--------------------------------------------------------------------------------------- 
 ****************************************************************************************/

/*/=======================================================================================
// include
//---------------------------------------------------------------------------------------*/
import React from "react";
import "../css/Progress2.css";
import upIcon from "../assets/redTri.png";
import downIcon from "../assets/blueTri.png";
import AnimatedNumber from "./AnimatedNumber";



/*/=======================================================================================
// 유틸 함수
//---------------------------------------------------------------------------------------*/
const calcChangeRate = (todaySum: number, prevWeekSum: number) => {
  if (prevWeekSum === 0) return "0";
  const rate = Number(((todaySum - prevWeekSum) / prevWeekSum) * 100).toFixed(1);
  return Number(rate) > 0 ? `+${rate}` : rate;
};

/*/=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------*/
const Progress2: React.FC<{
  title: string;
  todaySum: number;
  prevWeekSum: number;
}> = ({ title, todaySum, prevWeekSum }) => {
  // 증감 여부 판단
  const isNegative = todaySum - prevWeekSum < 0;
  // 증감률 계산
  const changeRate = calcChangeRate(todaySum, prevWeekSum);

  return (
    <div className="progress2-wrapper">
      <p className="progress2-title">{title}</p>

      <span className="progress2-amount">
        <AnimatedNumber value={todaySum} />
        <span className="progress2-amount-unit">건</span>
      </span>

      <p
        className="progress2-change-rate"
          style={{
          '--progress2-change-rate-color': isNegative ? "#2577F0" : "red"
  } as React.CSSProperties}
      >
        <span className="animate-pop">
          {Number(changeRate) > 0 && "+"}
          <AnimatedNumber value={Number(changeRate)} />%
        </span>
        <img
          src={isNegative ? downIcon : upIcon}
          alt="증감 아이콘"
          className="animate-bounce progress2-icon"
        />
      </p>

      <p className="progress2-prev-week-sum">
        전주 <AnimatedNumber value={prevWeekSum} /> 건
      </p>
    </div>
  );
};

export default Progress2;
