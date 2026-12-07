import type { GatewayOneResponse } from "@/types/GatewayOne";
import { apiFetch } from "./api";


// Get all slider
export async function getGetwayOne(): Promise<GatewayOneResponse> {
  return await apiFetch<GatewayOneResponse>("/getwayone");
}
