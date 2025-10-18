// Dummy listings data with coordinates

export interface Listing {
  id: string
  title: string
  description: string
  price: number
  type: "apartment" | "room" | "studio"
  bedrooms: number
  bathrooms: number
  images: string[]
  location: {
    city: string
    neighborhood: string
    latitude: number
    longitude: number
  }
  amenities: string[]
  ownerId: string
  ownerName: string
  createdAt: string
}

// Dummy listings for UAE cities
export const dummyListings: Listing[] = [
  {
    id: "1",
    title: "Modern 2BR Apartment near UAE University",
    description:
      "Spacious 2-bedroom apartment perfect for students. Walking distance to campus, fully furnished with modern amenities.",
    price: 3000,
    type: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    images: ["/modern-apartment-living-room.png", "/modern-bedroom.png", "/modern-kitchen.png"],
    location: {
      city: "Al Ain",
      neighborhood: "Al Jimi",
      latitude: 24.2075,
      longitude: 55.7447,
    },
    amenities: ["WiFi", "AC", "Parking", "Gym", "Pool"],
    ownerId: "1",
    ownerName: "Ahmed Al Mansouri",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Cozy Studio in Sharjah",
    description: "Affordable studio apartment near American University of Sharjah. Perfect for a single student.",
    price: 1800,
    type: "studio",
    bedrooms: 1,
    bathrooms: 1,
    images: ["/cozy-studio-apartment.png", "/small-kitchen.png"],
    location: {
      city: "Sharjah",
      neighborhood: "University City",
      latitude: 25.314,
      longitude: 55.4885,
    },
    amenities: ["WiFi", "AC", "Furnished"],
    ownerId: "2",
    ownerName: "Fatima Hassan",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Shared Room in Dubai Marina",
    description: "Looking for a roommate to share a spacious room in Dubai Marina. Great location with metro access.",
    price: 2200,
    type: "room",
    bedrooms: 1,
    bathrooms: 1,
    images: ["/shared-bedroom.jpg", "/dubai-marina-view.jpg"],
    location: {
      city: "Dubai",
      neighborhood: "Dubai Marina",
      latitude: 25.0805,
      longitude: 55.1403,
    },
    amenities: ["WiFi", "AC", "Metro Access", "Gym", "Pool", "Security"],
    ownerId: "3",
    ownerName: "Omar Abdullah",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "3BR Apartment for Students - Abu Dhabi",
    description: "Large 3-bedroom apartment perfect for 3 students. Near Khalifa University, fully equipped kitchen.",
    price: 4500,
    type: "apartment",
    bedrooms: 3,
    bathrooms: 2,
    images: ["/spacious-apartment.png", "/modern-living-room.png", "/equipped-kitchen.jpg"],
    location: {
      city: "Abu Dhabi",
      neighborhood: "Al Reem Island",
      latitude: 24.498,
      longitude: 54.3943,
    },
    amenities: ["WiFi", "AC", "Parking", "Gym", "Pool", "Security", "Balcony"],
    ownerId: "4",
    ownerName: "Sara Mohammed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Budget-Friendly Room in Ajman",
    description: "Affordable room for students on a budget. Quiet neighborhood, good transport links.",
    price: 1500,
    type: "room",
    bedrooms: 1,
    bathrooms: 1,
    images: ["/simple-bedroom.jpg", "/basic-apartment.jpg"],
    location: {
      city: "Ajman",
      neighborhood: "Al Nuaimiya",
      latitude: 25.4052,
      longitude: 55.5136,
    },
    amenities: ["WiFi", "AC", "Furnished"],
    ownerId: "1",
    ownerName: "Ahmed Al Mansouri",
    createdAt: new Date().toISOString(),
  },
]

const LISTINGS_KEY = "unimate_listings"

export const listingsService = {
  // Initialize listings
  initializeListings: () => {
    if (typeof window === "undefined") return
    const existing = localStorage.getItem(LISTINGS_KEY)
    if (!existing) {
      localStorage.setItem(LISTINGS_KEY, JSON.stringify(dummyListings))
    }
  },

  // Get all listings
  getAllListings: (): Listing[] => {
    if (typeof window === "undefined") return dummyListings
    listingsService.initializeListings()
    return JSON.parse(localStorage.getItem(LISTINGS_KEY) || JSON.stringify(dummyListings))
  },

  // Add new listing
  addListing: (listing: Omit<Listing, "id" | "createdAt">): Listing => {
    const listings = listingsService.getAllListings()
    const newListing: Listing = {
      ...listing,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    listings.push(newListing)
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings))
    return newListing
  },

  // Delete listing
  deleteListing: (id: string): void => {
    const listings = listingsService.getAllListings()
    const filtered = listings.filter((l) => l.id !== id)
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(filtered))
  },
}
