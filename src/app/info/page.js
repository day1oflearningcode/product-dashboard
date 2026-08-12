"use client";

import { useState } from "react";

export default function Home() {
  const [inputValue1, setInputValue1] = useState("");
  const [inputValue2, setInputValue2] = useState("");
  const [inputValue3, setInputValue3] = useState("");
  const [inputValue4, setInputValue4] = useState("");

  const [itemList, setItemList] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleAddItem = () => {
    if (!inputValue1 && !inputValue2 && !inputValue3 && !inputValue4) return;

    setItemList([
      ...itemList,
      { 
        value1: inputValue1, 
        value2: inputValue2, 
        value3: inputValue3, 
        value4: inputValue4 
      },
    ]);

    setInputValue1("");
    setInputValue2("");
    setInputValue3("");
    setInputValue4("");
  };

  return (
    <main className="future-main-container">
      <div className="future-card">
        
        <div>
          <h2 className="future-title">Data Terminal</h2>
          <p className="future-subtitle">
            Initialize new data modules via the input matrix below.
          </p>
        </div>

        <div className="future-input-section">
          <h3 className="future-section-title">
            <span>//</span> Input Matrix
          </h3>
          <div className="future-input-grid">
            <input
              type="text"
              placeholder="Primary Key (Input 1)"
              value={inputValue1}
              onChange={(event) => setInputValue1(event.target.value)}
              className="future-input-field"
            />
            <input
              type="text"
              placeholder="Secondary Metric (Input 2)"
              value={inputValue2}
              onChange={(event) => setInputValue2(event.target.value)}
              className="future-input-field"
            />
            <input
              type="text"
              placeholder="Tertiary Metric (Input 3)"
              value={inputValue3}
              onChange={(event) => setInputValue3(event.target.value)}
              className="future-input-field"
            />
            <input
              type="text"
              placeholder="Quaternary Metric (Input 4)"
              value={inputValue4}
              onChange={(event) => setInputValue4(event.target.value)}
              className="future-input-field"
            />
          </div>

          <button onClick={handleAddItem} className="future-button-primary">
            Commit Module
          </button>
        </div>

        <hr className="future-divider" />

        {/* Active Modules Section */}
        <div>
          <h3 className="future-section-title">
            <span>//</span> Active Modules
          </h3>

          {itemList.length === 0 ? (
            <div className="future-empty-state">
              No data modules initialized. Terminal standby.
            </div>
          ) : (
            <div className="future-list-container">
              {itemList.map((item, index) => (
                <div key={index} className="future-list-item">
                  <div className="future-item-header">
                    <span className="future-item-title">
                      {item.value1 || "Unknown Module ID"}
                    </span>
                    <button
                      onClick={() =>
                        setSelectedItem(selectedItem === item ? null : item)
                      }
                      className="future-button-toggle"
                    >
                      {selectedItem === item ? "Collapse" : "Query Details"}
                    </button>
                  </div>

                  {/* Expandable Details Grid */}
                  {selectedItem === item && (
                    <div className="future-details-grid">
                      <div className="future-detail-block">
                        <span className="future-detail-label">Metric 2</span>
                        <span className="future-detail-value">{item.value2 || "—"}</span>
                      </div>
                      <div className="future-detail-block">
                        <span className="future-detail-label">Metric 3</span>
                        <span className="future-detail-value">{item.value3 || "—"}</span>
                      </div>
                      <div className="future-detail-block">
                        <span className="future-detail-label">Metric 4</span>
                        <span className="future-detail-value">{item.value4 || "—"}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}