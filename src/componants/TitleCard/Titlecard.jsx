import React, { useRef, useEffect, useState } from "react";
import "./Titlecard.css";
import card_data from "../../assets/cards/Cards_data";
import { Link } from "react-router-dom";

const Titlecard = ({title,category}) => {

  const [apidata,setApi]=useState([])
  // console.log("apidatas",apidata)
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMzU5OWNiMTJhNzY2ZWM5ZjQ3MmE5ZWMyMzM2ZWJlNyIsIm5iZiI6MTc0NzExMjIzNi4xMTMsInN1YiI6IjY4MjJkMTJjOTdhNWUyY2U2MTJkMWU1ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.m-EoajQ6q0CzNaFLJwb65AfqZpgwN8YceeHFkSl24ao'
  }
};

  const handlewheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };
  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category?category :"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApi(res.results))
  .catch(err => console.error(err));

    cardsRef.current.addEventListener("wheel", handlewheel);

     return () => {
    cardsRef.current?.removeEventListener("wheel", handlewheel);
  };
  }, [category]);


  return (
    <div className="title-cards">
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apidata.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt="" />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Titlecard;
