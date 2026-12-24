import { useState, useEffect } from "react";
import { Star } from "lucide-react";

function Reviews({ productId }) {
  const storageKey = `shopease-reviews-${productId}`;

  const [reviews, setReviews] = useState(() => {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  });

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  }, [reviews, storageKey]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      comment: comment.trim(),
      rating,
      date: new Date().toLocaleDateString("en-IN"),
    };

    setReviews((prev) => [newReview, ...prev]);

    setName("");
    setComment("");
    setRating(5);

    alert("Your review has been submitted!");
  };

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "0.0";

  return (
    <section className="reviews-section">
      <div className="reviews-heading">
        <span>CUSTOMER FEEDBACK</span>
        <h2>Reviews & Ratings</h2>

        <div className="average-rating">
          <Star size={22} fill="#b58b55" color="#b58b55" />
          <strong>{averageRating}</strong>
          <span>({reviews.length} reviews)</span>
        </div>
      </div>

      <form className="review-form" onSubmit={handleSubmit}>
        <h3>Write a Review</h3>

        <label>Your Rating</label>

        <div className="rating-input">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} stars`}
            >
              <Star
                size={25}
                fill={star <= rating ? "#b58b55" : "none"}
                color="#b58b55"
              />
            </button>
          ))}
        </div>

        <label>Your Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Your Review</label>
        <textarea
          placeholder="Share your experience with this product..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows="4"
          required
        />

        <button type="submit" className="review-submit">
          Submit Review
        </button>
      </form>

      <div className="reviews-list">
        <h3>Customer Reviews</h3>

        {reviews.length === 0 ? (
          <p className="no-reviews">
            No reviews yet. Be the first to review this product!
          </p>
        ) : (
          reviews.map((review) => (
            <div className="review-card" key={review.id}>
              <div className="review-top">
                <div>
                  <h4>{review.name}</h4>
                  <span>{review.date}</span>
                </div>

                <div className="review-stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={15}
                      fill={index < review.rating ? "#b58b55" : "none"}
                      color="#b58b55"
                    />
                  ))}
                </div>
              </div>

              <p>{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default Reviews;