import type { InspectionItem, PaginationProps, ListSectionProps } from '../../slideList(v1)/type/types';
import React, { useEffect, useMemo } from 'react';
import '../css/pagination.css';

// 한 블록에 표시할 페이지 버튼 개수
const PAGE_BLOCK_SIZE = 5;

const Pagination: React.FC<PaginationProps> = ({ 
    totalPages, // 전체 페이지 번호 
    onPageChange // 페이지 변경 함수 (부모 컴포넌트의 데이터 로딩 함수)
}) => {
    
    // 현제 페이지 상태 (1번 문제 해결)
    const [currentPage, setCurrentPage] = React.useState(1);

    // **********************************************
    // 1. 현재 페이지 블록의 시작 페이지 번호 계산
    // **********************************************
    const currentBlockStartPage = useMemo(() => {
        // 예: currentPage가 1~5면 블록 시작은 1. 6~10이면 블록 시작은 6.
        return Math.floor((currentPage - 1) / PAGE_BLOCK_SIZE) * PAGE_BLOCK_SIZE + 1;
    }, [currentPage]);


    // **********************************************
    // 2. 페이지 번호 배열 계산 (pageNumbers)
    // **********************************************
    const pageNumbers = useMemo(() => {
        const start = currentBlockStartPage;
        const end = Math.min(start + PAGE_BLOCK_SIZE - 1, totalPages);
        
        const numbers = [];
        for (let i = start; i <= end; i++) {
            numbers.push(i);
        }
        return numbers;
    }, [currentBlockStartPage, totalPages]);


    // **********************************************
    // 3. 페이지 번호 클릭 핸들러 (내부 상태 및 부모 함수 호출)
    // **********************************************
    const handlePageClick = (page: number) => {
        if (page === currentPage) return;
        
        // 1. 내부 상태 업데이트
        setCurrentPage(page);
        // 2. 부모에게 페이지 변경 알림
        onPageChange(page); 
    };
    
    // **********************************************
    // 4. "<<" (맨 처음) 버튼 클릭
    // **********************************************
    const handleFirstClick = () => {
        if (currentPage === 1) {
            alert("첫 페이지입니다.");
            return;
        }
        handlePageClick(1);
    };

    // **********************************************
    // 5. "<" (이전 블록) 버튼 클릭
    // **********************************************
    const handlePrevBlockClick = () => {
        // 현재 블록의 첫 페이지가 1이면 이동 불가
        if (currentBlockStartPage === 1) {
            alert("첫 페이지입니다.");
            return;
        }
        // 이전 블록의 마지막 페이지로 이동 (예: 6 -> 1)
        const newPage = currentBlockStartPage - PAGE_BLOCK_SIZE;
        handlePageClick(Math.max(1, newPage));
    };

    // **********************************************
    // 6. ">" (다음 블록) 버튼 클릭
    // **********************************************
    const handleNextBlockClick = () => {
        // 다음 블록의 시작 페이지
        const nextBlockStart = currentBlockStartPage + PAGE_BLOCK_SIZE;

        if (nextBlockStart > totalPages) {
            alert("마지막 페이지입니다!");
            return;
        }
        // 다음 블록의 첫 페이지로 이동
        handlePageClick(nextBlockStart);
    };

    // **********************************************
    // 7. ">>" (맨 끝) 버튼 클릭
    // **********************************************
    const handleLastClick = () => {
        if (currentPage === totalPages) {
            alert("마지막 페이지입니다!");
            return;
        }
        handlePageClick(totalPages);
    };

    // **********************************************
    // 8. totalPages 변경 시 currentPage를 1로 리셋 (선택적 로직)
    // **********************************************
    useEffect(() => {
        // totalPages가 변경되면 (예: 새로운 검색 조건 적용)
        // 현재 페이지를 1로 리셋하고 부모에게도 알림.
        if (currentPage !== 1) {
             setCurrentPage(1);
             // onPageChange(1); // 필요하다면 주석 해제하여 부모에게도 알림
        }
    }, [totalPages]);


    // totalPages가 0일 때 렌더링 방지
    if (totalPages === 0) {
        return null;
    }


    return (
        <div className="indpection-pagination-container">
            <button 
                className="indpection-page-btn" 
                onClick={handleFirstClick} 
                disabled={currentPage === 1}
            >
                {'<<'}
            </button>
            <button 
                className="indpection-page-btn" 
                onClick={handlePrevBlockClick}
                disabled={currentBlockStartPage === 1}
            >
                {'<'}
            </button>
            
            {pageNumbers.map(page => (
                <button
                    key={page}
                    className={`indpection-page-btn ${page === currentPage ? 'active' : ''}`}
                    onClick={() => handlePageClick(page)} 
                >
                    {page}
                </button>
            ))}

            <button 
                className="indpection-page-btn" 
                onClick={handleNextBlockClick}
                disabled={currentBlockStartPage + PAGE_BLOCK_SIZE > totalPages}
            >
                {'>'}
            </button> 
            <button 
                className="indpection-page-btn" 
                onClick={handleLastClick}
                disabled={currentPage === totalPages}
            >
                {'>>'}
            </button> 
        </div>
    );
};

export default Pagination;