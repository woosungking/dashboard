import React from 'react';
import SlideListDetailModal from '../SlideListDetailModal';
import '../css/SlideList.css';
import type { SlideListSectionProps } from '../type/types';


const SlideListSection: React.FC<SlideListSectionProps> = ({
    data = [],
    totalCount = 0,
    onRowClick,
    isModalOpen,
    selectedItem,
    onModalClose
}) => {

    return (
        <div className="slide-list-section">
            <div className="slide-list-section__title-bar">
                <div className="slide-list-section__title">
                    <span className="icon-dot">●</span> 
                    <span className="slide-list-section__title-text">슬라이드 목록</span>
                </div>
                <div className="slide-list-section__summary">
                    TOTAL <span className="slide-list-section__total-count">{totalCount.toLocaleString()}</span>건 |
                    목록개수 <span className="slide-list-section__items-per-page">100개</span>
                </div>
            </div>

            <div className="slide-list-section__table-wrapper">
                <table className="slide-list-section__data-table">
                    <thead className="slide-list-section__table-head">
                        <tr>
                            <th>순번</th><th>작업</th><th>지역</th><th>병리번호</th><th>등록번호</th>
                            <th>환자명</th><th>바코드번호</th><th>염색명</th><th>형태계측</th>
                            <th>접수일시</th><th>등록일시</th>
                        </tr>
                    </thead>
                    <tbody style={{overflowY:"auto"}}>
                        {data.map((item) => (
                            <tr
                                key={item.no}
                                className="slide-list-section__row"
                                onClick={() => onRowClick && onRowClick(item)}
                            >
                                <td>{item.no}</td>
                                <td>{item.jobSeq}</td>
                                <td>{item.region}</td>
                                <td>{item.ptNo}</td>
                                <td>{item.pid}</td>
                                <td>{item.patNm}</td>
                                <td>{item.slidBrcdCont}</td>
                                <td>{item.dyeNm}</td>
                                <td>{item.morpKndCd}</td>
                                <td>{item.rcepDt}</td>
                                <td>{item.rgstDt}</td>
                                
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SlideListSection;
