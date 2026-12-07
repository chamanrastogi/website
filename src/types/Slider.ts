export interface Slider {
  id: number;
  heading: string;
  description: string;
  link: string;
  image: string;
  status: string;
  image_url:string;
}

export interface SliderPagination {
  current_page: number;
  data: Slider[];
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}

export interface SliderResponse {
  success: boolean;
  data: SliderPagination;
}
export interface PaginationLink {
  url: string | null;
  label: string;
  page: number | null;
  active: boolean;
}