import { Injectable } from '@angular/core';
import {
  ServiceCategory,
  ServiceProvider,
  Booking,
  Review
} from '../models/service-provider.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private categories: ServiceCategory[] = [
    {
      id: 'electrician',
      name: 'Electrician',
      icon: '⚡',
      description: 'Wiring, repairs, installations & more',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop'
    },
    {
      id: 'plumber',
      name: 'Plumber',
      icon: '🔧',
      description: 'Pipe fixing, leaks, bathroom fittings',
      image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop'
    },
    {
      id: 'carpenter',
      name: 'Carpenter',
      icon: '🪚',
      description: 'Furniture repair, woodwork, installations',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d0c2b?w=400&h=300&fit=crop'
    },
    {
      id: 'painter',
      name: 'Painter',
      icon: '🎨',
      description: 'Wall painting, texture, waterproofing',
      image: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400&h=300&fit=crop'
    },
    {
      id: 'ac-repair',
      name: 'AC Repair',
      icon: '❄️',
      description: 'AC servicing, gas refill, installation',
      image: 'https://images.unsplash.com/photo-1631545806609-d2e66e193330?w=400&h=300&fit=crop'
    },
    {
      id: 'cleaning',
      name: 'Cleaning',
      icon: '🧹',
      description: 'Deep cleaning, sanitization, pest control',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop'
    },
    {
      id: 'pest-control',
      name: 'Pest Control',
      icon: '🛡️',
      description: 'Termite, cockroach, mosquito treatment',
      image: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=400&h=300&fit=crop'
    },
    {
      id: 'appliance',
      name: 'Appliance Repair',
      icon: '🔌',
      description: 'Washing machine, fridge, microwave repair',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop'
    }
  ];

  private providers: ServiceProvider[] = [
    {
      id: 'p1',
      name: 'Rajesh Kumar',
      categoryId: 'electrician',
      categoryName: 'Electrician',
      rating: 4.8,
      reviewsCount: 234,
      priceRange: '₹200 - ₹2,000',
      image: 'avatars/rajesh.png',
      phone: '9876543210',
      experience: 12,
      location: 'Ahmedabad, Gujarat',
      description: 'Certified electrician with 12+ years of experience in residential and commercial electrical work. Specializing in wiring, switchboard installation, and fault detection.',
      available: true,
      servicesOffered: [
        { name: 'Switch/Socket Repair', price: 199, duration: '30 min' },
        { name: 'Fan Installation', price: 349, duration: '45 min' },
        { name: 'Wiring Repair', price: 499, duration: '1 hour' },
        { name: 'MCB/Fuse Repair', price: 299, duration: '30 min' },
        { name: 'Complete House Wiring', price: 1999, duration: '1 day' }
      ],
      reviews: [
        { id: 'r1', userName: 'Amit Shah', rating: 5, comment: 'Excellent work! Fixed all electrical issues in my house within 2 hours.', date: '2026-03-15' },
        { id: 'r2', userName: 'Priya Patel', rating: 4, comment: 'Good service, arrived on time. Slightly expensive but quality work.', date: '2026-03-10' },
        { id: 'r3', userName: 'Vikram Singh', rating: 5, comment: 'Very professional and knowledgeable. Highly recommended!', date: '2026-02-28' }
      ]
    },
    {
      id: 'p2',
      name: 'Suresh Mehta',
      categoryId: 'plumber',
      categoryName: 'Plumber',
      rating: 4.6,
      reviewsCount: 189,
      priceRange: '₹150 - ₹1,500',
      image: 'avatars/suresh.png',
      phone: '9876543211',
      experience: 8,
      location: 'Ahmedabad, Gujarat',
      description: 'Expert plumber specializing in bathroom fittings, pipe repairs, and water tank installations. Quick response time and affordable rates.',
      available: true,
      servicesOffered: [
        { name: 'Tap/Faucet Repair', price: 149, duration: '20 min' },
        { name: 'Pipe Leakage Fix', price: 349, duration: '45 min' },
        { name: 'Toilet Repair', price: 399, duration: '1 hour' },
        { name: 'Water Tank Installation', price: 1499, duration: '3 hours' },
        { name: 'Bathroom Fitting', price: 899, duration: '2 hours' }
      ],
      reviews: [
        { id: 'r4', userName: 'Neha Sharma', rating: 5, comment: 'Fixed a major leak in just 30 minutes. Lifesaver!', date: '2026-03-18' },
        { id: 'r5', userName: 'Rohit Joshi', rating: 4, comment: 'Decent work, but took longer than expected.', date: '2026-03-05' }
      ]
    },
    {
      id: 'p3',
      name: 'Manoj Carpenter',
      categoryId: 'carpenter',
      categoryName: 'Carpenter',
      rating: 4.9,
      reviewsCount: 312,
      priceRange: '₹300 - ₹5,000',
      image: 'avatars/manoj.png',
      phone: '9876543212',
      experience: 15,
      location: 'Ahmedabad, Gujarat',
      description: 'Master carpenter with expertise in custom furniture, modular kitchen installation, and all types of woodwork. Known for precision and creativity.',
      available: true,
      servicesOffered: [
        { name: 'Door Repair', price: 349, duration: '1 hour' },
        { name: 'Furniture Assembly', price: 499, duration: '2 hours' },
        { name: 'Cabinet Installation', price: 1499, duration: '4 hours' },
        { name: 'Custom Shelf Making', price: 2499, duration: '1 day' },
        { name: 'Modular Kitchen', price: 4999, duration: '3 days' }
      ],
      reviews: [
        { id: 'r6', userName: 'Kavita Reddy', rating: 5, comment: 'Built a beautiful bookshelf. Craftsmanship is top-notch!', date: '2026-03-12' },
        { id: 'r7', userName: 'Arjun Nair', rating: 5, comment: 'Best carpenter in the city. Very reasonable prices.', date: '2026-03-01' },
        { id: 'r8', userName: 'Sanjay Gupta', rating: 5, comment: 'Transformed my old furniture. Amazing work!', date: '2026-02-20' }
      ]
    },
    {
      id: 'p4',
      name: 'Deepak Painter',
      categoryId: 'painter',
      categoryName: 'Painter',
      rating: 4.5,
      reviewsCount: 156,
      priceRange: '₹500 - ₹10,000',
      image: 'avatars/deepak.png',
      phone: '9876543213',
      experience: 10,
      location: 'Ahmedabad, Gujarat',
      description: 'Professional painter offering interior and exterior painting, texture painting, and waterproofing solutions. Uses premium quality paints.',
      available: true,
      servicesOffered: [
        { name: 'Single Room Painting', price: 2499, duration: '1 day' },
        { name: 'Full House Painting (2BHK)', price: 8999, duration: '3 days' },
        { name: 'Texture Painting', price: 1499, duration: '4 hours' },
        { name: 'Waterproofing', price: 3999, duration: '1 day' },
        { name: 'Touch-Up Work', price: 499, duration: '2 hours' }
      ],
      reviews: [
        { id: 'r9', userName: 'Meera Bose', rating: 5, comment: 'My house looks brand new! Great color suggestions too.', date: '2026-03-14' },
        { id: 'r10', userName: 'Anil Kumar', rating: 4, comment: 'Good quality work. Clean and professional.', date: '2026-02-25' }
      ]
    },
    {
      id: 'p5',
      name: 'Vikram AC Services',
      categoryId: 'ac-repair',
      categoryName: 'AC Repair',
      rating: 4.7,
      reviewsCount: 278,
      priceRange: '₹400 - ₹3,000',
      image: 'avatars/vikram.png',
      phone: '9876543214',
      experience: 9,
      location: 'Ahmedabad, Gujarat',
      description: 'Specialized in all brands of AC servicing, repair, and installation. Certified technician with quick turnaround time.',
      available: true,
      servicesOffered: [
        { name: 'AC Regular Service', price: 449, duration: '1 hour' },
        { name: 'AC Gas Refill', price: 1499, duration: '1.5 hours' },
        { name: 'AC Installation', price: 1299, duration: '2 hours' },
        { name: 'AC Uninstallation', price: 799, duration: '1 hour' },
        { name: 'AC Deep Cleaning', price: 699, duration: '1.5 hours' }
      ],
      reviews: [
        { id: 'r11', userName: 'Pooja Verma', rating: 5, comment: 'AC cooling perfectly after servicing. Very satisfied!', date: '2026-03-16' },
        { id: 'r12', userName: 'Ravi Teja', rating: 4, comment: 'Good service but had to wait for parts.', date: '2026-03-08' }
      ]
    },
    {
      id: 'p6',
      name: 'SparkClean Services',
      categoryId: 'cleaning',
      categoryName: 'Cleaning',
      rating: 4.4,
      reviewsCount: 345,
      priceRange: '₹500 - ₹5,000',
      image: 'avatars/sparkclean.png',
      phone: '9876543215',
      experience: 6,
      location: 'Ahmedabad, Gujarat',
      description: 'Professional deep cleaning and sanitization services for homes and offices. Eco-friendly products used.',
      available: true,
      servicesOffered: [
        { name: 'Bathroom Deep Clean', price: 499, duration: '1.5 hours' },
        { name: 'Kitchen Deep Clean', price: 699, duration: '2 hours' },
        { name: 'Full House Deep Clean (2BHK)', price: 2999, duration: '5 hours' },
        { name: 'Sofa/Carpet Cleaning', price: 899, duration: '2 hours' },
        { name: 'Office Cleaning', price: 4999, duration: '1 day' }
      ],
      reviews: [
        { id: 'r13', userName: 'Shruti Kapoor', rating: 5, comment: 'House looks spotless! Worth every rupee.', date: '2026-03-17' },
        { id: 'r14', userName: 'Manish Agarwal', rating: 4, comment: 'Good cleaning but missed a few spots.', date: '2026-03-03' }
      ]
    },
    {
      id: 'p7',
      name: 'SafeHome Pest Control',
      categoryId: 'pest-control',
      categoryName: 'Pest Control',
      rating: 4.6,
      reviewsCount: 198,
      priceRange: '₹800 - ₹4,000',
      image: 'avatars/safehome.png',
      phone: '9876543216',
      experience: 11,
      location: 'Ahmedabad, Gujarat',
      description: 'Licensed pest control operator providing safe and effective treatments for all types of pests. Government-approved chemicals used.',
      available: true,
      servicesOffered: [
        { name: 'Cockroach Treatment', price: 799, duration: '1 hour' },
        { name: 'Termite Treatment', price: 2499, duration: '3 hours' },
        { name: 'Mosquito Fogging', price: 999, duration: '1 hour' },
        { name: 'Bed Bug Treatment', price: 1999, duration: '2 hours' },
        { name: 'Full House Treatment', price: 3999, duration: '4 hours' }
      ],
      reviews: [
        { id: 'r15', userName: 'Deepa Menon', rating: 5, comment: 'No more cockroaches! Treatment lasted for months.', date: '2026-03-11' },
        { id: 'r16', userName: 'Karthik Iyer', rating: 4, comment: 'Effective treatment. Slightly smelly chemicals though.', date: '2026-02-22' }
      ]
    },
    {
      id: 'p8',
      name: 'HomeFix Appliances',
      categoryId: 'appliance',
      categoryName: 'Appliance Repair',
      rating: 4.3,
      reviewsCount: 167,
      priceRange: '₹300 - ₹2,500',
      image: 'avatars/homefix.png',
      phone: '9876543217',
      experience: 7,
      location: 'Ahmedabad, Gujarat',
      description: 'Multi-brand appliance repair expert. Washing machine, refrigerator, microwave, and more. Genuine spare parts guaranteed.',
      available: true,
      servicesOffered: [
        { name: 'Washing Machine Repair', price: 499, duration: '1.5 hours' },
        { name: 'Refrigerator Repair', price: 599, duration: '1.5 hours' },
        { name: 'Microwave Repair', price: 399, duration: '1 hour' },
        { name: 'Water Purifier Service', price: 449, duration: '45 min' },
        { name: 'Geyser Repair', price: 349, duration: '45 min' }
      ],
      reviews: [
        { id: 'r17', userName: 'Suman Das', rating: 4, comment: 'Fixed my washing machine quickly. Fair pricing.', date: '2026-03-13' },
        { id: 'r18', userName: 'Lakshmi Rao', rating: 5, comment: 'Very knowledgeable technician. Explained the issue clearly.', date: '2026-02-28' }
      ]
    },
    {
      id: 'p9',
      name: 'Prakash Electricals',
      categoryId: 'electrician',
      categoryName: 'Electrician',
      rating: 4.4,
      reviewsCount: 145,
      priceRange: '₹150 - ₹1,800',
      image: 'avatars/prakash.png',
      phone: '9876543218',
      experience: 6,
      location: 'Gandhinagar, Gujarat',
      description: 'Affordable electrical services for residential needs. Quick response time and clean work.',
      available: true,
      servicesOffered: [
        { name: 'Bulb/Tube Light Fix', price: 149, duration: '15 min' },
        { name: 'Inverter Installation', price: 799, duration: '1.5 hours' },
        { name: 'Doorbell Installation', price: 249, duration: '30 min' },
        { name: 'Chandelier Installation', price: 599, duration: '1 hour' },
        { name: 'Electrical Inspection', price: 499, duration: '1 hour' }
      ],
      reviews: [
        { id: 'r19', userName: 'Rahul Desai', rating: 4, comment: 'Budget-friendly and reliable service.', date: '2026-03-09' },
        { id: 'r20', userName: 'Anita Bhatt', rating: 5, comment: 'Came within 30 minutes of booking. Fast work!', date: '2026-02-18' }
      ]
    },
    {
      id: 'p10',
      name: 'AquaFix Plumbing',
      categoryId: 'plumber',
      categoryName: 'Plumber',
      rating: 4.8,
      reviewsCount: 210,
      priceRange: '₹200 - ₹2,000',
      image: 'avatars/aquafix.png',
      phone: '9876543219',
      experience: 14,
      location: 'Ahmedabad, Gujarat',
      description: 'Senior plumbing expert with specialization in commercial and residential plumbing. 24/7 emergency service available.',
      available: true,
      servicesOffered: [
        { name: 'Emergency Leak Repair', price: 399, duration: '30 min' },
        { name: 'Drain Cleaning', price: 299, duration: '45 min' },
        { name: 'Geyser Installation', price: 599, duration: '1 hour' },
        { name: 'Pipeline Replacement', price: 1999, duration: '3 hours' },
        { name: 'Bathroom Renovation', price: 4999, duration: '2 days' }
      ],
      reviews: [
        { id: 'r21', userName: 'Sunil Tiwari', rating: 5, comment: 'Emergency service at midnight! True professional.', date: '2026-03-19' },
        { id: 'r22', userName: 'Geeta Pandey', rating: 5, comment: 'Best plumber we have ever hired. Highly skilled.', date: '2026-03-07' }
      ]
    },
    {
      id: 'p11',
      name: 'CoolBreeze AC',
      categoryId: 'ac-repair',
      categoryName: 'AC Repair',
      rating: 4.5,
      reviewsCount: 190,
      priceRange: '₹350 - ₹2,500',
      image: 'avatars/coolbreeze.png',
      phone: '9876543220',
      experience: 8,
      location: 'Surat, Gujarat',
      description: 'Expert AC technician handling all major brands — LG, Samsung, Daikin, Voltas, and more. AMC plans available.',
      available: false,
      servicesOffered: [
        { name: 'Window AC Service', price: 349, duration: '45 min' },
        { name: 'Split AC Service', price: 499, duration: '1 hour' },
        { name: 'AC Compressor Repair', price: 2499, duration: '2 hours' },
        { name: 'AC Remote Replacement', price: 399, duration: '15 min' },
        { name: 'Annual Maintenance (AMC)', price: 1999, duration: 'Yearly' }
      ],
      reviews: [
        { id: 'r23', userName: 'Prateek Mishra', rating: 5, comment: 'AMC plan is worth it. Regular servicing keeps AC running smooth.', date: '2026-03-06' },
        { id: 'r24', userName: 'Swati Kulkarni', rating: 4, comment: 'Knowledgeable technician. Could improve on punctuality.', date: '2026-02-15' }
      ]
    },
    {
      id: 'p12',
      name: 'WoodCraft Studio',
      categoryId: 'carpenter',
      categoryName: 'Carpenter',
      rating: 4.7,
      reviewsCount: 225,
      priceRange: '₹500 - ₹8,000',
      image: 'avatars/woodcraft.png',
      phone: '9876543221',
      experience: 18,
      location: 'Ahmedabad, Gujarat',
      description: 'Premium carpentry services with a focus on modern designs. Custom furniture, TV units, wardrobes, and complete interior woodwork.',
      available: true,
      servicesOffered: [
        { name: 'TV Unit Design', price: 3999, duration: '2 days' },
        { name: 'Wardrobe Installation', price: 7999, duration: '3 days' },
        { name: 'Window Frame Repair', price: 699, duration: '2 hours' },
        { name: 'Bed Frame Repair', price: 499, duration: '1.5 hours' },
        { name: 'Custom Study Table', price: 2999, duration: '1 day' }
      ],
      reviews: [
        { id: 'r25', userName: 'Divya Saxena', rating: 5, comment: 'Custom wardrobe turned out amazing! Premium quality work.', date: '2026-03-20' },
        { id: 'r26', userName: 'Nikhil Verma', rating: 5, comment: 'Best investment for home furniture. Highly recommended!', date: '2026-03-02' }
      ]
    }
  ];

  private bookings: Booking[] = [
    {
      id: 'b1',
      providerId: 'p1',
      providerName: 'Rajesh Kumar',
      providerImage: 'avatars/rajesh.png',
      serviceName: 'Fan Installation',
      categoryName: 'Electrician',
      date: '2026-03-25',
      time: '10:00 AM - 11:00 AM',
      address: '123, Satellite Road, Ahmedabad - 380015',
      phone: '9898989898',
      status: 'Confirmed',
      notes: 'Please bring ceiling fan mounting kit',
      totalPrice: 349
    },
    {
      id: 'b2',
      providerId: 'p3',
      providerName: 'Manoj Carpenter',
      providerImage: 'avatars/manoj.png',
      serviceName: 'Furniture Assembly',
      categoryName: 'Carpenter',
      date: '2026-03-22',
      time: '2:00 PM - 4:00 PM',
      address: '45, SG Highway, Ahmedabad - 380054',
      phone: '9898989898',
      status: 'Completed',
      notes: 'IKEA bookshelf assembly',
      totalPrice: 499
    },
    {
      id: 'b3',
      providerId: 'p5',
      providerName: 'Vikram AC Services',
      providerImage: 'avatars/vikram.png',
      serviceName: 'AC Regular Service',
      categoryName: 'AC Repair',
      date: '2026-03-28',
      time: '9:00 AM - 10:00 AM',
      address: '78, Navrangpura, Ahmedabad - 380009',
      phone: '9898989898',
      status: 'Pending',
      notes: 'Split AC in bedroom needs servicing',
      totalPrice: 449
    },
    {
      id: 'b4',
      providerId: 'p6',
      providerName: 'SparkClean Services',
      providerImage: 'avatars/sparkclean.png',
      serviceName: 'Full House Deep Clean (2BHK)',
      categoryName: 'Cleaning',
      date: '2026-03-20',
      time: '8:00 AM - 1:00 PM',
      address: '12, Vastrapur, Ahmedabad - 380015',
      phone: '9898989898',
      status: 'Cancelled',
      notes: 'Cancelled due to schedule conflict',
      totalPrice: 2999
    }
  ];

  getCategories(): ServiceCategory[] {
    return this.categories;
  }

  getProviders(): ServiceProvider[] {
    return this.providers;
  }

  getProviderById(id: string): ServiceProvider | undefined {
    return this.providers.find(p => p.id === id);
  }

  getProvidersByCategory(categoryId: string): ServiceProvider[] {
    return this.providers.filter(p => p.categoryId === categoryId);
  }

  searchProviders(query: string): ServiceProvider[] {
    const lower = query.toLowerCase();
    return this.providers.filter(p =>
      p.name.toLowerCase().includes(lower) ||
      p.categoryName.toLowerCase().includes(lower) ||
      p.location.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower)
    );
  }

  getBookings(): Booking[] {
    return this.bookings;
  }

  addBooking(booking: Booking): void {
    this.bookings.unshift(booking);
  }

  getCategoryById(id: string): ServiceCategory | undefined {
    return this.categories.find(c => c.id === id);
  }

  getFeaturedProviders(): ServiceProvider[] {
    return this.providers
      .filter(p => p.rating >= 4.6)
      .slice(0, 4);
  }
}
