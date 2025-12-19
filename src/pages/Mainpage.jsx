import { Link } from "react-router-dom";

export default function Mainpage() {
    return (
        <>
            <h1 className="page-title">[관리자] 메인 (SiteMap)</h1>
            <p className="page-desc">각 메뉴로 이동하는 링크를 제공하는 페이지</p>

            <div className="content-box">
                <div className="toolbar">
                    <div className="toolbar-left">
                        <span style={{ fontWeight: 700 }}>빠른 이동</span>
                    </div>
                </div>

                <ul style={{ margin: 0, paddingLeft: 18 }}>
                    <li>
                        <Link to="/sportstype">운동 종목 관리</Link>
                    </li>
                    {/* 차후 메뉴 추가 */}
                </ul>
            </div>
        </>
    );
}
