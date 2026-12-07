
import { Service, ServiceResponse,SingleServiceResponse } from "@/types/Service";
import { apiFetch } from "./api";

// Get all services
export async function getServices(): Promise<ServiceResponse> {
  return await apiFetch<ServiceResponse>("/services");
}

// Get single service
export async function getService(slug: number | string): Promise<SingleServiceResponse> {
  return await apiFetch<SingleServiceResponse>(`/service/${slug}`);
}

