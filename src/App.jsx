import { useState } from "react";
import { categories, functions } from "./data/functions";
import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = functions.filter((fn) => {
    const matchCategory =
      selectedCategory === "전체" || fn.category === selectedCategory;
    const matchSearch =
      fn.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fn.description.includes(searchQuery);
    return matchCategory && matchSearch;
  });

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-title">
          <span className="excel-icon">📊</span>
          <h1>엑셀 가이드</h1>
          <p>실무 함수 레퍼런스</p>
        </div>
        <nav>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => {
                setSelectedCategory(cat);
                setSearchQuery("");
              }}
            >
              {cat}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <div className="top-bar">
          <h2>{selectedCategory}</h2>
          <input
            className="search-input"
            type="text"
            placeholder="함수명 또는 키워드 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="empty">검색 결과가 없습니다.</div>
        ) : (
          <div className="grid">
            {filtered.map((fn) => (
              <div key={fn.id} className="card">
                <div className="card-header">
                  <span className="fn-name">{fn.name}</span>
                  <span className="fn-category">{fn.category}</span>
                </div>
                <p className="fn-desc">{fn.description}</p>
                <div className="fn-block">
                  <div className="fn-label">문법</div>
                  <code>{fn.syntax}</code>
                </div>
                <div className="fn-block">
                  <div className="fn-label">예시</div>
                  <code className="example">{fn.example}</code>
                </div>
                <div className="fn-block">
                  <div className="fn-label">결과</div>
                  <span className="fn-result">{fn.result}</span>
                </div>
                <div className="tip">
                  <span className="tip-icon">💡</span> {fn.tip}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
