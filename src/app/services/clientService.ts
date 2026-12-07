import type { TestimonialResponse } from "@/types/Testimonial";
import { apiFetch } from "./api";


// Get all testimon
export async function getTestimonials(): Promise<TestimonialResponse> {
  return await apiFetch<TestimonialResponse>("/testimonials");
}
