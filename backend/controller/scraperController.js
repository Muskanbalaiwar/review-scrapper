const { json } = require('express');
const g2Scraper = require('../services/g2Scraper');

exports.scrapeReviews = async (req, res) => {
  console.log("hgsdvdytfYT hgfytfy hyt")
  const { company, start, end, source } = req.body;
console.log(req.body)
  try {
    let reviews = [];

    switch (source.toLowerCase()) {
      case 'g2':
        reviews = await g2Scraper(company, start, end);
        break;
      default:
        return res.status(400).json({ error: `Unsupported source: ${source}` });
    }

    res.json(reviews);
  } catch (error) {
    console.error('Scraping error:', error);
    res.status(500).json({ error: 'Internal scraping error' });
  }
};
