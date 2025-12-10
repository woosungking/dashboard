import React from 'react';
import './css/modal.css';
import type {SlideDetailItem } from './type/types';

interface ModalProps {
    item: SlideDetailItem | null;
    onClose: () => void;
}


const SlideListDetailModal: React.FC<ModalProps> = ({ item, onClose }) => {
    
    if (!item) {
        return null;
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div 
                className="modal-content" 
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    {/* item.no를 사용하도록 수정 */}
                    <h3 className="modal-title">슬라이드 상세 정보 ({item.no}번)</h3>
                    <button className="modal-close-btn" onClick={onClose}>&times;</button>
                </div>
                
                <div className="modal-body">
                    <table className="detail-table">
                        <tbody>
                            {/* 첫 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">순번</td>
                                <td className="value-col">{item.no}</td>
                                <td className="label-col">지역</td>
                                <td className="value-col">{item.region}</td>
                            </tr>
                            {/* 두 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">병리번호</td>
                                <td className="value-col">{item.ptNo}</td>
                                <td className="label-col">환자명</td>
                                <td className="value-col">{item.patNm}</td>
                            </tr>
                            {/* 세 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">접수상태</td>
                                <td className="value-col">{item.scanStat}</td>
                                <td className="label-col">등록번호</td>
                                <td className="value-col">{item.pid}</td>
                            </tr>
                            {/* 네 번째 행: 2개 항목 (바코드 번호는 길 수 있으므로 2열 전체 사용) */}
                            <tr>
                                <td className="label-col">바코드 번호</td>
                                <td className="value-col" colSpan={3}>{item.slidBrcdCont}</td>
                            </tr>
                            {/* 다섯 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">염색명</td>
                                <td className="value-col">{item.dyeNm}</td>
                                <td className="label-col">형태 계측 여부</td>
                                {/* morpTrgetYn을 사용하고, morphometry 대신 '형태 계측 여부'로 라벨 변경 */}
                                <td className="value-col">{item.morpTrgetYn}</td>
                            </tr>
                            {/* 여섯 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">형태 계측 코드</td>
                                <td className="value-col">{item.morpKndCd}</td>
                                <td className="label-col">이미지 슬라이드 ID</td>
                                <td className="value-col">{item.imgSlidId}</td>
                            </tr>
                            {/* 시간 정보: 한 행에 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">생성시간</td>
                                <td className="value-col">{item.insDt}</td>
                                <td className="label-col">삭제시간</td>
                                <td className="value-col">{item.delDt}</td>
                            </tr>
                            {/* 형태 계측 시간 정보: 한 행에 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">요청 시간</td>
                                <td className="value-col">{item.morpReqDt}</td>
                                <td className="label-col">완료 시간</td>
                                <td className="value-col">{item.morpResDt}</td>
                            </tr>
                             {/* 경로/URL 정보: 경로가 길 수 있으므로 각 항목당 한 줄 (2열 전체 사용) */}
                            <tr>
                                <td className="label-col">형태 계측 URL</td>
                                <td className="value-col" colSpan={3}>{item.morpURL}</td>
                            </tr>
                            <tr>
                                <td className="label-col">PDF 경로</td>
                                <td className="value-col" colSpan={3}>{item.morpDir}</td>
                            </tr>
                            <tr>
                                <td className="label-col">이미지 파일 경로</td>
                                <td className="value-col" colSpan={3}>{item.imgDir}</td>
                            </tr>
                            <tr>
                                <td className="label-col">JSON Data</td>
                                <td className="value-col" colSpan={3}>{item.jsonData}</td>
                            </tr>
                        </tbody>
                    </table>
    
                    {/* JSON Data 예시 섹션은 그대로 유지 */}
                    <div className="edit-section">
                        <h4>Json Data 예시</h4>
                        <p>{'{"id": 101, "name": "Kim Jason", "status": "Active"}'}</p>
                    </div>
                </div>
                <div className="modal-footer">
                    <button className="close-btn" onClick={onClose}>닫기</button>
                </div>
            </div>
        </div>
    );
};

export default SlideListDetailModal;