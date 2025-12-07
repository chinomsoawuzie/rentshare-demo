// Sample listings data stored in a JS array for the demo
var defaultListings = [
  {
    id: 'r1',
    type: 'rental',
    title: 'Sunny 2BR Apartment',
    price: 1200,
    location: 'Downtown, Springfield',
    shortDescription: 'Bright two-bedroom apartment near parks and transit.',
    fullDescription: 'A spacious two-bedroom apartment with large windows, modern kitchen, and hardwood floors. Perfect for couples or small families. Close to shops and transit.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1598928506312-3b8d4e4b6c98?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Washer', 'Heating', 'Dishwasher', 'Wi-Fi']
  },
  {
    id: 'r2',
    type: 'rental',
    title: 'Cozy Studio Loft',
    price: 850,
    location: 'Old Town',
    shortDescription: 'Compact studio with natural light and street access.',
    fullDescription: 'Studio loft ideal for students or single tenants. Open plan living with kitchenette and private bathroom.',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Pets allowed', 'Heating']
  },
  {
    id: 'rm1',
    type: 'room',
    title: 'Spacious room in 3BR house',
    price: 550,
    location: 'Westside',
    shortDescription: 'Large furnished room, shared kitchen and living room.',
    fullDescription: 'Room in a friendly 3-bedroom house. Utilities included. Looking for tidy, respectful roommates.',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Two professionals in their 20s. Non-smokers.',
    amenities: ['Utilities included', 'Shared laundry']
  },
  {
    id: 'rm2',
    type: 'room',
    title: 'Private room near university',
    price: 420,
    location: 'University District',
    shortDescription: 'Quiet room with study desk and fast Wi‑Fi.',
    fullDescription: 'Private room in a house 10 minutes walk from campus. Bus nearby and grocery stores within walking distance.',
    images: [
      'https://images.unsplash.com/photo-1560449645-9e1d6a28f3a6?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'One grad student, friendly and quiet.',
    amenities: ['Wi-Fi', 'Street parking']
  }
];

// Load listings from localStorage if available, otherwise use defaults
(function(){
  try {
    var stored = localStorage.getItem('rentshareListings');
    window.listings = stored ? JSON.parse(stored) : defaultListings;
  } catch(e) {
    window.listings = defaultListings;
  }
})();
