/***************************************************************************************  
 * System Name		:	Himed
 * Job Name 		:	
 * File Name 		:  Dashboard.tsx
 * Creator 	    :	
 * Make Date 		:	2025-12-27
 *                                                                                        
 * Description  	: animated Number Component
 *                       - 숫자 애니메이션 컴포넌트
 *                       - 숫자 변경시 부드럽게 변화하는 애니메이션 효과 적용                  
 *--------------------------------------------------------------------------------------- 
 * Modify Date     	Modifier  	Modify Description                                     
 *--------------------------------------------------------------------------------------- 
 * 2025-12-27        김우성   000000 디지털 병리 대시보드                                                                                      
 *--------------------------------------------------------------------------------------- 
 ****************************************************************************************/

/*//=======================================================================================
// include
//---------------------------------------------------------------------------------------*/
//React Spring 애니메이션 라이브러리 import
import { useSpring, animated } from "@react-spring/web";

export default function AnimatedNumber({ value }: { value: number }) {
  const { number } = useSpring({
    number: value,
    config: {
      tension: 40,
      friction: 60,
      mass: 3
    },
  });

  return (
    <animated.span>
      {number.to((n) => Math.round(n))}
    </animated.span>
  );
}
