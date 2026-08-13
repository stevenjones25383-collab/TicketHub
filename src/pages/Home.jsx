import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import PosterWall from "../components/PosterWall";
import { MOVIES_DATA } from "../data/movies";
import "../App.css";

export default function Home() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState(MOVIES_DATA);

  useEffect(() => {
    API.get("/events").then(({ data }) => {
      if (Array.isArray(data) && data.length) setMovies(MOVIES_DATA.map((movie, index) => ({ ...movie, eventId: data[index]?.id ?? movie.id })));
    }).catch(() => {});
  }, []);

  return <main className="home cinematic-home">
    <PosterWall posters={[...MOVIES_DATA.map(({ posterUrl }) => posterUrl), ...MOVIES_DATA.slice(0, 6).map(({ posterUrl }) => posterUrl)]} />
    <div className="cinematic-overlay" />
    <header className="navbar"><Link className="brand" to="/home"><span>◉</span> TicketHub</Link><nav><a href="#events">Now showing</a><Link to="/my-bookings">My tickets</Link></nav></header>
    <section className="hero"><p className="eyebrow">Now showing · exclusive releases</p><h1>Step into the <em>story.</em></h1><p className="hero-copy">Discover unforgettable nights, claim the best seats, and experience every story in cinematic scale.</p><a className="button button-primary" href="#events">Explore premieres <span>→</span></a></section>
    <section className="premiere-marquee"><span>✦ PREMIERE EVENT</span><span>NOW SHOWING</span><span>✦ PREMIERE EVENT</span><span>NOW SHOWING</span></section>
    <section className="events-section" id="events"><div className="section-heading"><div><p className="eyebrow">Choose your next scene</p><h2>On the big screen</h2></div><span className="event-count">10 experiences</span></div>
      <div className="events-grid">{movies.map((movie) => <article className="event-card" key={movie.id}><div className="event-poster" style={{ backgroundImage: `url(${movie.posterUrl})` }}><span className="ticket-stub">{movie.rating} ★</span></div><div className="event-content"><p className="event-meta">{movie.genre} · {movie.duration}</p><h3>{movie.title}</h3><p className="event-date">{movie.description}</p><div className="movie-price">From ₹{movie.price}</div><button className="button button-ticket" type="button" onClick={() => navigate(`/seats/${movie.eventId ?? movie.id}`, { state: { movie } })}>Book seats <span>→</span></button></div></article>)}</div>
    </section>
  </main>;
}
