review-scraper/
├── backend/
│   ├── controller/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── index.js
│   └── package.json
│
├── readme.txt



Backend
Scrape G2 reviews (extendable to more)
Filter by company name and date range
Clean error handling and retry mechanism
Extendable MVC architecture


Frontend
Input fields for:
 Company name
 Start & end date
Platform dropdown (G2, Capterra, etc.)
Display scraped reviews in cards or table
Loading spinner & error alerts
Responsive UI (Vite & React)



Requirements
Node.js (v20+)
npm 


Backend setup
cd backend
npm install

run code command : npm start


Frontend setup
cd frontend-code
npm install

run code command : npm run dev



request :
{
  "company": "HubSpot",
  "start": "2024-07-01",
  "end": "2024-08-01",
  "platform": "g2"
}


response :
[
  {
    "title": "Fantastic platform!",
    "description": "G2 really helps us with reviews...",
    "rating": "5",
    "user": "Jane Doe",
    "date": "2024-07-12"
  }
]





