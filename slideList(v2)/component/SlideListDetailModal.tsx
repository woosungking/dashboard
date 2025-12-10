import React from 'react';
import '../css/modal.css';
import type { SlidModalItems} from '../type/types';

interface ModalProps {
    data: SlidModalItems | null;
    updateSlideModalItems:React.Dispatch<React.SetStateAction<SlidModalItems | null>>
}


const SlideListDetailModal: React.FC<ModalProps> = ({ 
    data
    ,updateSlideModalItems 
}) => {

    const onCloseModal = () =>{
        updateSlideModalItems(null);
    }
    
    if (!data) {
        return null;
    }

    return (
        <div className="modal-overlay" onClick={onCloseModal}>
            <div 
                className="modal-content" 
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    {/* item.no를 사용하도록 수정 */}
                    <h3 className="modal-title">슬라이드 상세 정보</h3>

                </div>
                
                <div className="modal-body">
                    <table className="detail-table">
                        <tbody>
                            {/* 첫 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">순번</td>
                                <td className="value-col">{data.patNm}</td>
                                <td className="label-col">지역</td>
                                <td className="value-col">{data.patNm}</td>
                            </tr>
                            {/* 두 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">병리번호</td>
                                <td className="value-col">{data.ptNo}</td>
                                <td className="label-col">환자명</td>
                                <td className="value-col">{data.patNm}</td>
                            </tr>
                            {/* 세 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">접수상태</td>
                                <td className="value-col">{data.scanStat}</td>
                                <td className="label-col">등록번호</td>
                                <td className="value-col">{data.pid}</td>
                            </tr>
                            {/* 네 번째 행: 2개 항목 (바코드 번호는 길 수 있으므로 2열 전체 사용) */}
                            <tr>
                                <td className="label-col">바코드 번호</td>
                                <td className="value-col" colSpan={3}>{data.slidBrcdCont}</td>
                            </tr>
                            {/* 다섯 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">염색명</td>
                                <td className="value-col">{data.dyeNm}</td>
                                <td className="label-col">형태 계측 여부</td>
                                {/* morpTrgetYn을 사용하고, morphometry 대신 '형태 계측 여부'로 라벨 변경 */}
                                <td className="value-col">{data.morpTrgetYn}</td>
                            </tr>
                            {/* 여섯 번째 행: 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">형태 계측 코드</td>
                                <td className="value-col">{data.morpKndCd}</td>
                                <td className="label-col">이미지 슬라이드 ID</td>
                                <td className="value-col">{data.imgSlidId}</td>
                            </tr>
                            {/* 시간 정보: 한 행에 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">생성시간</td>
                                <td className="value-col">{data.insDt}</td>
                                <td className="label-col">삭제시간</td>
                                <td className="value-col">{data.delDt}</td>
                            </tr>
                            {/* 형태 계측 시간 정보: 한 행에 4개 항목 (라벨-값 쌍 2개) */}
                            <tr>
                                <td className="label-col">요청 시간</td>
                                <td className="value-col">{data.morpReqDt}</td>
                                <td className="label-col">완료 시간</td>
                                <td className="value-col">{data.morpResDt}</td>
                            </tr>
                        </tbody>
                        </table>
                        <table className="detail-table second-detail-table">
                            <tbody>
                                <tr>
                                    <td className="label-col">형태 계측 URL</td>
                                    <td className="value-col">{data.morpURL}</td>
                                    <td className="label-col">형태 계측 보고서 PDF 경로</td>
                                    <td className="value-col">{data.morpDir}</td>
                                    <td className="label-col">형태 계측 TEXT 데이터 파일 경로</td>
                                    <td className="value-col">{data.morpDir}</td>
                                    <td className="label-col">이미지 파일 경로</td>
                                    <td className="value-col">{data.imgDir}</td>
                                </tr>

                                <tr>

                                    <td className="label-col">형태 계측 작업 상태</td>
                                    <td className="value-col">{data.jsonData}</td>
                                    <td className="label-col">형태 계측 작업 요청 시간</td>
                                    <td className="value-col">{data.jsonData}</td>
                                    <td className="label-col">형태 계측 작업 완료 시간</td>
                                    <td className="value-col">{data.jsonData}</td>
                                </tr>
                            </tbody>
                        </table>
                   


                </div>
                <div className="modal-footer">
                    <button className="close-btn" onClick={onCloseModal}>닫기</button>
                </div>
            </div>
        </div>
    );
};

export default SlideListDetailModal;