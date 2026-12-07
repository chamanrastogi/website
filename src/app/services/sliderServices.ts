import { Slider,SliderResponse } from "@/types/Slider";
import { apiFetch } from "./api";


// Get all slider
export async function getSliders(): Promise<SliderResponse> {
  return await apiFetch<SliderResponse>("/slider");
}
