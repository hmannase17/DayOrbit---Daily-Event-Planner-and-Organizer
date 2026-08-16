import { useState } from 'react';
import '../../App.css';
import '../../index.css';
import quotes from '../../data/quotes';
import currentUser from "../../data/user";

export function Header() {
  const today = new Date();
  const username = currentUser.username;
  const imgUrl = currentUser.profileImage;

  const formattedDate = today.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const [idx] = useState(() => Math.floor(Math.random() * quotes.length)); // once per day

  return (
    <header className="header">
      <div className="header-brand">
        <img className="logo" src="/src/assets/vite.svg" alt="DayOrbit" />
        <h1>DayOrbit</h1>
      </div>

      <span className="header-date">{formattedDate}</span>

      <RandomQuoteOfTheDay idx={idx} />

      <button type="button" className="theme-button">Theme</button>

      <div className="profile">
        <span className="profile-name"><span className="welcome">Welcome, </span>{username}</span>
        <img className="profile-photo" src={imgUrl} alt="Profile"></img>
      </div>
    </header>
  );
}

function RandomQuoteOfTheDay({ idx }) {
  const quote = quotes[idx];

  return (
    <div className="quote">
      <p className="quote-text">" {quote.text} "</p>
      <h5 className="quote-author">— {quote.author}</h5>
    </div>
  );
}