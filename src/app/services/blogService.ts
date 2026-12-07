

import { BlogPostResponse,SingleBlogPostResponse,BlogCategoryResponse } from "@/types/Blog";
import { apiFetch } from "./api";

// Get all blogs
export async function getBlogs(): Promise<BlogPostResponse> {
  return await apiFetch<BlogPostResponse>("/blogs");
}

// Get single blog
export async function getBlog(post_slug: number | string): Promise<SingleBlogPostResponse> {
  return await apiFetch<SingleBlogPostResponse>(`/blog/${post_slug}`);
}

// Get all blog categories
export async function getBlogCategories(): Promise<BlogCategoryResponse> {
  return await apiFetch<BlogCategoryResponse>("/blogcategory");
}


