
import facebook_logo from "./facebook_logo.svg";
import instagram_logo from "./instagram_logo.svg";
import twitter_logo from "./twitter_logo.svg";
import star_icon from "./star_icon.svg"


import cycle1 from "./cycle1.jpg"
import cycle2 from "./cycle2.jpg"
import cycle3 from "./cycle3.jpg"
import cycle4 from "./cycle4.jpg"
import cycle5 from "./cycle5.jpg"
import cycle6 from "./cycle6.jpg"
import cycle10 from "./cycle10.jpg"



export const cityList = ['Dhaka', 'Coxs Bazar', 'Bogura', 'Sylhet']

export const assets = {
    
  
    facebook_logo,
    instagram_logo,
    twitter_logo,
    star_icon,
    
    
    cycle1,
    cycle2,
    cycle3,
    cycle4,
    cycle5,
    cycle6,
    cycle10
}

export const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Cycles", path: "/cycles" },
    { name: "My Bookings", path: "/my-bookings" },
]

export const ownerMenuLinks = [
    { name: "Dashboard", path: "/owner" },
    { name: "Add car", path: "/owner/add-car" },
    { name: "Manage cycles", path: "/owner/manage-cycles" },
    { name: "Manage Bookings", path: "/owner/manage-bookings" },
]

export const dummyUserData = {
  "_id": "6847f7cab3d8daecdb517095",
  "name": "GreatStack",
  "email": "admin@example.com",
  "role": "owner",
  //"image": user_profile,
}

export const dummyCycleData = [
    {
        "_id": "67ff5bc069c03d4e45f30b77",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        
        "model": "X5",
        "image": cycle1,
        
        "category": "Mountain-bike",
        
        
        
        "pricePerDay": 300,
        "location": "Kolatoli",
        "description": "Best for hiking.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T07:26:56.215Z",
    },
    {
        "_id": "67ff6b758f1b3684286a2a65",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "model": "X5",
        "image": cycle3,
        
        "category": "Hybrid-bike",
        
        
        
        "pricePerDay": 400,
        "location": "Dhanmondi",
        "description": "Fastest Ride.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:33:57.993Z",
    },
    {
        "_id": "67ff6b9f8f1b3684286a2a68",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "model": "X5",
        "image": cycle5,
        
        "category": "Road-bike",
        
        
        
        "pricePerDay": 200,
        "location": "Kolabagan",
        "description": "Basic cycle with great comfort.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:34:39.592Z",
    },
    {
        "_id": "68009c93a3f5fc6338ea7e34",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "model": "X5",
        "image": cycle6,
        
        "category": "Tanden-bike",
        
        
        
        "pricePerDay": 500,
        "location": "Sylhet",
        "description": "Bike for 2 person.",
        "isAvaliable": true,
        "createdAt": "2025-04-17T06:15:47.318Z",
    }
];

export const dummyMyBookingsData = [
    {
        "_id": "68482bcc98eb9722b7751f70",
        "cycle": dummyCycleData[0],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-13T00:00:00.000Z",
        "returnDate": "2025-06-14T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T12:57:48.244Z",
    },
    {
        "_id": "68482bb598eb9722b7751f60",
        "cycle": dummyCycleData[1],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-12T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 130,
        "createdAt": "2025-06-10T12:57:25.613Z",
    },
    {
        "_id": "684800fa0fb481c5cfd92e56",
        "cycle": dummyCycleData[2],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 600,
        "createdAt": "2025-06-10T09:55:06.379Z",
    },
    {
        "_id": "6847fe790fb481c5cfd92d94",
        "cycle": dummyCycleData[3],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T09:44:25.410Z",
    }
]

export const dummyDashboardData = {
    "totalCycle": 4,
    "totalBookings": 2,
    "pendingBookings": 0,
    "completedBookings": 2,
    "recentBookings": [
        dummyMyBookingsData[0],
        dummyMyBookingsData[1]
    ],
    "monthlyRevenue": 840
}