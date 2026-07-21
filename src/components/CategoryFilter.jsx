import { memo } from "react";

function CategoryFilter({ category, favoriteOnly, level, categoryChange, setFavoriteOnly, setLevel }) {
  return (
    <div className="mb-4">
      <h5 className="fw-bold mb-3" style={{ fontSize: '1rem' }}>카테고리 필터</h5>
      <div className="d-flex flex-wrap gap-2 mb-2">
        <button
          className={`btn ${category === 'all' ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => categoryChange("all")}>
          전체
        </button>
        <button
          className={`btn ${category === 'concept' ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => categoryChange("concept")}>
          concept
        </button>
        <button
          className={`btn ${category === 'library' ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => categoryChange("library")}>
          library
        </button>
        <button
          className={`btn ${category === 'hook' ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => categoryChange("hook")}>
          hook
        </button>
      </div>
      <div>
        <button
          className={`btn ${favoriteOnly ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => setFavoriteOnly(!favoriteOnly)}>
          즐겨찾기만 보기
        </button>
      </div>

      <h5 className="fw-bold mb-3 mt-4" style={{ fontSize: '1rem' }}>난이도 필터</h5>
      <div className="d-flex flex-wrap gap-2 mb-2">
        <button
          className={`btn ${level === 'all' ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => setLevel("all")}>
          전체 난이도
        </button>
        <button
          className={`btn ${level === 'basic' ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => setLevel("basic")}>
          basic
        </button>
        <button
          className={`btn ${level === 'intermediate' ? 'btn-primary' : 'btn-outline-secondary'}`}
          onClick={() => setLevel("intermediate")}>
          intermediate
        </button>
      </div>
    </div>
  );
}

export default memo(CategoryFilter);
