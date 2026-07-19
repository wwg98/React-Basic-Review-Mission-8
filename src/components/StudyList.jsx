import StudyItem from "./StudyItem";

export default function StudyList({ items, favoriteIds, handleToggleFavorite }) {
  return (
    <>
      <h2>학습 목록</h2>
      <ul>
        {items.map(item => {
          const isFavorite = favoriteIds.includes(item.id);

          return (
            <StudyItem
              key={item.id}
              item={item}
              isFavorite={isFavorite}
              handleToggleFavorite={handleToggleFavorite}
            />
          );
        })}
      </ul>
    </>
  );
}
