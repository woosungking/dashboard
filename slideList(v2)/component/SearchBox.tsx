import type { InspectSearchParams } from '../type/types';
import '../css/SearchBox.css';
interface SearchBoxProps {
  searchParams: InspectSearchParams;
  updateParam: React.Dispatch<React.SetStateAction<InspectSearchParams>>;
  onBtnClick:() => void
}

const SearchBox: React.FC<SearchBoxProps> = ({
  searchParams,
  updateParam,
  onBtnClick
}) => {

  const onLocalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    updateParam(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="search-box">
        <div className='date-area'>
           <div className="field">
              {/* <label>접수일자</label> */}
              <input
                className="calendar"
                name="rcepDt"
                type="date"
                placeholder='접수일자'
                value={searchParams.rcepDt}
                onChange={onLocalChange}
              />
              
            </div>
            <div className="field">
              <span style={{fontSize:"20px", color:"gray"}}>~</span>
              <input
                name="recpEndDt"
                type="date"
                value={searchParams.recpEndDt}
                onChange={onLocalChange}
              /> 
            </div>
          </div>

          <div className='input-area'>        
            <div className="field">
              {/* <label>병리번호</label> */}
              <input
                name="ptNo"
                placeholder='병리번호'
                value={searchParams.ptNo}
                onChange={onLocalChange}
              />
            </div>

            <div className="field">
              {/* <label>등록번호</label> */}
              <input
                name="pid"
                placeholder='등록번호'
                value={searchParams.pid}
                onChange={onLocalChange}
              />
            </div>
            <div className="field">
              {/* <label>바코드</label> */}
              <input
                name="slidBrcdCont"
                value={searchParams.slidBrcdCont}
                placeholder='바코드 번호'
                onChange={onLocalChange}
              />
            </div>

            <div className="field">
              {/* <label>상태</label> */}
              <select
                name="status"
                value={searchParams.status}
                onChange={onLocalChange}
              >
                <option value="">검사상태</option>
                <option value="검사대기">검사대기</option>
                <option value="검사진행">검사진행</option>
                <option value="검사완료">검사완료</option>
              </select>
            </div>
            <button className='search-box-btn' onClick={onBtnClick}> <span className='btn-text'>조회</span> </button>
          </div>
          
    </div>

  );
};

export default SearchBox;
