// this help transform the contents and property fields from different sources
// gets the most common and essential value

import { formatDate, formatPrice, setCommonCategory } from '../utils/helper';

export const transformFoursquare = (foursquareData: any) => {
  return foursquareData.results.map((data: any) => ({
    id: data.fsq_id,
    name: data.name,
    category: setCommonCategory(data.categories[0]?.name),
    description: data.description,
    subcategory: data.categories[0]?.name || 'General',
    source: 'foursquare',
    startDate: formatDate(data.event_date),
    endDate: formatDate(data.event_end_date),
    time: formatDate(data.event_date, 'time'),
    price: formatPrice(data.price, 'foursquare'),
    location: {
      address: data.location.formatted_address,
      city: data.location.locality,
      state: data.location.region,
      country: data.location.country,
      coordinates: {
        lat: data.geocodes.main.latitude,
        lng: data.geocodes.main.longitude,
      },
      venue: data.location?.name || '',
    },
    images: data.photos?.map((photo: any) => ({
      url: `${photo.prefix}${photo.width}x${photo.height}${photo.suffix}`,
      width: photo.width,
      height: photo.height,
    })) || [],
    rating: data.rating || 0,
    popularity: data.popularity,
    url: data.venue_url,
    timezone: data.timezone,
    distance: data.distance,
    favorite: false,
  }));
};

export const transformTicketmaster = (ticketmasterData: any) => {
  return ticketmasterData._embedded.events.map((event: any) => ({
    id: event.id,
    name: event.name,
    category: setCommonCategory(event.classifications[0]?.segment?.name),
    description: event.info,
    subcategory: event.classifications[0]?.genre?.name || 'General',
    source: 'ticketmaster',
    startDate: formatDate(event.dates.start.dateTime),
    endDate: formatDate(event.dates.end?.dateTime) || formatDate(event.dates.start.dateTime),
    time: formatDate(event.dates.start.dateTime, 'time'),
    price: formatPrice(event.priceRanges[0], 'ticketmaster'),
    location: {
      address: event._embedded.venues[0]?.address?.line1 || '',
      city: event._embedded.venues[0]?.city?.name || '',
      state: event._embedded.venues[0]?.state?.name || '',
      country: event._embedded.venues[0]?.country?.name || '',
      coordinates: {
        lat: parseFloat(event._embedded.venues[0]?.location?.latitude),
        lng: parseFloat(event._embedded.venues[0]?.location?.longitude),
      },
      venue: event._embedded.venues[0]?.name || '',
    },
    images: event.images?.map((img: any) => ({
      url: img.url,
      width: img.width,
      height: img.height,
    })) || [],
    rating: 0,
    popularity: null,
    url: event.url,
    timezone: event.dates.timezone,
    distance: null,
    favorite: false,
  }));
};

export const transformYelp = (yelpData: any) => {
  return yelpData.events.map((event: any) => ({
    id: event.id,
    name: event.name,
    category: setCommonCategory(event.category),
    description: event.description,
    subcategory: event.category,
    source: 'yelp',
    startDate: formatDate(event.time_start),
    endDate: formatDate(event.time_end),
    time: formatDate(event.time_end, 'time'),
    price: formatPrice(event.cost, 'yelp'),
    location: {
      address: event.location.display_address.join(', '),
      city: event.location.city,
      state: event.location.state,
      country: event.location.country,
      coordinates: null, // Yelp data doesn't include coordinates
    },
    images: event.image_url ? [{
      url: event.image_url,
      width: 400,
      height: 300,
    }] : [],
    rating: 0,
    popularity: event.interested_count,
    url: event.event_site_url,
    timezone: null,
    distance: null,
    favorite: false,
  }));
};
