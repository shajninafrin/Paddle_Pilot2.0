import React from 'react'
import Title from './Title'
import { Star } from 'lucide-react';

// StarIcon component
const StarIcon = ({ filled }) => (
    <Star
    className={filled ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}
    size={18}
  />
  
);


const Testimonial = () => {
    const testimonials = [
        { name: "Shajnin Afrin Esha", 
            location: "Malibagh, Dhaka", 
            rating: 5, 
            review: "Exceptional service. Highly recommending PaddlePilot!" 
        },
        { name: "Deustch Josza",
            location: "Dhanmondi, Dhaka", 
            rating: 4, 
            review: " The entire journey was smooth with the bike. Thank you!" 
        },
        { name: "Abdur Rahman", 
            location: "kolatoli Beach, Coxs' Bazar", 
            rating: 5, 
            review: "Fantastic experience! genuinely cares about customer."
        },
        { name: "Karim Miah", 
            location: "Laboni Beach, Coxs' Bazar", 
            rating: 5, 
            review: "Highly recommending."
        },
        { name: "Rakibul Hasan Mahin", 
            location: "Mohammadpur Beach, Dhaka", 
            rating: 4, 
            review: "Fantastic experience! genuinely cares about customer."
        },
        { name: "Md.Owahidur Rahman", 
            location: "Alangkar Road, Sylhet", 
            rating: 5, 
            review: "Made my tour much easier. Thanks to paddle pilot."
        }

    ];
  return (
    <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">
        <Title title="What our customer say" subtitle='Discover why everyone chooses our cycles for hassle free adventure' />
        

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8
            mt-18">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-lg 
                    hover:-translate-y-1 transition-all duration-500">
                        <div className="flex items-center gap-3">
                            
                            <div>
                                <p className="text-xl">{testimonial.name}</p>
                                <p className="text-gray-500">{testimonial.location}</p>
                            </div>
                        </div>

                        {/* Star rating */}
                        <div className="flex items-center gap-1 mt-4">
                            {Array(5).fill(0).map((_, index) => (
                                <StarIcon key={index} filled={testimonial.rating > index} />
                            ))}
                        </div>
                        <p className="text-gray-500 max-w-90 mt-4 font-light">"{testimonial.testimonial}"</p>
                    </div>
                ))}
            </div>
        </div>
    
  )
}

export default Testimonial
