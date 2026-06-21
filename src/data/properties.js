import apartment from "../assets/apartment.jpg";
import villa from "../assets/villa.jpg";
import commercial from "../assets/commercial.jpg";
import interior from "../assets/interior.jpg";
import bedroom from "../assets/bedroom.jpg";
import kitchen from "../assets/kitchen.jpg";

export const properties = [
  {
    id: 1,
    title: "Luxury Sky Residences",
    location: "Financial District, Hyderabad",
    price: "₹1.25 Cr",
    image: apartment,
    bedrooms: 3,
    bathrooms: 2,
    area: "1850 Sq.ft",
    type: "Apartment",
    gallery: [apartment, interior, bedroom, kitchen],
    description:
      "Premium apartment with modern interiors, spacious living areas, and world-class amenities.",
  },

  {
    id: 2,
    title: "Modern Family Villa",
    location: "Kokapet, Hyderabad",
    price: "₹2.85 Cr",
    image: villa,
    bedrooms: 4,
    bathrooms: 4,
    area: "3500 Sq.ft",
    type: "Villa",
    gallery: [villa, interior, bedroom, kitchen],
    description:
      "Luxury villa featuring contemporary architecture, private garden, and premium finishes.",
  },

  {
    id: 3,
    title: "Prime Business Tower",
    location: "Hitech City, Hyderabad",
    price: "₹5.50 Cr",
    image: commercial,
    bedrooms: "-",
    bathrooms: 4,
    area: "6000 Sq.ft",
    type: "Commercial",
    gallery: [commercial, interior],
    description:
      "Modern commercial office space in Hyderabad's prime business district.",
  },

  {
    id: 4,
    title: "Green Valley Apartments",
    location: "Gachibowli, Hyderabad",
    price: "₹98 Lakh",
    image: apartment,
    bedrooms: 2,
    bathrooms: 2,
    area: "1450 Sq.ft",
    type: "Apartment",
    gallery: [apartment, interior, bedroom],
    description:
      "Elegant apartment community with landscaped surroundings and modern amenities.",
  },

  {
    id: 5,
    title: "Elite Heights",
    location: "Madhapur, Hyderabad",
    price: "₹1.45 Cr",
    image: apartment,
    bedrooms: 3,
    bathrooms: 3,
    area: "2100 Sq.ft",
    type: "Apartment",
    gallery: [apartment, interior, kitchen],
    description:
      "High-rise luxury apartment with breathtaking city views and premium facilities.",
  },

  {
    id: 6,
    title: "Downtown Commercial Hub",
    location: "Madhapur, Hyderabad",
    price: "₹3.20 Cr",
    image: commercial,
    bedrooms: "-",
    bathrooms: 3,
    area: "4200 Sq.ft",
    type: "Commercial",
    gallery: [commercial, interior],
    description:
      "Premium office and retail spaces in a thriving commercial location.",
  },
];