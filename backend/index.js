const express = require('express');
const cors = require('cors');
const scraperRoutes = require('./routes/scraperRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/scrape', scraperRoutes);

app.listen(3000, () => {
  console.log(`Server running on http://localhost:${3000}`);
});
