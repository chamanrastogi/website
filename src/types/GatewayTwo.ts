
export interface GatewayTwo {
  id: number;
  title: string;
  description: string;
  project: string;
  review: string;
  exerience: string;
  image: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface GatewayTwoResponse {
  success: boolean;
  data: GatewayTwo;
}
