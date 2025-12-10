import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";
import "../css/mild-cards.css";
import type { SlideItems } from "../type/types";

interface SlideCardProps{
    data:SlideItems[],
    updateSelectedSlideItem:React.Dispatch<React.SetStateAction<SlideItems>>
    
}
const SlideCard: React.FC<SlideCardProps> = ({ 
  data,
  updateSelectedSlideItem

}) => {

  const isDataExist = (data: SlideItems[] | null | undefined) => {
    return data != null && data.length > 0;
  };


const onCardClick = (ImgSlidId: string, selectedItem: SlideItems) => {
  const updatedItem: SlideItems = {
    ...selectedItem,       // 기존 값 복사
    ImgSlidIds: [ImgSlidId] // 클릭한 이미지 하나만 남김
  };
  updateSelectedSlideItem(updatedItem);
}



  if (!isDataExist(data)) {
    return null; // 데이터 없으면 아무것도 렌더링 안함
  }
  return (
    <div className="slide-card-frame">
      <div className="slide-title-container">
        <div className="page-title-text">슬라이드 목록 </div>
      </div>
      
    {data.map((item, index) => (
      <div style={{ 
        backgroundColor: "green",
        width: "45%",      
        height: "10%",    
        margin: "10px auto",
        marginTop:"50px", 
        padding: "0",      
      }}>
        <Swiper
          effect="cards"
          grabCursor
          modules={[EffectCards]}
          className="swiper-cards-container"
        >
          {item.ImgSlidIds.map((imgId, imgIdx) => (
            <SwiperSlide key={imgId}  onClick={() => onCardClick(imgId,item)}>
              <div className={[
                "card",
                item.status == "스캔대기" && "card-red",
                item.status == "스캔진행" && "card-blue",
                item.status == "스캔완료" && "card-green"
              ].filter(Boolean).join(' ')}>
                <div className="card-header">
                  <span className="barcode-name">
                    바코드 번호 : <span className="barcode-value">{item.slidBrcdCont}</span>
                                <button className="morphometry-btn">형태계측</button>
                  </span>
                  <span className={[
                    "status-chip",
                    item.status == "스캔대기" && "status-wait",
                    item.status == "스캔진행" && "status-progress",
                    item.status == "스캔완료" && "status-complete"
                  ].filter(Boolean).join(' ')}
                  >{item.status}</span>

                </div>

                <div className="detail-row">
                  <div className="detail-column">
                    <span className="detail-label-block-name detail-label-size">블록명 :</span>
                    <span className="detail-value block-name">{item.blockNm}</span>
                  </div>
                  <div className="detail-column">
                    <span className="detail-dye-name detail-label-size">염색명 :</span>
                    <span className="detail-value stain-name">{item.dyeNm}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-column">
                    <span className="detail-label-specimen-name detail-label-size">검체명 :</span>
                    <span className="detail-value specimen-name">{item.spcnNm}</span>
                  </div>
                  <div className="detail-column">
                    <span className="detail-label-specimen-code detail-label-size">검체코드 :</span>
                    <span className="detail-value specimen-code">{item.spcnCd}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-column">
                    <span className="detail-label-analysis-type detail-label-size">분석타입 :</span>
                    <span className="detail-value analysis-type">{item.analysisType}</span>
                  </div>
                  <div className="detail-column">
                    <span className="detail-label-morphometry-code detail-label-size">형태계측 코드 :</span>
                    <span className="detail-value morphometry-code">{item.morpKndCd}</span>
    
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-column">
                    <span className="detail-label-ins-type detail-label-size">삽입시간 :</span>
                    <span className="detail-value insert-time">{item.firstWriteDT}</span>
                  </div>
                  <div className="detail-column">
                    <span className="detail-label-del-type detail-label-size">삭제 시간 :</span>
                    <span className="detail-value delete-time">{item.lastUpdateDT}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
              ))}
        </Swiper>
      </div>
      ))}
    </div>
  );
};

export default SlideCard;


          // 
          // 