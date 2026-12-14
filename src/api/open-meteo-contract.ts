export interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface GeocodingResponse {
  results?: GeoResult[];
}

export interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}
