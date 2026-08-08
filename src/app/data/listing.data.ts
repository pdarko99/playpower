export interface Photo {
  id: number;
  url: string;
  category: string;
  title: string;
  description?: string;
}

export interface Amenity {
  icon: string;
  label: string;
}

export interface Review {
  id: number;
  name: string;
  avatar: string;
  date: string;
  yearsOnAirbnb: string;
  rating: number;
  text: string;
}

export interface CoHost {
  name: string;
  avatar?: string;   // photo url
  initial?: string;  // fallback letter avatar
  color?: string;    // background for letter avatar
}

export interface HostFact {
  icon: string;
  text: string;
}

export interface Host {
  name: string;
  avatar: string;
  isSuperhost: boolean;
  yearsHosting: number;
  reviewCount: number;
  rating: number;
  verified: boolean;
  facts: HostFact[];
  coHosts: CoHost[];
}

export interface RatingCategory {
  label: string;
  score: number;
}

export interface NearbyStay {
  image: string;
  title: string;
  price: number;
  rating: number;
}

export interface ListingData {
  title: string;
  subtitle: string;
  location: string;
  propertyType: string;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  pricePerNight: number;
  cleaningFee: number;
  serviceFee: number;
  overallRating: number;
  reviewCount: number;
  description: string;
  photos: Photo[];
  amenities: Amenity[];
  reviews: Review[];
  host: Host;
  ratingCategories: RatingCategory[];
  highlights: { icon: string; title: string; description: string }[];
  neighbourhood: string;
  nearby: NearbyStay[];
}

