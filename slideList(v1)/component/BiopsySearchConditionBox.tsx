import React from 'react';
import '../css/SearchConditionBox.css';

import type { SearchConditionBoxProps } from '../type/types';


const SearchConditionBox: React.FC<SearchConditionBoxProps> = ({ 
    searchParams, 
    onChange, 
    onSearch }) => {
    return (
        <div className="search-condition-box">
            <div className="search-title">
                <span className="icon-dot">●</span> 
                <span className='list-section-title'>검색조건</span>
            </div>

            <div className="search-fields">
                <div className="field-group">
                    <label className="label">병리번호</label>
                    <input 
                        type="text" 
                        name="inspectNum" 
                        value={searchParams.ptNo}
                        onChange={onChange}
                        className="input-field"
                    />
                </div>

                <div className="field-group">
                    <label className="label">환자명 </label>
                    <input 
                        type="text" 
                        name="patientName" 
                        value={searchParams.patNm}
                        onChange={onChange}
                        className="input-field"
                    />
                </div>

                <div className="field-group">
                    <label className="label">지역</label>
                    <select 
                        name="region" 
                        value={searchParams.region}
                        onChange={onChange}
                        className="select-field"
                    >
                        <option value="">--선택--</option>
                        <option value="서울">서울</option>
                        <option value="경기">경기</option>
                    </select>
                </div>

                <div className="field-group">
                    <label className="label">검사상태</label>
                    <select 
                        name="status" 
                        value={searchParams.acptStat}
                        onChange={onChange}
                        className="select-field"
                    >
                        <option value="">--선택--</option>
                        <option value="스캔 대기">스캔대기</option>
                        <option value="스캔 완료">스캔완료</option>
                    </select>
                </div>

                <button onClick={() => onSearch(searchParams)}>조회</button>
            </div>
        </div>
    );
};

export default SearchConditionBox;
