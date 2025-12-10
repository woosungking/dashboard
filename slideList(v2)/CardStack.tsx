import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";
import "./css/mild-cards.css";

const CardStack = () => {
  return (
    <div style={{ width: "580px", height: "300px", margin: "60px auto" }}>
      <Swiper
        effect="cards"
        grabCursor
        modules={[EffectCards]}
        className="mild-cards"
      >
        {/* ==================== 카드 1 ==================== */}
        <SwiperSlide>
          <div className="mild-card">
            <div className="mild-card-header">
              <span className="patient-name">홍길동</span>
              <span className="status-chip status-complete">스캔 완료</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">병리번호</span>
              <span className="detail-value">SE-2024-301</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">생년월일</span>
              <span className="detail-value">1987-05-03</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">등록번호</span>
              <span className="detail-value">BC-0001-2024</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">겸체명</span>
              <span className="detail-value">Brown</span>
            </div>
          </div>
        </SwiperSlide>

        {/* ==================== 카드 2 ==================== */}
        <SwiperSlide>
          <div className="mild-card">
            <div className="mild-card-header">
              <span className="patient-name">김철수</span>
              <span className="status-chip status-wait">스캔 대기</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">병리번호</span>
              <span className="detail-value">SE-2024-302</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">생년월일</span>
              <span className="detail-value">1990-12-11</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">등록번호</span>
              <span className="detail-value">BC-0002-2024</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">겸체명</span>
              <span className="detail-value">Blue</span>
            </div>
          </div>
        </SwiperSlide>

        {/* ==================== 카드 3 ==================== */}
        <SwiperSlide>
          <div className="mild-card">
            <div className="mild-card-header">
              <span className="patient-name">이영희</span>
              <span className="status-chip status-complete">스캔 완료</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">병리번호</span>
              <span className="detail-value">SE-2024-303</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">생년월일</span>
              <span className="detail-value">1979-09-21</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">등록번호</span>
              <span className="detail-value">BC-0003-2024</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">겸체명</span>
              <span className="detail-value">Green</span>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default CardStack;
