/***************************************************************************************  
 * System Name		:	Himed
 * Job Name 		:	
 * File Name 		:  Dashboard.tsx
 * Creator 	    :	
 * Make Date 		:	2025-12-27
 *                                                                                        
 * Description  	: Progress List Component
 *                      - 진행상황 리스트 컴포넌트
 *                                        
 *--------------------------------------------------------------------------------------- 
 * Modify Date     	Modifier  	Modify Description                                     
 *--------------------------------------------------------------------------------------- 
 * 2025-12-27        김우성   000000 디지털 병리 대시보드                                                                                      
 *--------------------------------------------------------------------------------------- 
 ****************************************************************************************/

/*/=======================================================================================
// include
//---------------------------------------------------------------------------------------*/
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Sidebar.css";

///=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------*/
const Sidebar: React.FC = () => {
  //  사이드바 열림 상태
  const [open, setOpen] = useState(false);
  //  네비게이트 훅
  const navigate = useNavigate();
  // 클릭 핸들러
  const handleClick = (instCD: string) => {
    navigate("/");
  };

  return (
    <>
      {/* 사이드바 열기 트리거 */}
      <div
        className="sidebar-trigger"
        onMouseEnter={() => setOpen(true)}
      ></div>

      {/* 사이드바 본체 */}
      <div
        className={`sidebar ${open ? "open" : "closed"}`}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="menu-item" key="dashboard">
          대시보드
        </div>
        <div
          className="menu-item"
          key="main"
          onClick={() => handleClick("s")}
        >
          메인화면
        </div>
      </div>
    </>
  );
};

export default Sidebar;
