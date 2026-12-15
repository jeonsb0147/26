import Menu from "./com/Menu";
import "./App.css";
import { useState } from "react";
import data from "./data";

// const products = [
//   { id: 1, name: "아메리카노", price: 3500, category: "커피" },
//   { id: 2, name: "카페라떼", price: 5500, category: "커피" },
//   { id: 3, name: "초코케이크", price: 2500, category: "디저트" },
//   { id: 4, name: "치즈케이크", price: 3500, category: "디저트" },
// ];

console.log(data);

function App() {
  const [list, setList] = useState("전체");
  const [count, setCount] = useState("");

  let items = [];
  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((pro) => {
      // console.log(pro);
      return pro.category == list;
    });
  }

  const result = items.filter((item) => {
    return item.name.includes(count);
  });

  return (
    <>
      <div>
        <h2>카페 메뉴</h2>
        <button
          onClick={() => {
            setList("전체");
          }}
        >
          전체
        </button>
        <button
          onClick={() => {
            setList("커피");
          }}
        >
          커피
        </button>
        <button
          onClick={() => {
            setList("디저트");
          }}
        >
          디저트
        </button>
        <input
          value={count}
          placeholder="메뉴검색"
          onChange={(e) => {
            return setCount(e.target.value);
          }}
        />

        {result.map((item) => {
          return <Menu item={item} />;
        })}

        {/* <Menu /> */}
      </div>
    </>
  );
}

export default App;
