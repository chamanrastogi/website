
export interface GatewayOne {
  id: number;
  title: string;
  phone: string;
  description: string;
  image: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface GatewayOneResponse {
  success: boolean;
  data: GatewayOne;
}
