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
import ProgressBar from "./ProgressBar";
import "../css/Progress.css";


/*/=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------*/
const Progress: React.FC<{
  title: string;
  todaySum: number;
  compSum: number;
}> = ({ title, todaySum, compSum }) => {

  // 퍼센트 계산
  const percent = todaySum === 0 ? 0 : (compSum / todaySum) * 100;
  // 진행률에 따른 색상 결정
  let progressColor = "#1CCA5B";
  // 색상 조건 설정
  if (percent <= 25) progressColor = "#FF2E2E";
  else if (percent > 25 && percent <= 50) progressColor = "#FF8A00";
  else if (percent > 50 && percent < 100) progressColor = "#1CCA5B";
  else if (percent === 100) progressColor = "#2E8BFF";

  return (
    <div className="progress-wrapper">
      <div className="progress-title">
        <span className="title-text">{title}</span>

        <span className="progress-amount">
          <span className="amount-completed">{compSum}</span>
          <span className="separator">/</span>
          <span className="amount-total">
            {todaySum}
            <span className="progress-amount-unit">건</span>
          </span>
        </span>
      </div>

      <p className="progress-prev-week-sum">(금일 ~ 2주전)</p>

      <ProgressBar
        visible={true}
        total={todaySum}
        amount={compSum}
        barColor={progressColor}
      />
    </div>
  );
};

export default Progress;