export interface BlogCategory {
  id: number;
  blog_category: string;
  slug:string;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: number;
  blogcat_id: number;
  post_title: string;
  post_slug: string;
  image: string | null;
  image_url: string | null;
  long_descp: string;
  created_at: string;
  updated_at: string;
  blog_category: BlogCategory;
}

export interface BlogPostResponse {
  success: boolean;
  data: BlogPost[];
}

export interface SingleBlogPostResponse {
  success: boolean;
  data: BlogPost;
}

export interface BlogCategoryResponse {
  success: boolean;
  data: BlogCategory[];
}
