import React from "react";
import Photo from "../assets/44.png"; 
import "./home.css";

export default function Home() {
  return (
    <>
      <section className="home" id="home">
        <div className="content">
          <h3 className="txt">свежие цветы</h3>
          <span className="txt">натуральные и прекрасные цветы</span>
          <p className="txt">
            Лучшие букеты для любого <br />повода — свежие, качественные и изысканные.
          </p>
          <button className="btn">Купить сейчас</button>
          <img src={Photo} alt="home" className="img"/>
            </div>
      </section>
    </>
  );
}
