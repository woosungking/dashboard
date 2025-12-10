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
import React from "react";
//=======================================================================================
// Default Style
//---------------------------------------------------------------------------------------
const defaultListHeadStyle: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "bold",
  border: "2px solid #7A899B",
  background: "#041F3F",
  width: "100%",
  height: "10%",
};

const defaultListBodyStyle: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: "bold",
  width: "100%",
  height: "10%",
};

const defaultTitleStyle: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "bold",
  marginBottom: "10px",
  textAlign: "left"
};

const stateStyles: Record<string, React.CSSProperties> = {
  완료: {
    backgroundColor: "#3c943cff",
    color: "#12ea12ff",
    fontWeight: "bold",
  },
  대기: {
    backgroundColor: "#c6513eff",
    color: "#ffc48cff",
    fontWeight: "bold",
  },
  스캔: {
    backgroundColor: "#1858e3ff",
    color: "#4672edff",
    fontWeight: "bold",
  },
};


//=======================================================================================
// Type | interface
//---------------------------------------------------------------------------------------

type ProgressItem = {
  병리번호: string;
  등록번호: string;
  환자명: string;
  검사명: string;
  상태: string;
  소요시간: string;
  장비: string;
  등록일시: string;
};

interface Props {
  data: ProgressItem[];
}
//=======================================================================================
// 메인 컴포넌트
//---------------------------------------------------------------------------------------
const ProgressList: React.FC<Props> = ({ data }) => {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column" }}>
      <p style={defaultTitleStyle}>최근 검사 상세</p>

      <table>
        <thead style={defaultListHeadStyle}>
          <tr>
            <th style={{ padding:"10px" }}>병리번호</th>
            <th>등록번호</th>
            <th>환자명</th>
            <th>검사명</th>
            <th>상태</th>
            <th>소요시간</th>
            <th>장비</th>
            <th>등록일시</th>
          </tr>
        </thead>

        <tbody style={defaultListBodyStyle}>
          {data.map((item, idx) => (
            <tr key={idx}>
              <td>{item.병리번호}</td>
              <td>{item.등록번호}</td>
              <td>{item.환자명}</td>
              <td>{item.검사명}</td>
              <td style={stateStyles[item.상태] || {}}>{item.상태}</td>
              <td>{item.소요시간}</td>
              <td>{item.장비}</td>
              <td>{item.등록일시}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProgressList;
