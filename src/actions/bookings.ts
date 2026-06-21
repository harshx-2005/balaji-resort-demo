'use server';

import { z } from 'zod';
import fs from 'fs/promises';
import path from 'path';

// Schema validation using Zod
const BookingSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits" }),
  checkIn: z.string().min(1, { message: "Check-in date is required" }),
  checkOut: z.string().min(1, { message: "Check-out date is required" }),
  guests: z.coerce.number().min(1, { message: "Must have at least 1 guest" }),
  rooms: z.coerce.number().min(1, { message: "Must have at least 1 room" }),
  message: z.string().optional(),
});

export type BookingFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function createBooking(data: z.infer<typeof BookingSchema>): Promise<BookingFormState> {
  // Simulate network delay for premium feel
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Validate data
  const result = BookingSchema.safeParse(data);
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
      message: "Validation failed. Please check the fields below.",
      errors,
    };
  }

  try {
    const validatedData = result.data;
    const bookingDir = path.join(process.cwd(), 'src', 'data');
    const bookingsFile = path.join(bookingDir, 'bookings.json');

    // Read existing bookings
    let bookings = [];
    try {
      const fileData = await fs.readFile(bookingsFile, 'utf-8');
      bookings = JSON.parse(fileData);
    } catch (e) {
      // File doesn't exist or is empty, we will create it
    }

    // Append new booking
    const newBooking = {
      id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      ...validatedData,
    };
    bookings.push(newBooking);

    // Save bookings
    await fs.writeFile(bookingsFile, JSON.stringify(bookings, null, 2), 'utf-8');

    return {
      success: true,
      message: `Thank you, ${validatedData.name}! Your booking inquiry has been successfully received. We will contact you on WhatsApp / Phone within 2 hours to confirm room availability and payment details.`,
    };
  } catch (error) {
    console.error("Booking creation error:", error);
    return {
      success: false,
      message: "An unexpected server error occurred. Please try contacting us directly on WhatsApp or Call.",
    };
  }
}
