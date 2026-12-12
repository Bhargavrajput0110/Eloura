import { z } from "zod";
import { getTodayIstDate } from "./format";

const phoneSchema = z
  .string()
  .trim()
  .transform((val) => val.replace(/\D/g, "").slice(-10))
  .refine((val) => /^\d{10}$/.test(val), {
    message: "Please enter a valid 10-digit mobile number.",
  });

export const waitlistCreateSchema = z.object({
  guestName: z.string().trim().min(1, "Name is required.").max(80),
  guestPhone: phoneSchema,
  guests: z.coerce.number().int().min(1).max(25).default(2),
  seatingPreference: z.string().trim().max(80).default("First Available"),
  notes: z.string().trim().max(300).optional().nullable(),
});

export const reservationCreateSchema = z
  .object({
    guestName: z.string().trim().min(1, "Name is required.").max(80),
    guestPhone: phoneSchema,
    guestEmail: z.string().trim().email("Invalid email.").max(120).optional().nullable().or(z.literal("")),
    date: z.string().trim().min(8, "Date is required.").max(20),
    timeSlot: z.string().trim().min(1, "Time slot is required.").max(30),
    guests: z.coerce.number().int().min(1).max(30).default(2),
    seatingPreference: z.string().trim().max(80).default("Main Dining Room"),
    occasion: z.string().trim().max(120).optional().nullable(),
    message: z.string().trim().max(400).optional().nullable(),
    status: z.string().trim().max(30).optional(),
  })
  .refine((data) => data.date >= getTodayIstDate(), {
    message: "Please select today or a future date.",
    path: ["date"],
  });

export const foodOrderCreateSchema = z.object({
  customerName: z.string().trim().min(1, "Name is required.").max(80),
  customerPhone: phoneSchema,
  fulfillmentType: z.enum(["PICKUP", "DELIVERY"]).default("PICKUP"),
  deliveryAddress: z.string().trim().max(300).optional().nullable(),
  scheduledTime: z.string().trim().max(40).default("ASAP"),
  notes: z.string().trim().max(300).optional().nullable(),
  items: z
    .array(
      z.object({
        menuItemId: z.string().trim().optional().nullable(),
        name: z.string().trim().max(120).optional(),
        unitPrice: z.coerce.number().min(0).max(100000).optional(),
        quantity: z.coerce.number().int().min(1).max(20),
      })
    )
    .min(1, "Your order bag is empty.")
    .max(50),
});

export const ticketOrderCreateSchema = z.object({
  eventId: z.string().trim().min(1, "Event is required."),
  tierId: z.string().trim().min(1, "Ticket tier is required."),
  guestName: z.string().trim().min(1, "Name is required.").max(80),
  guestEmail: z.string().trim().email("Valid email is required.").max(120),
  guestPhone: phoneSchema,
  quantity: z.coerce.number().int().min(1).max(10).default(1),
  paymentMode: z
    .enum(["DEMO_INSTANT", "PAY_AT_VENUE", "RAZORPAY", "STRIPE"])
    .default("DEMO_INSTANT"),
  notes: z.string().trim().max(300).optional().nullable(),
});
