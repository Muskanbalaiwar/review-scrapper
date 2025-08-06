class Review {
  constructor({ title, description, date, rating, user }) {
    this.title = title;
    this.description = description;
    this.date = date;
    this.rating = rating;
    this.user = user;
  }
}

module.exports = Review;
