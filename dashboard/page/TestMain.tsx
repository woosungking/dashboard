import { useNavigate } from 'react-router-dom'; // useNavigate 임포트
import { useContext } from 'react'; // useContext 임포트
import { GlobalInstCDContext } from '../context/InstContext'; //글로벌 컨텍스트(기관코드)
import MainFrame from '../components/MainFrame'; // 메인 프레임 컴포넌트

function TestMain() {
    const { globalInstCD, setGlobalInstCD } = useContext(GlobalInstCDContext); // 글로벌 기관코드 컨텍스트 사용
    const navigate = useNavigate(); // 페이지 이동 훅 사용

    const handleClick = (instCD: string) => {
        setGlobalInstCD(instCD);  // 글로벌 상태 업데이트
        navigate('/chart');       // 페이지 이동
    };

    return (
        <MainFrame>
            <button onClick={() => handleClick("053")}>부천병원</button>
            <button onClick={() => handleClick("054")}>천안병원</button>
            <button onClick={() => handleClick("052")}>서울병원</button>
            <button onClick={() => handleClick("055")}>구미병원</button>
        </MainFrame>
    );
}

export default TestMain;
