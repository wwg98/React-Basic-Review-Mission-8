import { memo } from "react";

function SearchForm({
  keyword,
  setKeyword,
  searchInputRef,
  handleFocusSearch,
  handleReset,
  prevKeyword,
}) {
  return (
    <div className="mb-4">
      <h5 className="fw-bold mb-3" style={{ fontSize: '1rem' }}>검색</h5>
      <div className="d-flex gap-2">
        <input
          className="form-control"
          ref={searchInputRef}
          type="text"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="학습 항목 검색"
        />
        <button className="btn btn-outline-secondary" style={{ whiteSpace: 'nowrap' }} type="button" onClick={handleFocusSearch}>
          검색창으로 이동
        </button>
        <button className="btn btn-outline-secondary" style={{ whiteSpace: 'nowrap' }} type="button" onClick={handleReset}>
          초기화
        </button>
      </div>
    </div>
  );
}

export default memo(SearchForm);
