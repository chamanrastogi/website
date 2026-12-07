
export interface Testimonial {
  id: number;
  name: string;
  position: string;
  message: string;
  created_at: string;
  updated_at: string;
}

export interface TestimonialResponse {
  success: boolean;
  data: Testimonial[];
}
