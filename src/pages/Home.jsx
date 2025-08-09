
import React from "react";
import Banner from "../components/Banner";
import Row from "../components/Row";
import Nav from "../components/Nav";
import requests from "../requests";

function Home() {
  return (
    <div className="home">
      <Nav />
      <Banner />

      <Row title="Netflix Originals" fetchUrl={requests.fetchNetflixOriginals} isLargeRow />
      <Row title="Trending Now" fetchUrl={requests.fetchTrending} />
      <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
      <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
      <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
      <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
      <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
      <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
      <Row title="Adventure Movies" fetchUrl={requests.fetchAdventure} />
      <Row title="Animation" fetchUrl={requests.fetchAnimation} />
      <Row title="Science Fiction" fetchUrl={requests.fetchScienceFiction} />
      <Row title="Drama" fetchUrl={requests.fetchDrama} />
      <Row title="Mystery" fetchUrl={requests.fetchMystery} />
    </div>
  );
}

export default Home;
