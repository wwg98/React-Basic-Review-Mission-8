import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import reactData from "./data/data.json";
import StudyList from "./components/StudyList.jsx";
import "./App.css";

function App() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [level, setLevel] = useState("all");
  const searchInputRef = useRef(null);
  const prevKeywordRef = useRef("");

  const renderCount = useRef(0);

  renderCount.current += 1;

  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  useEffect(() => {
    prevKeywordRef.current = keyword;
  }, [keyword]);

  const handleFocusSearch = () => {
    searchInputRef.current.focus();
  };

  const handleReset = () => {
    setKeyword("");
    setCategory("all");
    setLevel("all");
    setFavoriteOnly(false);
    searchInputRef.current.focus();
  };

  const filteredData = useMemo(() => {
    return reactData.filter(item => {
      const matchKeyword = item.title.toLowerCase().includes(keyword.toLowerCase());

      const matchCategory = category === "all" || item.category === category;

      const matchFavorite = favoriteOnly ? favoriteIds.includes(item.id) : true;

      const matchLevel = level === "all" || item.level === level;

      return matchKeyword && matchCategory && matchFavorite && matchLevel;
    });
  }, [keyword, category, favoriteOnly, favoriteIds, level]);

  const summary = useMemo(() => {
    return {
      total: reactData.length,
      visible: filteredData.length,
      favorite: favoriteIds.length,
    };
  }, [filteredData, favoriteIds]);

  const onKeyword = _keyword => {
    setKeyword(_keyword);
  };

  const categoryChange = _category => {
    setCategory(_category);
  };

  const handleToggleFavorite = useCallback(id => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  }, []);
  useRef;

  return (
    <>
      <div>
        <h2>검색</h2>
        <input
          ref={searchInputRef}
          type="text"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="학습 항목 검색"
        />
        <button type="button" onClick={handleFocusSearch} style={{ marginLeft: "8px" }}>
          검색창으로 이동
        </button>
        <button type="button" onClick={handleReset} style={{ marginLeft: "8px" }}>
          필터 초기화
        </button>
        <div style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
          <p>현재 검색어: {keyword}</p>
          <p>이전 검색어: {prevKeywordRef.current}</p>
        </div>
      </div>
      <div>
        <h2>카테고리 필터</h2>
        <button
          onClick={() => {
            categoryChange("all");
            setFavoriteOnly(false);
          }}>
          전체 항목 보기
        </button>
        <button onClick={() => categoryChange("concept")}>concept</button>
        <button onClick={() => categoryChange("library")}>library</button>
        <button onClick={() => categoryChange("hook")}>hook </button>
        <button onClick={() => setFavoriteOnly(true)}> 즐겨찾기만 보기</button>
      </div>
      <div>
        <h2>난이도 필터</h2>
        <button onClick={() => setLevel("all")}>전체 난이도</button>
        <button onClick={() => setLevel("basic")}>basic</button>
        <button onClick={() => setLevel("intermediate")}>intermediate</button>
      </div>
      <div>
        <p>App 렌더링 횟수: {renderCount.current}</p>
        <p>전체 항목: {summary.total}개</p>
        <p>현재 표시: {summary.visible}개</p>
        <p>즐겨찾기: {summary.favorite}개</p>
      </div>
      {filteredData.length === 0 && (
        <p style={{ color: "red", fontWeight: "bold", marginTop: "20px" }}>
          조건에 맞는 학습 항목이 없습니다.
        </p>
      )}

      {filteredData.length > 0 && (
        <StudyList
          items={filteredData}
          favoriteIds={favoriteIds}
          handleToggleFavorite={handleToggleFavorite}
        />
      )}
    </>
  );
}

export default App;
