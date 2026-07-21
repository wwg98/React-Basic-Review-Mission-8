import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import reactData from "./data/data.json";
import StudyList from "./components/StudyList.jsx";
import SearchForm from "./components/SearchForm.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import StudySummary from "./components/StudySummary.jsx";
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
    <div className="container mt-5 p-4 bg-white rounded shadow-sm" style={{ maxWidth: '900px' }}>
      <div className="text-center mb-4">
        <h5 className="text-primary fw-bold" style={{ fontSize: '1rem' }}>React Basic Review Mission 8</h5>
        <h1 className="fw-bold mb-3">React Hooks 학습 목록 관리</h1>
        <p className="text-secondary">
          useState, useMemo, useCallback, useRef를 활용한 복습 미션입니다.
        </p>
      </div>
      <SearchForm
        keyword={keyword}
        setKeyword={setKeyword}
        searchInputRef={searchInputRef}
        handleFocusSearch={handleFocusSearch}
        handleReset={handleReset}
        prevKeyword={prevKeywordRef.current}
      />
      <CategoryFilter
        category={category}
        favoriteOnly={favoriteOnly}
        level={level}
        categoryChange={categoryChange}
        setFavoriteOnly={setFavoriteOnly}
        setLevel={setLevel}
      />

      <StudySummary
        renderCount={renderCount.current}
        summary={summary}
      />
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
    </div>
  );
}

export default App;
