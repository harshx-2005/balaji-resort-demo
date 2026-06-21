'use server';

import { z } from 'zod';
import fs from 'fs/promises';
import path from 'path';

const ReviewSchema = z.object({
  author: z.string().min(2, { message: "Name must be at least 2 characters" }),
  location: z.string().min(2, { message: "Location must be at least 2 characters" }),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().min(10, { message: "Comment must be at least 10 characters long" }),
  date: z.string().min(1, { message: "Date of travel is required" }),
});

export type ReviewFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function submitReview(data: z.infer<typeof ReviewSchema>): Promise<ReviewFormState> {
  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const result = ReviewSchema.safeParse(data);
  if (!result.success) {
    const errors: Record<string, string[]> = {};
    result.error.issues.forEach((issue) => {
      const field = issue.path[0] as string;
      if (!errors[field]) {
        errors[field] = [];
      }
      errors[field].push(issue.message);
    });
    return {
      success: false,
      message: "Please complete all fields correctly.",
      errors,
    };
  }

  try {
    const validatedData = result.data;
    const dataDir = path.join(process.cwd(), 'src', 'data');
    const reviewsFile = path.join(dataDir, 'user_reviews.json');

    // Read existing user reviews
    let userReviews = [];
    try {
      const fileData = await fs.readFile(reviewsFile, 'utf-8');
      userReviews = JSON.parse(fileData);
    } catch (e) {
      // File doesn't exist yet
    }

    // Append new review
    const newReview = {
      id: `review_${Date.now()}`,
      verified: false, // User submitted starts as unverified pending moderation
      ...validatedData,
    };
    userReviews.unshift(newReview); // Put newest reviews first

    // Save reviews
    await fs.writeFile(reviewsFile, JSON.stringify(userReviews, null, 2), 'utf-8');

    return {
      success: true,
      message: "Thank you for sharing your experience! Your review has been saved and will appear on our dashboard after a brief validation process.",
    };
  } catch (error) {
    console.error("Review creation error:", error);
    return {
      success: false,
      message: "Failed to record your review due to a server error. Please try again later.",
    };
  }
}
