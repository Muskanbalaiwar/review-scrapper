const puppeteer = require('puppeteer');
const { isDateInRange } = require('../utils/dateUtil');
const Review = require('../models/reviewModal');

module.exports = async function scrapeG2(company, start, end) {
  const reviews = [];
  const companySlug = company.toLowerCase().replace(/\s+/g, '-');
  const url = `https://www.g2.com/products/${companySlug}/reviews`;

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  try {
    console.log(`Navigating to: ${url}`);
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 0 });

    // Retry logic in case reviews load slowly
    let retries = 3;
    while (retries > 0) {
      try {
        await page.waitForSelector('[data-review-id]', { timeout: 15000 });
        break; // found, exit loop
      } catch (err) {
        retries--;
        console.warn(`Retry loading reviews (${3 - retries}/3)...`);
        await page.reload({ waitUntil: 'domcontentloaded' });
      }
    }

    const reviewBlocks = await page.$$('[data-review-id]');
    console.log(`Found ${reviewBlocks.length} review blocks`);

    if (reviewBlocks.length === 0) {
      console.warn('No review blocks found after retries.');
      return [];
    }

    for (const block of reviewBlocks) {
      const title = await block.$eval('.review-title', el => el.textContent.trim()).catch(() => '');
      const description = await block.$eval('.review-body', el => el.textContent.trim()).catch(() => '');
      const date = await block.$eval('.review-date', el => el.textContent.trim()).catch(() => '');
      const rating = await block.$eval('[itemprop="ratingValue"]', el => el.textContent.trim()).catch(() => '');
      const user = await block.$eval('.review-user-name', el => el.textContent.trim()).catch(() => '');

      if (isDateInRange(date, start, end)) {
        reviews.push(new Review({ title, description, date, rating, user }));
      }
    }

    return reviews;
  } catch (err) {
    console.error('Error scraping G2:', err.message);
    return [];
  } finally {
    await browser.close();
  }
};
