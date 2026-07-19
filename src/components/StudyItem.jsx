import { memo } from "react";

function StudyItem({ item, isFavorite, handleToggleFavorite }) {
  console.log(`${item.title} 렌더링`);

  return (
    <li>
      <h3>
        {item.id} {item.title}
      </h3>
      <p>{item.desc}</p>
      <span>분류 : {item.category} </span>
      <span>난이도 : {item.level} </span>
      <button type="button" onClick={() => handleToggleFavorite(item.id)}>
        {isFavorite ? "★ 즐겨찾기 해제" : "☆ 즐겨찾기"}
      </button>
    </li>
  );
}

export default memo(StudyItem);
