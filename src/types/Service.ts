export interface Service {
  id: number;
  icon: string;
  category: string;
  service_name: string;
  service_desc: string;
  service_short: string;
  slug: string;
  image: string | null;
  image_url: string | null;
  status: boolean;
}

export interface ServicePaginationLink {
  url: string | null;
  label: string;
  page: number | null;
  active: boolean;
}

export interface ServicePagination {
  current_page: number;
  data: Service[];
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  links: ServicePaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}

export interface ServiceResponse {
  success: boolean;
  data: ServicePagination;
}
export interface SingleServiceResponse {
  success: boolean;
  data: Service;
}