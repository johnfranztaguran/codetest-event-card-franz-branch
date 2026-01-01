import { staticCategories } from '../utils/constants';

const getPriceRangeDisplay = (min, max, currency = 'AUD') => {
  if (min === max) {
    return `$${min} ${currency}`;
  }
  return `$${min} - $${max} ${currency}`;
};

export const formatPrice = (priceData, source) => {
  switch (source) {
    case 'foursquare':
      return {
        value: priceData,
        display: `$${priceData}`,
        currency: priceData?.currency || 'AUD',
        currencySymbol: '$',
      };

    case 'ticketmaster':
      return {
        value: getPriceRangeDisplay(priceData?.min, priceData?.max, priceData?.currency),
        min: priceData?.min || 0,
        max: priceData?.max || 0,
        currency: priceData?.currency || 'AUD',
        display: getPriceRangeDisplay(priceData?.min, priceData?.max, priceData?.currency),
        currencySymbol: '$',
      };

    case 'yelp':
      return {
        value: priceData,
        display: '$0',
        currency: 'AUD',
        currencySymbol: '$',
      };

    default:
      return {
        value: 'Unknown',
        display: 'Price not available',
        currency: 'AUD',
        currencySymbol: '$',
      };
  }
};

export const formatDate = (date, format = 'short') => {
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }

  const options = {
    short: {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    },
    long: {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    },
    time: {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    },
  };

  return dateObj.toLocaleDateString('en-AU', options[format] || options.short);
};

export const setCommonCategory = (param) => {
  let stringVal = 'General';
  staticCategories.forEach(category => {
    if (category?.categories.includes(String(param))) {
      stringVal = category.name;
      return category.name;
    }
  });
  return stringVal;
};

export const groupCategoryEvents = (events) => {
  return events.reduce((acc, ev) => {
    const key = ev.category || 'General';
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(ev);
    return acc;
  }, {});
};

export const categories = (param) => {
  return Object.keys(param);
};

export const sortListEventsByCategory = (categoryNames, eventsByCategory) => {
  if (!Array.isArray(categoryNames) || !eventsByCategory || typeof eventsByCategory !== 'object') {
    return [];
  }

  const combinedEvents = [];
  for (const categoryName of categoryNames) {
    const eventsForCategory = eventsByCategory[categoryName];
    if (Array.isArray(eventsForCategory) && eventsForCategory.length > 0) {
      combinedEvents.push(...eventsForCategory);
    }
  }
  return combinedEvents;
};
