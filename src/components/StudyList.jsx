import StudyItem from "./StudyItem";

export default function StudyList({ items, favoriteIds, handleToggleFavorite }) {
  return (
    <div className="mt-4">
      <h5 className="fw-bold mb-3" style={{ fontSize: '1rem' }}>학습 목록</h5>
      <div className="d-flex flex-column gap-3">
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
      </div>
    </div>
  );
}
