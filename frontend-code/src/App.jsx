import React, { useState } from 'react';
import axios from 'axios';
import './App.css'

function App() {
  const [company, setCompany] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [source, setSource] = useState('g2');
  const [reviews, setReviews] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(company , end , source , start , reviews)
    const res = await axios.post('http://localhost:3000/api/scrape', {
      company,
      start,
      end,
      source,
    });
    setReviews(res.data);
  };

  return (
  <div className="container">
    <div className="form-wrapper">
      <h2>Review Scraper</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} required />
        <input type="date" value={start} onChange={(e) => setStart(e.target.value)} required />
        <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} required />
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="g2">G2</option>
          <option value="capterra">Capterra</option>
          <option value="trustpilot">Trustpilot</option>
        </select>
        <button type="submit">Scrape</button>
      </form>

      <h3>Reviews:</h3>
      <ul>
        {reviews.map((review, idx) => (
          <li key={idx}>
            <strong>{review.title}</strong> - {review.date}
            <p>{review.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

}

export default App;
