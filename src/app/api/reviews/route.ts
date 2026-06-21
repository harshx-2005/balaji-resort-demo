import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function GET() {
  const reviewsFile = path.join(process.cwd(), 'src', 'data', 'user_reviews.json');
  try {
    const fileData = await fs.readFile(reviewsFile, 'utf-8');
    const userReviews = JSON.parse(fileData);
    return NextResponse.json(userReviews);
  } catch (error) {
    return NextResponse.json([]);
  }
}
