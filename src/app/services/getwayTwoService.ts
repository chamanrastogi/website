import type { GatewayTwoResponse } from "@/types/GatewayTwo";
import { apiFetch } from "./api";


// Get all slider
export async function getGetwayTwo(): Promise<GatewayTwoResponse> {
  return await apiFetch<GatewayTwoResponse>("/getwayone");
}
