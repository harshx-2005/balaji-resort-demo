'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod'; // Wait, let's write custom validation or use standard zod
import { z } from 'zod';
import { Star, ShieldCheck, MessageSquare, Plus, PenTool, CheckCircle, Smile } from 'lucide-react';
import { reviewsData, Review } from '@/data/resortData';
import { submitReview } from '@/actions/reviews';
import confetti from 'canvas-confetti';

const ReviewFormSchema = z.object({
  author: z.string().min(2, { message: "Name must be at least 2 characters" }),
  location: z.string().min(2, { message: "Location must be at least 2 characters" }),
  comment: z.string().min(10, { message: "Comment must be at least 10 characters long" }),
  date: z.string().min(1, { message: "Month & Year of travel is required" }),
});

type FormInput = z.infer<typeof ReviewFormSchema>;

export default function ReviewsPage() {
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormInput>({
    resolver: zodResolver(ReviewFormSchema)
  });

  const fetchUserReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      if (res.ok) {
        const data = await res.json();
        setUserReviews(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchUserReviews();
  }, []);

  const onSubmit = async (data: FormInput) => {
    setIsSubmitting(true);
    setSubmitMessage('');
    
    try {
      const response = await submitReview({
        ...data,
        rating,
      });

      if (response.success) {
        setSubmitSuccess(true);
        setSubmitMessage(response.message);
        
        // Burst Confetti!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        reset();
        setRating(5);
        fetchUserReviews(); // Refresh review list
      } else {
        setSubmitSuccess(false);
        setSubmitMessage(response.message);
      }
    } catch (error) {
      setSubmitSuccess(false);
      setSubmitMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Combine static reviews with user-submitted reviews
  const allReviews = [...userReviews, ...reviewsData];

  // Ratings calculation details
  const ratingDistribution = [
    { stars: 5, pct: 86, count: 31 },
    { stars: 4, pct: 11, count: 4 },
    { stars: 3, pct: 3, count: 1 },
    { stars: 2, pct: 0, count: 0 },
    { stars: 1, pct: 0, count: 0 },
  ];

  return (
    <div className="bg-warm-white pb-12">
      {/* Editorial Header */}
      <div className="relative bg-charcoal text-warm-white py-24 mb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold font-semibold block">
            Guest Satisfaction Dashboard
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-light tracking-wide">
            Guest <span className="italic font-normal text-gold">Voices</span>
          </h1>
          <p className="font-subheading text-base md:text-xl text-warm-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Read true stories of serene mountain getaways, pool play, and heartwarming family memories shared by our verified guests.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          {/* Main Scorecard */}
          <div className="lg:col-span-4 bg-soft-beige/20 p-8 rounded border border-gold/15 text-center flex flex-col items-center justify-center">
            <span className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold mb-2 block">Google Rating</span>
            <div className="text-6xl font-heading font-light text-forest mb-2">4.6</div>
            <div className="flex items-center space-x-1 text-gold mb-3">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <p className="text-xs text-charcoal/70 font-light font-body">
              Based on <span className="font-semibold text-charcoal">36+ verified Google reviews</span> and guest submissions.
            </p>
          </div>

          {/* Bar Graph Breakdown */}
          <div className="lg:col-span-8 space-y-3.5 text-left">
            <h3 className="font-heading text-lg text-charcoal font-medium mb-4">Rating Distribution</h3>
            {ratingDistribution.map((row) => (
              <div key={row.stars} className="flex items-center text-xs">
                <span className="w-12 text-charcoal/70 font-light flex items-center gap-1 shrink-0 font-body">
                  {row.stars} <Star className="w-3.5 h-3.5 text-gold fill-current" />
                </span>
                {/* Bar */}
                <div className="flex-grow h-3 bg-charcoal/5 rounded-full overflow-hidden mx-4">
                  <div 
                    className="h-full bg-gold transition-all duration-1000" 
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                {/* Stats */}
                <span className="w-16 text-right text-charcoal/60 font-body shrink-0">
                  {row.pct}% ({row.count})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Double Column: Left (Reviews Feed), Right (Review Submission Form) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Reviews list Feed */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <h3 className="font-heading text-2xl text-charcoal font-light tracking-wide border-b border-gold/15 pb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-gold" /> Guest Journal
            </h3>

            {allReviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-soft-beige/10 p-6 rounded-sm border border-gold/10 hover:border-gold/30 hover:shadow-md transition-all duration-300 space-y-4"
              >
                {/* Header line */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 text-gold">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  {rev.verified ? (
                    <span className="text-[8px] bg-forest/10 text-forest border border-forest/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      Verified Stay
                    </span>
                  ) : (
                    <span className="text-[8px] bg-gold/10 text-gold border border-gold/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      Guest Review
                    </span>
                  )}
                </div>

                {/* Comment text */}
                <p className="font-body text-xs md:text-sm text-charcoal/80 font-light leading-relaxed italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                {/* Author info */}
                <div className="flex items-center space-x-3 pt-2">
                  {rev.avatar && (
                    <div 
                      className="w-10 h-10 rounded-full bg-cover bg-center border border-gold/10" 
                      style={{ backgroundImage: `url('${rev.avatar}')` }}
                    />
                  )}
                  <div>
                    <h4 className="font-heading text-xs font-semibold text-charcoal">{rev.author}</h4>
                    <p className="text-[9px] uppercase tracking-wider text-charcoal/50 font-body mt-0.5">
                      {rev.location} &bull; {rev.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="lg:col-span-5 bg-soft-beige/10 border border-gold/15 p-8 rounded shadow-lg text-left sticky top-24">
            <span className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5 mb-2">
              <PenTool className="w-3.5 h-3.5" /> Guest feedback
            </span>
            <h3 className="font-heading text-2xl font-light text-charcoal mb-4">Share Your Story</h3>
            <p className="font-body text-xs text-charcoal/60 leading-relaxed font-light mb-6">
              Did you check in as guests and leave as family? Tell us about your stays, strawberry mornings, or poolside games.
            </p>

            {/* Submission Status banner */}
            {submitMessage && (
              <div className={`p-4 rounded-sm mb-6 text-xs font-body flex items-start gap-2.5 ${
                submitSuccess ? 'bg-forest/10 border border-forest/30 text-forest' : 'bg-red-50 border border-red-200 text-red-700'
              }`}>
                {submitSuccess ? <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" /> : <Smile className="w-4 h-4 shrink-0 mt-0.5" />}
                <span>{submitMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-body text-xs">
              
              {/* Star selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Your Rating</label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none cursor-pointer p-0.5"
                    >
                      <Star className={`w-6 h-6 transition-colors ${
                        star <= rating ? 'text-gold fill-gold' : 'text-charcoal/20'
                      }`} />
                    </button>
                  ))}
                  <span className="text-xs text-charcoal/60 ml-2 font-medium">({rating} Stars)</span>
                </div>
              </div>

              {/* Author Name */}
              <div className="space-y-1.5">
                <label htmlFor="author" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Full Name</label>
                <input
                  id="author"
                  type="text"
                  placeholder="e.g. Ramesh Patel"
                  {...register('author')}
                  className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
                />
                {errors.author && <p className="text-red-500 text-[10px]">{errors.author.message}</p>}
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <label htmlFor="location" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Your City</label>
                <input
                  id="location"
                  type="text"
                  placeholder="e.g. Mumbai, India"
                  {...register('location')}
                  className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
                />
                {errors.location && <p className="text-red-500 text-[10px]">{errors.location.message}</p>}
              </div>

              {/* Month/Year of travel */}
              <div className="space-y-1.5">
                <label htmlFor="date" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Travel Month & Year</label>
                <input
                  id="date"
                  type="text"
                  placeholder="e.g. June 2026"
                  {...register('date')}
                  className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
                />
                {errors.date && <p className="text-red-500 text-[10px]">{errors.date.message}</p>}
              </div>

              {/* Comment */}
              <div className="space-y-1.5">
                <label htmlFor="comment" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Share Your Stays Details</label>
                <textarea
                  id="comment"
                  rows={4}
                  placeholder="Tell us about the pool, views, staff, food..."
                  {...register('comment')}
                  className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none resize-none"
                />
                {errors.comment && <p className="text-red-500 text-[10px]">{errors.comment.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-forest hover:bg-forest/90 disabled:bg-forest/50 text-warm-white font-body text-xs uppercase tracking-widest font-semibold py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {isSubmitting ? (
                  <span>Saving Review...</span>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Publish Review</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
