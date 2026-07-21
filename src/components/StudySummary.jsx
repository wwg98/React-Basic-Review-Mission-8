import { memo } from "react";

function StudySummary({ renderCount, summary }) {
  return (
    <div className="d-flex justify-content-between bg-light p-3 rounded mb-4 shadow-sm text-secondary">
      <div>전체 항목: <span className="fw-bold text-dark">{summary.total}</span>개</div>
      <div>현재 표시: <span className="fw-bold text-dark">{summary.visible}</span>개</div>
      <div>즐겨찾기: <span className="fw-bold text-dark">{summary.favorite}</span>개</div>
      <div>App 렌더링 횟수: <span className="fw-bold text-dark">{renderCount}</span>회</div>
    </div>
  );
}

export default memo(StudySummary);
