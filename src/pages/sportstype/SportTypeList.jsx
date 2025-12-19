export default function SportTypeList() {
    return (
        <>
            <h1 className="page-title">[관리자] 운동 종목 관리</h1>
            <p className="page-desc">기능: 종목 조회, 신규 등록, 수정, 비활성화</p>

            <div className="content-box">
                <div className="toolbar">
                    <div className="toolbar-left">
                        <input className="input" placeholder="종목명 검색" />
                        <button className="btn btn-primary">검색</button>
                    </div>
                    <button className="btn btn-register">+ 종목 신규 등록</button>
                </div>

                <table className="table">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>종목명</th>
                        <th>메모</th>
                        <th>등록일</th>
                        <th>수정일</th>
                        <th>기능</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td>1</td>
                        <td>헬스</td>
                        <td>웨이트 트레이닝</td>
                        <td>2025-12-16</td>
                        <td>-</td>
                        <td>
                            <button className="btn-sm">상세/수정</button>{" "}
                            <button className="btn-sm btn-del">비활성화</button>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>

            {/* 등록/수정 영역(샘플 modal-area 스타일 그대로) */}
            <div className="content-box modal-area">
                <span className="close-btn">X 닫기</span>
                <span className="modal-title">운동 종목 등록 / 수정</span>

                <div className="form-grid">
                    <label>
                        종목명<span className="required">*</span>
                    </label>
                    <input className="input" style={{ width: "60%" }} placeholder="예: 요가" />
                </div>

                <div className="form-grid">
                    <label>메모</label>
                    <input className="input" style={{ width: "60%" }} placeholder="설명(선택)" />
                </div>

                <div style={{ textAlign: "center", marginTop: 20, borderTop: "1px solid #ddd", paddingTop: 20 }}>
                    <button className="btn btn-primary" style={{ padding: "10px 40px", fontSize: 16 }}>
                        저장
                    </button>{" "}
                    <button className="btn-sm" style={{ padding: "10px 20px", background: "#999", color: "#fff", border: "none" }}>
                        취소
                    </button>
                </div>
            </div>
        </>
    );
}