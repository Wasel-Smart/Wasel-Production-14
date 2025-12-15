import { BadRequestError } from "../_shared/errors.ts";

// See: https://openchargemap.org/site/develop/api
const OCM_API_URL = "https://api.openchargemap.io/v3/poi/";
const OCM_API_KEY = Deno.env.get("OCM_API_KEY");

export class MapsService {

  /**
   * Fetches EV charging stations near a specified route or area.
   * @param lat - Latitude of the center point.
   * @param lng - Longitude of the center point.
   * @param distance - The radius in kilometers to search within.
   */
  async findChargingStations(lat: number, lng: number, distance: number) {
    if (!OCM_API_KEY) {
      console.error("Open Charge Map API key is not configured.");
      throw new Error("The charging station service is temporarily unavailable.");
    }

    const params = new URLSearchParams({
      output: "json",
      latitude: lat.toString(),
      longitude: lng.toString(),
      distance: distance.toString(),
      distanceunit: "km",
      maxresults: "50", // Limit results to prevent overwhelming the map
      key: OCM_API_KEY,
    });

    const response = await fetch(`${OCM_API_URL}?${params}`);

    if (!response.ok) {
      throw new Error("Failed to fetch data from charging station provider.");
    }

    const stations = await response.json();

    // We only need a subset of the data for our frontend
    return stations.map((station: any) => ({
      id: station.ID,
      title: station.AddressInfo.Title,
      address: `${station.AddressInfo.AddressLine1}, ${station.AddressInfo.Town}`,
      lat: station.AddressInfo.Latitude,
      lng: station.AddressInfo.Longitude,
      isFastCharger: station.Connections?.some((c: any) => c.Level?.IsFastCharge === true),
    }));
  }
}
