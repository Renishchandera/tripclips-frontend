// components/places/ReviewSection.jsx
import { useState } from 'react';
import { Star, User, Calendar, ThumbsUp, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';

export default function ReviewSection({ reviews, onAddReview, currentUser }) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    content: '',
    vibeRatings: {}
  });

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await onAddReview(newReview);
      setShowReviewForm(false);
      setNewReview({ rating: 5, title: '', content: '', vibeRatings: {} });
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Reviews & Ratings</h2>
        <Button onClick={() => setShowReviewForm(!showReviewForm)}>
          Write a Review
        </Button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-white rounded-lg p-6 mb-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Share Your Experience</h3>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                    className="text-2xl focus:outline-none"
                  >
                    {star <= newReview.rating ? '⭐' : '☆'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={newReview.title}
                onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
                className="w-full p-2 border rounded-md"
                placeholder="Summarize your experience"
                maxLength={100}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Review</label>
              <Textarea
                value={newReview.content}
                onChange={(e) => setNewReview(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Share details of your visit..."
                rows={4}
                maxLength={2000}
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit">Submit Review</Button>
              <Button type="button" variant="outline" onClick={() => setShowReviewForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews?.map((review) => (
          <div key={review._id} className="bg-white rounded-lg p-6 shadow-sm border">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="text-white" size={20} />
                </div>
                <div>
                  <div className="font-semibold">{review.user?.name || 'Anonymous'}</div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={14} />
                    {formatDate(review.createdAt)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-full">
                <Star className="text-yellow-500 fill-current" size={16} />
                <span className="font-semibold">{review.rating}.0</span>
              </div>
            </div>

            {review.title && (
              <h4 className="font-semibold text-lg mb-2">{review.title}</h4>
            )}

            <p className="text-gray-700 mb-4 leading-relaxed">{review.content}</p>

            {review.travelGroup && (
              <Badge variant="outline" className="mb-3">
                Traveled as: {review.travelGroup}
              </Badge>
            )}

            <div className="flex justify-between items-center text-sm text-gray-500">
              <button className="flex items-center gap-1 hover:text-gray-700">
                <ThumbsUp size={16} />
                Helpful ({review.helpfulVotes || 0})
              </button>
              <button className="flex items-center gap-1 hover:text-gray-700">
                <MessageCircle size={16} />
                Reply
              </button>
            </div>
          </div>
        ))}

        {(!reviews || reviews.length === 0) && (
          <div className="text-center py-12 text-gray-500">
            <Star className="mx-auto mb-3 text-gray-300" size={48} />
            <p>No reviews yet. Be the first to share your experience!</p>
          </div>
        )}
      </div>
    </section>
  );
}