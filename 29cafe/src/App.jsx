import React, { useRef, useState } from "react";

import { Routes, Route, Link } from "react-router-dom";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import Menu from "./com/Menu";
import "./App.css";
import data from "./data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot } from "@fortawesome/free-solid-svg-icons";
import Coffee from "./com/Coffee";
import Dessert from "./com/Dessert";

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
      <header>
        <h1>
          <Link to="/">
            <FontAwesomeIcon icon={faMugHot} />
          </Link>
        </h1>
        <ul className="menu">
          <li>
            <Link to="/coffee">COFFEE</Link>
          </li>
          <li>
            <Link to="/dessert">DESSERT</Link>
          </li>
        </ul>
      </header>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <div className="visual">
                <p>
                  <FontAwesomeIcon icon={faMugHot} /> Dessert CAFE
                </p>
                <Swiper
                  spaceBetween={30}
                  centeredSlides={true}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  pagination={{
                    clickable: true,
                  }}
                  navigation={true}
                  modules={[Autoplay, Pagination, Navigation]}
                  className="mySwiper"
                >
                  <SwiperSlide className="bg1"></SwiperSlide>
                  <SwiperSlide className="bg2"></SwiperSlide>
                </Swiper>
              </div>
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
          }
        />
        <Route path="/coffee" element={<Coffee />} />
        <Route path="/dessert" element={<Dessert />} />
      </Routes>
    </>
  );
}

export default App;