export const LISTING_DATA: ListingData = {
  title: 'Romantic Jacuzzi 1BHK Candolim | Mirashya UG10',
  subtitle: 'Entire serviced apartment in Candolim, India',
  location: 'Candolim, Goa, India',
  propertyType: 'Entire serviced apartment',
  guests: 3,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,
  pricePerNight: 4571,
  cleaningFee: 1143,
  serviceFee: 3226,
  overallRating: 4.95,
  reviewCount: 19,
  description: `This is a beautiful 1BHK serviced apartment in the heart of Candolim, Goa. The apartment features a private jacuzzi, a fully equipped kitchen, and a comfortable living area. It is perfect for couples looking for a romantic getaway.

The apartment is located in the Mirashya complex, which offers a swimming pool, gym, and 24/7 security. The beach is just a 5-minute walk away, and there are plenty of restaurants and shops nearby.

The space
The apartment features a spacious living room with a comfortable sofa, a smart TV, and air conditioning. The bedroom has a king-size bed with premium linens and a private jacuzzi. The kitchen is fully equipped with a refrigerator, microwave, and cooking essentials.`,

  photos: [
    { id: 1, url: 'images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg', category: 'Living room', title: 'Living room 1' },
    { id: 2, url: 'images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg', category: 'Living room', title: 'Living room 2' },
    { id: 3, url: 'images/9be71047-fc52-438a-9270-75cb470f6752.jpeg', category: 'Bathroom', title: 'Bathroom 1' },
    { id: 4, url: 'images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg', category: 'Bedroom', title: 'Bedroom 1' },
    { id: 5, url: 'images/c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg', category: 'Exterior', title: 'Exterior 1' },
    { id: 6, url: 'images/a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg', category: 'Living room', title: 'Living room 3' },
    { id: 7, url: 'images/56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg', category: 'Kitchen', title: 'Kitchen 1' },
    { id: 8, url: 'images/97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg', category: 'Bathroom', title: 'Bathroom 2' },
    { id: 9, url: 'images/9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg', category: 'Gym', title: 'Gym 1' },
    { id: 10, url: 'images/23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg', category: 'Exterior', title: 'Exterior 2' },
    { id: 11, url: 'images/fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg', category: 'Pool', title: 'Pool 1' },
    { id: 12, url: 'images/70325367-cbae-4993-b560-18cd3f6edd53.jpeg', category: 'Living room', title: 'Living room 4' },
    { id: 13, url: 'images/a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg', category: 'Living room', title: 'Living room 5' },
    { id: 14, url: 'images/f1da1c3d-0d10-481e-9b63-c71f9073f30b.jpeg', category: 'Living room', title: 'Living room 6' },
    { id: 15, url: 'images/f6de1663-4e9c-4414-b63b-29a154a92ee1.jpeg', category: 'Pool', title: 'Pool 2' },
    { id: 16, url: 'images/34529829-a971-44d3-ac2f-90ea3678a34d.jpeg', category: 'Living room', title: 'Living room 7' },
    { id: 17, url: 'images/153aa732-4935-48b8-a6fe-b469b6af5efc.jpeg', category: 'Living room', title: 'Living room 8' },
    { id: 18, url: 'images/3c6e6809-1bb1-47a6-8e24-aff593e1c28f.jpeg', category: 'Living room', title: 'Living room 9' },
    { id: 19, url: 'images/ddc853d7-e658-405c-bedc-8f31106c447e.jpeg', category: 'Kitchen', title: 'Kitchen 2' },
    { id: 20, url: 'images/1c827136-4a85-4fe0-8e69-3fd8ea19bb17.jpeg', category: 'Living room', title: 'Living room 10' },
    { id: 21, url: 'images/0622ab42-b851-4d55-9d9f-df3143bc5909.jpeg', category: 'Bedroom', title: 'Bedroom 2' },
    { id: 22, url: 'images/a74e3c0b-3188-4442-9146-1cd4d6ea45df.jpeg', category: 'Bedroom', title: 'Bedroom 3' },
    { id: 23, url: 'images/48a8ffbc-fbf7-4f84-bc29-ee400da3f08b.jpeg', category: 'Bedroom', title: 'Bedroom 4' },
    { id: 24, url: 'images/3cf31697-f3f3-4c60-82c4-029acb119ae4.jpeg', category: 'Bedroom', title: 'Bedroom 5' },
    { id: 25, url: 'images/246bd88d-4dd6-4117-a401-02a36ebfcf16.jpeg', category: 'Gym', title: 'Gym 2' },
    { id: 26, url: 'images/4fede77d-7a71-446f-89e3-263af937f3fa.jpeg', category: 'Gym', title: 'Gym 3' },
    { id: 27, url: 'images/79f59adb-5a5f-4d6c-8109-1f01f4ca0d03.jpeg', category: 'Gym', title: 'Gym 4' },
    { id: 28, url: 'images/f19d8c0a-1d88-42a4-9218-686d4f0db7e4.jpeg', category: 'Gym', title: 'Gym 5' },
    { id: 29, url: 'images/5adfdf3e-d497-4efc-ab8c-fc559dab311e.jpeg', category: 'Exterior', title: 'Exterior 3' },
    { id: 30, url: 'images/608748cd-6ee7-4a71-88a2-ba79d3ddba5a.jpeg', category: 'Exterior', title: 'Exterior 4' },
    { id: 31, url: 'images/5b856fde-a393-41bf-b373-c9d02e64221f.jpeg', category: 'Exterior', title: 'Exterior 5' },
    { id: 32, url: 'images/42befad7-fb29-473d-91db-b03e7a544d1d.jpeg', category: 'Exterior', title: 'Exterior 6' },
    { id: 33, url: 'images/929545d3-e241-46c0-8a70-c24531ce7b54.jpeg', category: 'Pool', title: 'Pool 3' },
    { id: 34, url: 'images/8eb65a8b-e795-4870-b141-6f63b1be24ae.jpeg', category: 'Pool', title: 'Pool 4' },
    { id: 35, url: 'images/dc01fd46-b119-48d3-a43b-f6c093e26eca.jpeg', category: 'Living room', title: 'Living room 11' },
    { id: 36, url: 'images/fe37b80e-da8a-4225-b27b-dfbb5d763c01.jpeg', category: 'Kitchen', title: 'Kitchen 3' },
    { id: 37, url: 'images/3c90338e-86b4-423f-aae1-279e0ccc3a18.jpeg', category: 'Living room', title: 'Living room 12' },
    { id: 38, url: 'images/862d936c-0f34-4e50-af87-b519e2781d19.jpeg', category: 'Living room', title: 'Living room 13' },
    { id: 39, url: 'images/79addceb-8c2d-419b-80ff-e29af426a94c.jpeg', category: 'Living room', title: 'Living room 14' },
    { id: 40, url: 'images/cc7a56bd-242c-498a-9aef-0cffac619e54.jpeg', category: 'Living room', title: 'Living room 15' },
    { id: 41, url: 'images/9642a60d-e9de-4e1a-89c2-9ebd230f4a74.jpeg', category: 'Bathroom', title: 'Bathroom 3' },
    { id: 42, url: 'images/30ad93b2-293f-494d-b645-626303c6cb93.jpeg', category: 'Living room', title: 'Living room 16' },
    { id: 43, url: 'images/b6599f26-d65c-4df0-baf2-ef18c82a86a3.jpeg', category: 'Living room', title: 'Living room 17' },
  ],

  amenities: [
    { icon: 'wifi', label: 'Wifi' },
    { icon: 'tv', label: 'TV' },
    { icon: 'kitchen', label: 'Kitchen' },
    { icon: 'washer', label: 'Washing machine' },
    { icon: 'ac', label: 'Air conditioning' },
    { icon: 'parking', label: 'Free parking on premises' },
    { icon: 'pool', label: 'Shared pool' },
    { icon: 'hot_tub', label: 'Private hot tub' },
    { icon: 'elevator', label: 'Elevator' },
    { icon: 'gym', label: 'Gym' },
    { icon: 'iron', label: 'Iron' },
    { icon: 'hair_dryer', label: 'Hair dryer' },
    { icon: 'first_aid', label: 'First aid kit' },
    { icon: 'fire_extinguisher', label: 'Fire extinguisher' },
    { icon: 'essentials', label: 'Essentials' },
    { icon: 'hangers', label: 'Hangers' },
  ],

  reviews: [
    {
      id: 1,
      name: 'Rahul',
      avatar: 'images/avatars/rev1.jpeg',
      date: 'March 2025',
      yearsOnAirbnb: '2 years on Airbnb',
      rating: 5,
      text: 'Amazing place! The jacuzzi was the highlight of our stay. The apartment is well-maintained and very clean. The location is perfect - close to the beach and restaurants. Highly recommend!'
    },
    {
      id: 2,
      name: 'Priya',
      avatar: 'images/avatars/rev2.jpeg',
      date: 'February 2025',
      yearsOnAirbnb: '4 years on Airbnb',
      rating: 5,
      text: 'We had a wonderful stay! The apartment is exactly as shown in the photos. The host was very responsive and helpful. The jacuzzi was amazing and the pool area was great too.'
    },
    {
      id: 3,
      name: 'Amit',
      avatar: 'images/avatars/rev3.jpeg',
      date: 'January 2025',
      yearsOnAirbnb: '1 year on Airbnb',
      rating: 5,
      text: 'Perfect place for a romantic getaway. The apartment is beautifully designed and well-equipped. The jacuzzi was a wonderful surprise. The location is great with easy access to the beach.'
    },
    {
      id: 4,
      name: 'Sarah',
      avatar: 'images/avatars/rev4.jpeg',
      date: 'December 2024',
      yearsOnAirbnb: '3 years on Airbnb',
      rating: 4,
      text: 'Great apartment with all the amenities you need. The pool area is lovely and the beach is just a short walk away. Would definitely come back!'
    },
    {
      id: 5,
      name: 'Michael',
      avatar: 'images/avatars/rev5.jpeg',
      date: 'November 2024',
      yearsOnAirbnb: '5 years on Airbnb',
      rating: 5,
      text: 'Excellent property! Everything was spotless and the host went above and beyond. The jacuzzi alone makes this place worth it. Will definitely return.'
    },
    {
      id: 6,
      name: 'Neha',
      avatar: 'images/avatars/co1.jpg',
      date: 'October 2024',
      yearsOnAirbnb: '2 years on Airbnb',
      rating: 5,
      text: 'Such a lovely apartment! We celebrated our anniversary here and it was perfect. The jacuzzi, the pool, the location - everything was wonderful.'
    },
  ],

  host: {
    name: 'Mirashya Homes',
    avatar: 'images/avatars/host.jpeg',
    isSuperhost: false,
    yearsHosting: 2,
    reviewCount: 1463,
    rating: 4.68,
    verified: true,
    facts: [
      { icon: 'balloon', text: 'Born in the 80s' },
      { icon: 'school', text: 'Where I went to school: NICMAR GOA' },
    ],
    coHosts: [
      { name: 'Sharath', avatar: 'images/avatars/co1.jpg' },
      { name: 'Aman Dev Pahwa', avatar: 'images/avatars/co2.jpg' },
      { name: 'Maria Karen Priyanka', avatar: 'images/avatars/co3.jpg' },
      { name: 'Simran', avatar: 'images/avatars/rev1.jpeg' },
      { name: 'Pallavi', avatar: 'images/avatars/rev2.jpeg' },
      { name: 'Sanyukta', avatar: 'images/avatars/rev3.jpeg' },
      { name: 'Shruti', initial: 'S', color: '#F6D8E4' },
      { name: 'Amisha', initial: 'A', color: '#D9E7FB' },
    ],
  },

  ratingCategories: [
    { label: 'Cleanliness', score: 4.9 },
    { label: 'Accuracy', score: 5.0 },
    { label: 'Check-in', score: 5.0 },
    { label: 'Communication', score: 5.0 },
    { label: 'Location', score: 4.8 },
    { label: 'Value', score: 4.8 },
  ],

  highlights: [
    { icon: 'patio', title: 'Outdoor entertainment', description: 'Enjoy the patio, pool and lounge area.' },
    { icon: 'ac', title: 'Designed for staying cool', description: 'Beat the heat with air conditioning throughout.' },
    { icon: 'self_checkin', title: 'Self check-in', description: 'Check yourself in with the lockbox.' },
  ],

  neighbourhood: 'Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.',

  nearby: [
    { image: 'images/similar/s1.jpeg', title: 'Beautiful Studio with a view to die for', price: 23600, rating: 4.91 },
    { image: 'images/similar/s2.jpeg', title: 'NAQAB - 1bhk with private pool', price: 42218, rating: 4.95 },
    { image: 'images/similar/s3.jpeg', title: 'Greentique Luxury Flat with plunge pool, Calangute', price: 44506, rating: 4.94 },
    { image: 'images/similar/s4.jpeg', title: 'The Tropical Studio | 5 mins to Beach', price: 22824, rating: 4.96 },
    { image: 'images/similar/s5.jpeg', title: 'Luxury Casa Bella 1BHK with plunge pool, Calangute', price: 39942, rating: 4.95 },
    { image: 'images/similar/s6.jpeg', title: 'Sea Breeze 1BHK near Candolim Beach', price: 31500, rating: 4.92 },
  ],
};
