import React, { useEffect } from 'react';
import SlideListDetailModal from '../SlideListDetailModal';
import '../css/ListSection.css';
import type { InspectionItem, PaginationProps, ListSectionProps } from '../type/types';
import Pagination from '../../slideList(v2)/component/Pagination';
import type {BiopsySearchParams} from '../type/types';

const ListSection: React.FC<ListSectionProps> = ({
    currentData, // API 호출로 가져온 모든 데이터
    totalCount, // data에 총 데이터가 몇개 있는지
    itemsPerPage, // 페이지당 몇개 뿌릴건지
    onRowClick, // 행이 선택되었을때 실행 할 함수
    isModalOpen, // 모달 오픈 여부
    selectedItem, // 어떤 아이템이 선택 되었는지
    onModalClose, // 모달 닫힘 여부
    onPageChange
}) => {

    const totalPages = Math.ceil(totalCount/itemsPerPage);
    return (
        <div className="list-section">
            <div className="list-title-bar">
                <div className="list-title">
                    <span className="icon-dot">●</span> 
                    <span className="list-section-title">검사 목록</span>
                </div>
                <div className="list-summary">
                    TOTAL <span className="total-count">{totalCount.toLocaleString()}</span>건 |
                    목록개수 <span className="items-per-page-count">{itemsPerPage}개</span>
                </div>
            </div>

            <div className="table-wrapper">
                <table className="data-table">
                    <thead className="data-table-head">
                        <tr>
                            <th>순번</th><th>지역</th><th>병리번호</th><th>등록번호</th>
                            <th>환자명</th><th>접수일시</th><th>검사상태</th><th>최근작업일시</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentData.map((item) => (
                            <tr
                                key={item.no}
                                className="data-row-clickable"
                                onClick={() => onRowClick(item)}
                            >
                                <td>{item.no}</td>
                                <td>{item.region}</td>
                                <td>{item.ptNo}</td>
                                <td>{item.pid}</td>
                                <td>{item.patNm}</td>
                                <td>{item.rcrpDt}</td>
                                <td>{item.acptStat}</td>
                                <td>{item.lastWorkDt}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="pagination-container">
                <Pagination
                    totalPages={totalPages}
                    onPageChange={onPageChange}

                />
            </div>

            {isModalOpen && selectedItem && (
                <SlideListDetailModal
                    item={selectedItem}
                    onClose={onModalClose}
                />
            )}
        </div>
    );
};

export default ListSection;
