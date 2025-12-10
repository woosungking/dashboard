import React from "react";
import "../css/InspectionCard.css";
import Pagination from './Pagination';
import type { InspectItems } from "../../slideList(v2)/type/types";
export interface InspectionCardProps {
  data: InspectItems[], // 카드에 랜더링 할 데이터
  totalPage:number,
  onPageChange: (page: number) => void;
  updateSelectedInspectListItems: React.Dispatch<React.SetStateAction<InspectItems>>
}

const InspectionCard: React.FC<InspectionCardProps> = ({
  data,
  totalPage,
  onPageChange,
  updateSelectedInspectListItems
}) => {
  //카드 클릭시 선택된 아이템 상태 저장
  const onCardClick = (item: InspectItems) => {
    console.log(item);
    updateSelectedInspectListItems(item);
  };

  const calBirthToAge = (birth: string): number => {
    const birthDate = new Date(birth);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    
    // 생일이 아직 지나지 않았으면 -1
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  };

  return (

    <div className="card-frame">
      <div className="page-title-container">
        <div className="page-title-text">검사목록</div>
      </div>
    
    <div className="card-pagination-frame">
      {data.map((item, index) => (
        <div key={index} className="card-box" onClick={()=>onCardClick(item)}>
          {/* ------- 첫 번째 줄 ------- */}
          <div className="row-line row-line-first-line">
            <p className="row-line-first-line-ins-num-wrapper">
              <span className="color-dark">병리번호 : </span> <span>{item.ptNo}</span>{" "}
              <button className="ims-btn">IMS</button>
            </p>
            <p className="row-line-first-line-accp-num-wrapper">
              <span className="color-dark">접수번호 : </span><span>{item.pid}</span>
            </p>
            
            <span className="scan-status-chip">
              <span className="color-dark row-line-scan-ctn">스캔율 : </span>
              <span className="color-dark row-line-scan-ctn">{item.done}/{item.total}</span>
            </span>
          </div>
      
          {/* ------- 두 번째 줄 ------- */}
          <div className="row-line row-line-second-line">
            <p><span className="color-gray">환자명 : </span><span>{item.patNm}</span></p>
            <p><span className="color-gray">등록번호 : </span><span>{item.pid}</span></p>
            <p><span className="color-gray">나이(만)/성별 : </span><span>{calBirthToAge(item.birth)}/{item.SexCd}</span></p>
          </div>
      
          {/* ------- 세 번째 줄 ------- */}
          <div className="row-line row-line-third-line">
            <p><span className="color-gray">판독의 : </span><span>{item.drNm}</span></p>
            <p className="row-line-third-line-insnm">
              <span className="color-gray">검사명 : </span><span>{item.ptNm}</span>
            </p>
          </div>
        </div>
      ))}

      </div>
              <Pagination totalPages={100} onPageChange={onPageChange}></Pagination>
    </div>

  );  
};  

export default InspectionCard;
