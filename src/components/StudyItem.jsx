import { memo } from "react";

function StudyItem({ item, isFavorite, handleToggleFavorite }) {
  console.log(`${item.title} 렌더링`);

  return (
    <div className="card shadow-sm border-light">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5 className="card-title fw-bold mb-2">
            {item.title}
          </h5>
          <p className="card-text text-secondary mb-2" style={{ fontSize: '0.9rem' }}>{item.desc}</p>
          <div className="text-secondary" style={{ fontSize: '0.85rem' }}>
            <span>분류: {item.category} / </span>
            <span>난이도: {item.level}</span>
          </div>
        </div>
        <div>
          <button className="btn btn-outline-secondary" type="button" onClick={() => handleToggleFavorite(item.id)}>
            {isFavorite ? "★ 즐겨찾기" : "☆ 즐겨찾기"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(StudyItem);
