// Sample listings data: Nigerian Universities accommodation
var defaultListings = [
  // Benue State
  {
    id: 'bnu1',
    type: 'rental',
    title: 'Student Hostel near Benue State University',
    price: 45000,
    location: 'Makurdi, Benue',
    shortDescription: 'Comfortable hostel accommodation for students.',
    fullDescription: 'Secure student hostel with Wi-Fi, water, and electricity included. Located 5 minutes from Benue State University campus.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Wi-Fi', 'Water supply', 'Electricity', 'Security']
  },
  {
    id: 'bnu2',
    type: 'room',
    title: 'Room in shared flat near BSU',
    price: 35000,
    location: 'Makurdi, Benue',
    shortDescription: 'Shared apartment close to campus.',
    fullDescription: 'Furnished room in 3-bedroom flat, 10-minute walk to Benue State University.',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Two female students, friendly environment.',
    amenities: ['Shared kitchen', 'Parking', 'Generator backup']
  },
  {
    id: 'bnu3',
    type: 'rental',
    title: 'Apartment near University of Calabar, Calabar Campus',
    price: 50000,
    location: 'Calabar, Cross River',
    shortDescription: 'Modern apartment for postgraduates.',
    fullDescription: 'Self-contained apartment with kitchen, bathroom, and living space. Close to academic facilities.',
    images: [
      'https://images.unsplash.com/photo-1560449645-9e1d6a28f3a6?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Self-contained', 'Parking', 'Wi-Fi']
  },
  {
    id: 'bnu4',
    type: 'room',
    title: 'Room in hostel near Joseph Sarwuan Tarka University',
    price: 30000,
    location: 'Makurdi, Benue',
    shortDescription: 'Budget-friendly hostel room.',
    fullDescription: 'Basic but clean room in student hostel. Close to Joseph Sarwuan Tarka University.',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Multiple roommates, shared facilities.',
    amenities: ['Shared bathroom', 'Common area', 'Security']
  },

  // Nasarawa State
  {
    id: 'nas1',
    type: 'rental',
    title: 'Flat near Nasarawa State University',
    price: 40000,
    location: 'Keffi, Nasarawa',
    shortDescription: 'Comfortable accommodation for students.',
    fullDescription: 'Two-bedroom flat near Nasarawa State University Keffi campus. Includes utilities.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Utilities included', 'Generator', 'Water supply']
  },
  {
    id: 'nas2',
    type: 'room',
    title: 'Single room in shared compound',
    price: 32000,
    location: 'Keffi, Nasarawa',
    shortDescription: 'Room with shared facilities.',
    fullDescription: 'Private room in compound with shared kitchen and common area. 15-minute walk to NSUK.',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Quiet, respectful tenants.',
    amenities: ['Shared kitchen', 'Parking', 'Laundry']
  },
  {
    id: 'nas3',
    type: 'rental',
    title: 'Modern apartment near Nasarawa State Polytechnic',
    price: 55000,
    location: 'Keffi, Nasarawa',
    shortDescription: 'Fully furnished apartment.',
    fullDescription: 'Self-contained modern apartment close to Nasarawa State Polytechnic.',
    images: [
      'https://images.unsplash.com/photo-1560449645-9e1d6a28f3a6?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Self-contained', 'Wi-Fi', 'Air conditioning']
  },
  {
    id: 'nas4',
    type: 'room',
    title: 'Hostel room near Abubakar Tafawa Balewa University',
    price: 28000,
    location: 'Bauchi, Bauchi',
    shortDescription: 'Student hostel accommodation.',
    fullDescription: 'Budget room in secure student hostel near ATBU.',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Multiple students.',
    amenities: ['Security', 'Common area', 'Water supply']
  },

  // Abuja (FCT)
  {
    id: 'abj1',
    type: 'rental',
    title: 'Student accommodation near University of Abuja',
    price: 60000,
    location: 'Gwagwalada, Abuja',
    shortDescription: 'Secure student housing.',
    fullDescription: 'Comfortable apartment complex for students at University of Abuja. Secured compound with 24/7 security.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['24/7 Security', 'Wi-Fi', 'Generator', 'Water supply']
  },
  {
    id: 'abj2',
    type: 'room',
    title: 'Room in shared flat, Abuja',
    price: 38000,
    location: 'Gwagwalada, Abuja',
    shortDescription: 'Shared accommodation near UniAbuja.',
    fullDescription: 'Furnished room in flat close to University of Abuja main campus.',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Female students, quiet environment.',
    amenities: ['Shared kitchen', 'Laundry', 'Parking']
  },
  {
    id: 'abj3',
    type: 'rental',
    title: 'Apartment near American University of Nigeria',
    price: 75000,
    location: 'Yaba, Abuja',
    shortDescription: 'Premium accommodation for international students.',
    fullDescription: 'Modern self-contained apartment near American University of Nigeria. Ideal for expatriate and international students.',
    images: [
      'https://images.unsplash.com/photo-1560449645-9e1d6a28f3a6?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Self-contained', 'Air conditioning', 'Wi-Fi', 'Backup power']
  },
  {
    id: 'abj4',
    type: 'room',
    title: 'Room in hostel, Abuja',
    price: 32000,
    location: 'Gwagwalada, Abuja',
    shortDescription: 'Budget hostel room.',
    fullDescription: 'Shared hostel room with basic facilities near University of Abuja.',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Shared with 3-4 other students.',
    amenities: ['Shared facilities', 'Security', 'Common area']
  },

  // Plateau State
  {
    id: 'plat1',
    type: 'rental',
    title: 'Apartment near University of Jos',
    price: 48000,
    location: 'Jos, Plateau',
    shortDescription: 'Student-friendly accommodation.',
    fullDescription: 'Two-bedroom apartment close to University of Jos campus. Well-ventilated and secure.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Secure compound', 'Generator', 'Water supply', 'Parking']
  },
  {
    id: 'plat2',
    type: 'room',
    title: 'Room in shared flat, Jos',
    price: 36000,
    location: 'Jos, Plateau',
    shortDescription: 'Furnished room near UniJos.',
    fullDescription: 'Private room in friendly shared flat. 20-minute walk to University of Jos.',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Young professionals and students.',
    amenities: ['Shared kitchen', 'Wi-Fi', 'Parking']
  },
  {
    id: 'plat3',
    type: 'rental',
    title: 'Hostel near Plateau State University',
    price: 42000,
    location: 'Bokkos, Plateau',
    shortDescription: 'Student hostel accommodation.',
    fullDescription: 'Secure hostel facility for students at Plateau State University.',
    images: [
      'https://images.unsplash.com/photo-1560449645-9e1d6a28f3a6?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['24/7 Security', 'Generator', 'Laundry', 'Common area']
  },
  {
    id: 'plat4',
    type: 'room',
    title: 'Room in hostel, Plateau',
    price: 30000,
    location: 'Jos, Plateau',
    shortDescription: 'Budget hostel room.',
    fullDescription: 'Basic room in hostel near University of Jos.',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Shared accommodation.',
    amenities: ['Shared bathroom', 'Common area', 'Water supply']
  },

  // Kaduna State
  {
    id: 'kad1',
    type: 'rental',
    title: 'Apartment near Kaduna State University',
    price: 50000,
    location: 'Kaduna, Kaduna',
    shortDescription: 'Comfortable student housing.',
    fullDescription: 'Self-contained apartment close to Kaduna State University. Secure area with good access roads.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Self-contained', 'Generator', 'Water supply', 'Security']
  },
  {
    id: 'kad2',
    type: 'room',
    title: 'Room in shared compound, Kaduna',
    price: 34000,
    location: 'Kaduna, Kaduna',
    shortDescription: 'Shared accommodation.',
    fullDescription: 'Furnished room in compound with shared facilities. 15-minute commute to KASU.',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Friendly roommates, respectful environment.',
    amenities: ['Shared kitchen', 'Laundry', 'Parking']
  },
  {
    id: 'kad3',
    type: 'rental',
    title: 'Student hostel near Ahmadu Bello University, Zaria',
    price: 46000,
    location: 'Zaria, Kaduna',
    shortDescription: 'Hostel accommodation.',
    fullDescription: 'Secure student hostel close to ABU Zaria. Well-maintained facilities.',
    images: [
      'https://images.unsplash.com/photo-1560449645-9e1d6a28f3a6?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Security', 'Generator', 'Laundry', 'Dining hall']
  },
  {
    id: 'kad4',
    type: 'room',
    title: 'Room in hostel, Kaduna',
    price: 29000,
    location: 'Zaria, Kaduna',
    shortDescription: 'Budget hostel room.',
    fullDescription: 'Affordable room in student hostel near ABU.',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Multiple students per room.',
    amenities: ['Shared facilities', 'Common area', 'Water supply']
  },

  // Taraba State
  {
    id: 'tar1',
    type: 'rental',
    title: 'Apartment near Taraba State University',
    price: 42000,
    location: 'Jalingo, Taraba',
    shortDescription: 'Student accommodation.',
    fullDescription: 'Two-bedroom apartment near Taraba State University. Quiet area, secure compound.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Secure compound', 'Generator', 'Water supply']
  },
  {
    id: 'tar2',
    type: 'room',
    title: 'Room in shared flat, Taraba',
    price: 32000,
    location: 'Jalingo, Taraba',
    shortDescription: 'Shared accommodation.',
    fullDescription: 'Furnished room in flat near TASUTECH or Taraba State University.',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Responsible students.',
    amenities: ['Shared kitchen', 'Parking', 'Wi-Fi']
  },
  {
    id: 'tar3',
    type: 'rental',
    title: 'Hostel near Taraba State University of Technology',
    price: 40000,
    location: 'Jalingo, Taraba',
    shortDescription: 'Hostel facility.',
    fullDescription: 'Student hostel close to TASUTECH with basic facilities.',
    images: [
      'https://images.unsplash.com/photo-1560449645-9e1d6a28f3a6?w=1200&auto=format&fit=crop&q=60'
    ],
    amenities: ['Security', 'Generator', 'Common area', 'Laundry']
  },
  {
    id: 'tar4',
    type: 'room',
    title: 'Room in hostel, Taraba',
    price: 27000,
    location: 'Jalingo, Taraba',
    shortDescription: 'Budget hostel room.',
    fullDescription: 'Affordable room in student hostel.',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=60'
    ],
    roommateDetails: 'Shared with other students.',
    amenities: ['Shared facilities', 'Common area', 'Water supply']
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

