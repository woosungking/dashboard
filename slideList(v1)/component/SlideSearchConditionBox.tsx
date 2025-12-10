
import type {SlideSearchConditionBoxProps } from "../type/types";  


const SlideSearchConditionBox: React.FC<SlideSearchConditionBoxProps> = ({ searchParams, onChange, onSearch }) => {
    return (
        <div className="search-condition-box">
            <div className="search-title">
                <span className="icon-dot">●</span> 
                <span className='list-section-title'>검색조건</span>
            </div>

            <div className="search-fields">
                <div className="field-group">
                    <label className="label">검사번호</label>
                    <input 
                        type="text" 
                        name="inspectNum" 
                        value={searchParams.ptNo}
                        onChange={onChange}
                        className="input-field"
                    />
                </div>

                <div className="field-group">
                    <label className="label">환자명</label>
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
                    <label className="label">바코드 번호</label>
                    <input 
                        type="text" 
                        name="barCodeNum" 
                        value={searchParams.slidBrcdCont}
                        onChange={onChange}
                        className="input-field"
                    />
                </div>

                <button onClick={onSearch} className="search-btn">조회</button>
            </div>
        </div>
    );
};

export default SlideSearchConditionBox;