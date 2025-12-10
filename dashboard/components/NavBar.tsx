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
import React, { useState, useEffect, useContext } from 'react';
import { GlobalInstCDContext } from '../context/InstContext';
import '../css/NavBar.css'; 
// 병원 로고 임포트
import logoBC from '../assets/BCLogo.svg';
import logoCA from '../assets/CALogo.png';
import logoSE from '../assets/SELogo.png';
import logoGM from '../assets/GMLogo.png';

/*//=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------*/
const NavBar: React.FC = () => {
  // 현재 시간 상태 관리
  const [currentTime, setCurrentTime] = useState(new Date());
  // 글로벌 기관코드 컨텍스트 사용(전역변수 사용)
  const { globalInstCD } = useContext(GlobalInstCDContext); 
  // 1초마다 시간 갱신
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  // 기관코드에 따른 로고 선택 함수
  const getLogo = () => {
    switch(globalInstCD) {
      case '053': return logoBC;
      case '054': return logoCA;
      case '052': return logoSE;
      case '055': return logoGM;
      default: return logoBC;
    }
  };

  return (
    <div className="nav-bar">
      <div className="nav-inner">
        <div className="brand">
          <img className="logo" src={getLogo()} alt="[translate:병원 로고]" />

          <div className="brand-texts">
            <p className="title">디지털 병리 대시보드</p>
            <p className="small-title">실시간모니터링</p>
          </div>
        </div>
        <span className="time">{currentTime.toLocaleTimeString()}</span>
        <span className="time time-extended">자동 갱신</span>
      </div>
    </div>
  );
};

export default NavBar;
