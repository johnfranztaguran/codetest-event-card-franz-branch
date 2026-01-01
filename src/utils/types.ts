
type ImagePropTypes = {
  height: number;
  url: string;
  width: number
}

type CoordsPropTypes = {
  lat: number;
  lng: number;
}

type LocationPropTypes = {
  address: string;
  city: string;
  coordinates: CoordsPropTypes;
  country: string;
  state: string;
  venue: string;
}

type PricePropsType = {
  currency: string;
  currencySymbol: string;
  display: string;
  max?: number;
  min?: number;
  value: string;
}

export type EventPropsType = {
  category: string;
  description: string;
  distance: number;
  endDate: string;
  startDate: string;
  favorites: boolean;
  id: string;
  images: Array<ImagePropTypes>;
  location: LocationPropTypes;
  name: string;
  popularity: number;
  price: PricePropsType;
  rating: number;
  source: string;
  subcategory: string;
  time: string;
  timezone: string;
  url: string;
};
