/***************************************************************************************  
 * System Name		:	Himed
 * Job Name 		:	
 * File Name 		:  Dashboard.tsx
 * Creator 	    :	
 * Make Date 		:	2025-12-27
 *                                                                                        
 * Description  	: main Frame Component
 *                       - 대시보드 메인 프레임 컴포넌트                  
 *--------------------------------------------------------------------------------------- 
 * Modify Date     	Modifier  	Modify Description                                     
 *--------------------------------------------------------------------------------------- 
 * 2025-12-27        김우성   000000 디지털 병리 대시보드                                                                                      
 *--------------------------------------------------------------------------------------- 
 ****************************************************************************************/
import '../css/DashboardMainFrame.css';

function MainFrame({ children }: { children: any }) {
  return (
    <div className="dashboard-main-frame">
      {children}
    </div>
  );
}

export default MainFrame;
