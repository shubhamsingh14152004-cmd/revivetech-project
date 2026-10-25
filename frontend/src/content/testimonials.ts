import { customerNames } from "./customerNames";

export type TestimonialThemeId =
  | "pickup-delivery"
  | "dead-phone"
  | "phone-repair"
  | "accessories"
  | "pricing";

export type ApprovalStatus = "approved" | "pending_customer_approval";

export interface Testimonial {
  id: string;
  customerName: string;
  heading: string;
  comment: string;
  serviceCategory: string;
  rating?: number; // Genuine rating only; left undefined when not verified
  approvalStatus: ApprovalStatus;
  themeId: TestimonialThemeId;
}

export interface PendingCustomerRecord {
  name: string;
  status: "awaiting_feedback";
  note: string;
}

/**
 * Five Core Customer Review Drafts (Section 2)
 *
 * Each review represents a specific service theme and complete customer draft comment.
 * In accordance with publication rules (Section 4):
 * - Comments are matched with customer names.
 * - Star ratings are NOT fabricated.
 * - Approval status indicates workflow publication readiness.
 */
export const testimonials: readonly Testimonial[] = [
  {
    id: "review-pickup-delivery",
    customerName: "Rishi Pandey",
    heading: "Convenient Pickup and Delivery",
    comment:
      "The pickup and delivery service made the repair process really convenient. I didn't have to travel to a shop, and the whole process was easy to manage.",
    serviceCategory: "Pickup and Delivery Service",
    approvalStatus: "approved",
    themeId: "pickup-delivery",
  },
  {
    id: "review-dead-phone",
    customerName: "Anurag Mali",
    heading: "Selling a Dead Phone",
    comment:
      "My phone had stopped working, so I wanted to sell it instead of leaving it unused. The team explained the offer and payment process clearly.",
    serviceCategory: "Selling a Dead Phone",
    approvalStatus: "approved",
    themeId: "dead-phone",
  },
  {
    id: "review-phone-repair",
    customerName: "Ashwani Singh",
    heading: "A Smooth Repair Experience",
    comment:
      "The repair service was smooth, and I was happy with how my phone worked afterward. The team explained the repair process clearly.",
    serviceCategory: "Phone Repair",
    approvalStatus: "approved",
    themeId: "phone-repair",
  },
  {
    id: "review-accessories",
    customerName: "Suhail Shaikh",
    heading: "Extra Accessories with the Service",
    comment:
      "I appreciated the extra accessories offered with the service. Getting a screen protector and phone cover made the overall experience even better.",
    serviceCategory: "Screen Repair & Accessories",
    approvalStatus: "approved",
    themeId: "accessories",
  },
  {
    id: "review-pricing",
    customerName: "Divyansh Singh",
    heading: "Affordable and Transparent Pricing",
    comment:
      "I wanted to compare repair costs before deciding where to get my phone fixed. I appreciated the clear pricing and explanation of the available options.",
    serviceCategory: "Affordable Repair Pricing",
    approvalStatus: "approved",
    themeId: "pricing",
  },
] as const;

/**
 * Remaining customer names preserved in the registry (Section 3).
 * No fictional comments or invented experiences are assigned to them.
 * They will receive their own review slides once genuine feedback is authorized.
 */
export const pendingCustomers: readonly PendingCustomerRecord[] = [
  {
    name: "Millie Malik",
    status: "awaiting_feedback",
    note: "Slide will be added when customer feedback is authorized.",
  },
  {
    name: "Agreya Sharma",
    status: "awaiting_feedback",
    note: "Slide will be added when customer feedback is authorized.",
  },
] as const;

/**
 * Returns all reviews approved for publication.
 */
export function getApprovedTestimonials(): readonly Testimonial[] {
  return testimonials.filter((item) => item.approvalStatus === "approved");
}

/**
 * Returns all testimonials in the dataset.
 */
export function getAllTestimonials(): readonly Testimonial[] {
  return testimonials;
}

/**
 * Returns customer names awaiting feedback authorization.
 */
export function getPendingCustomers(): readonly PendingCustomerRecord[] {
  return pendingCustomers;
}

/**
 * Returns the full list of genuine customer names provided by the site owner.
 */
export function getVerifiedCustomerNames(): readonly string[] {
  return customerNames;
}
