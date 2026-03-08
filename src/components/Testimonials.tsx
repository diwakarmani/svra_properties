// 'use client'
// import { motion, AnimatePresence } from 'framer-motion'
// import { fadeInUp, slideInLeft, slideInRight } from '@/lib/animations'
// import { useInView } from 'react-intersection-observer'
// import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
// import { useState, useEffect } from 'react'

// export default function Testimonials() {
//   const [ref, inView] = useInView({
//     triggerOnce: true,
//     threshold: 0.1,
//   })

//   const [activeIndex, setActiveIndex] = useState(0)

//   const testimonials = [
//     {
//       name: 'Sarah Chen',
//       role: 'Property Owner at Chen Properties LLC',
//       content: 'This platform has revolutionized how I manage my rental properties. Tracking expenses and preparing for tax season used to be a nightmare, but now it\'s seamless. The insights on property performance are invaluable!',
//       rating: 5,
//       color: 'from-blue-100 to-blue-50',
//     },
//     {
//       name: 'Mark Johnson',
//       role: 'Property Manager at Elite Property Management',
//       content: 'Managing multiple properties across different clients is complex. This tool simplifies everything from tenant communications to maintenance requests and financial reporting. My team\'s efficiency has skyrocketed.',
//       rating: 5,
//       color: 'from-green-100 to-green-50',
//     },
//     {
//       name: 'Emily Rodriguez',
//       role: 'Real Estate Investor at Global Capital Investments',
//       content: 'As an investor, having real-time access to property analytics and expense breakdowns is crucial. This platform provides the data I need to make informed decisions quickly, directly impacting my portfolio\'s profitability.',
//       rating: 5,
//       color: 'from-purple-100 to-purple-50',
//     },
//     {
//       name: 'David Lee',
//       role: 'Tenant at Independent Renter',
//       content: 'The tenant portal is incredibly user-friendly. I can easily view my rental agreement, submit maintenance requests, and track my payment history. It makes renting a much smoother experience.',
//       rating: 5,
//       color: 'from-orange-100 to-orange-50',
//     },
//     {
//       name: 'Jessica White',
//       role: 'Commercial Property Owner at Whitestone Holdings',
//       content: 'We needed a robust solution for our commercial portfolio, and this platform delivered. The multi-user roles feature is fantastic for our accounting and operations teams, ensuring everyone has the access they need.',
//       rating: 5,
//       color: 'from-pink-100 to-pink-50',
//     },
//   ]

//   const nextTestimonial = () => {
//     setActiveIndex((prev) => (prev + 1) % testimonials.length)
//   }

//   const prevTestimonial = () => {
//     setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
//   }

//   useEffect(() => {
//     const interval = setInterval(nextTestimonial, 5000)
//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <section ref={ref} className="py-20 bg-gradient-to-b from-white to-gray-50">
//       <div className="container mx-auto px-6">
//         <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
//           <motion.div
//             variants={slideInLeft}
//             initial="hidden"
//             animate={inView ? "visible" : "hidden"}
//           >
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
//               What Our
//               <span className="block text-gradient">Clients Say</span>
//             </h2>
//             <p className="text-xl text-gray-600 mb-8">
//               Trusted by property professionals worldwide
//             </p>

//             <motion.div
//               initial={{ width: 0 }}
//               whileInView={{ width: "100px" }}
//               transition={{ duration: 1 }}
//               className="h-2 bg-gradient-to-r from-primary to-secondary rounded-full mb-8"
//             />

//             <div className="flex items-center gap-4 mt-8">
//               {[1, 2, 3, 4, 5].map((i) => (
//                 <motion.div
//                   key={i}
//                   initial={{ scale: 0 }}
//                   whileInView={{ scale: 1 }}
//                   transition={{ delay: i * 0.1 }}
//                   className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
//                 >
//                   <Star className="w-6 h-6 text-yellow-500 fill-current" />
//                 </motion.div>
//               ))}
//               <span className="text-2xl font-bold text-gray-900">5.0</span>
//               <span className="text-gray-600">(2,500+ reviews)</span>
//             </div>
//           </motion.div>

//           <motion.div
//             variants={slideInRight}
//             initial="hidden"
//             animate={inView ? "visible" : "hidden"}
//             className="relative"
//           >
//             <Quote className="absolute -top-10 -left-10 w-24 h-24 text-primary/10" />
//             <div className="bg-white rounded-3xl shadow-2xl p-8 relative z-10">
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={activeIndex}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -20 }}
//                   transition={{ duration: 0.5 }}
//                 >
//                   <div className="flex items-center gap-2 mb-6">
//                     {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
//                       <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
//                     ))}
//                   </div>

//                   <p className="text-xl text-gray-700 italic mb-8">
//                     "{testimonials[activeIndex].content}"
//                   </p>

//                   <div>
//                     <h4 className="text-lg font-bold text-gray-900">
//                       {testimonials[activeIndex].name}
//                     </h4>
//                     <p className="text-gray-600">{testimonials[activeIndex].role}</p>
//                   </div>
//                 </motion.div>
//               </AnimatePresence>
//             </div>
//           </motion.div>
//         </div>

//         {/* Testimonial Cards Grid */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           animate={inView ? "visible" : "hidden"}
//           className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
//         >
//           {testimonials.map((testimonial, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ delay: index * 0.1 }}
//               whileHover={{
//                 y: -10,
//                 transition: { duration: 0.3 }
//               }}
//               className={`bg-gradient-to-br ${testimonial.color} rounded-2xl p-6 shadow-lg border border-gray-200`}
//             >
//               <div className="flex items-center gap-2 mb-4">
//                 {[...Array(testimonial.rating)].map((_, i) => (
//                   <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
//                 ))}
//               </div>

//               <p className="text-gray-700 mb-6 line-clamp-4">
//                 "{testimonial.content}"
//               </p>

//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
//                   <span className="font-bold text-primary">
//                     {testimonial.name.split(' ').map(n => n[0]).join('')}
//                   </span>
//                 </div>
//                 <div>
//                   <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
//                   <p className="text-sm text-gray-600">{testimonial.role}</p>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Navigation Controls */}
//         <div className="flex justify-center gap-4 mt-12">
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             onClick={prevTestimonial}
//             className="p-3 rounded-full bg-white shadow-lg border border-gray-200 hover:shadow-xl transition-shadow"
//           >
//             <ChevronLeft className="w-6 h-6" />
//           </motion.button>

//           {/* Dots indicator */}
//           <div className="flex items-center gap-2">
//             {testimonials.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setActiveIndex(index)}
//                 className={`w-3 h-3 rounded-full transition-all ${
//                   index === activeIndex
//                     ? 'bg-primary w-8'
//                     : 'bg-gray-300 hover:bg-gray-400'
//                 }`}
//               />
//             ))}
//           </div>

//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             onClick={nextTestimonial}
//             className="p-3 rounded-full bg-white shadow-lg border border-gray-200 hover:shadow-xl transition-shadow"
//           >
//             <ChevronRight className="w-6 h-6" />
//           </motion.button>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Property Owner at Chen Properties LLC",
    quote:
      "This platform has revolutionized how I manage my rental properties. Tracking expenses and preparing for tax season used to be a nightmare, but now it's seamless. The insights on property performance are invaluable!",
    rating: 5,
  },
  {
    name: "Mark Johnson",
    role: "Property Manager at Elite Property Management",
    quote:
      "Managing multiple properties across different clients is complex. This tool simplifies everything from tenant communications to maintenance requests and financial reporting. My team's efficiency has skyrocketed.",
    rating: 4,
  },
  {
    name: "Emily Rodriguez",
    role: "Real Estate Investor at Global Capital Investments",
    quote:
      "As an investor, having real-time access to property analytics and expense breakdowns is crucial. This platform provides the data I need to make informed decisions quickly, directly impacting my portfolio's profitability.",
    rating: 3,
  },
  {
    name: "David Lee",
    role: "Tenant at Independent Renter",
    quote:
      "The tenant portal is incredibly user-friendly. I can easily view my rental agreement, submit maintenance requests, and track my payment history. It makes renting a much smoother experience.",
    rating: 5,
  },
  {
    name: "Jessica White",
    role: "Commercial Property Owner at Whitestone Holdings",
    quote:
      "We needed a robust solution for our commercial portfolio, and this platform delivered. The multi-user roles feature is fantastic for our accounting and operations teams, ensuring everyone has the access they need.",
    rating: 4,
  },
];

export default function Testimonials() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    setSelectedIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
    scrollToIndex(
      (selectedIndex - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % testimonials.length);
    scrollToIndex((selectedIndex + 1) % testimonials.length);
  };

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const card = scrollRef.current.children[index] as HTMLElement;
      card?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by property professionals worldwide
          </p>
        </div>

        {/* Main Preview Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-100"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[selectedIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              {/* Quote */}
              <p className="text-lg md:text-xl text-gray-700 italic mb-6">
                "{testimonials[selectedIndex].quote}"
              </p>
              {/* Author */}
              <div>
                <h4 className="text-xl font-bold text-gray-900">
                  {testimonials[selectedIndex].name}
                </h4>
                <p className="text-gray-600">
                  {testimonials[selectedIndex].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <div className="flex justify-center items-center gap-4 mb-6">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <span className="text-sm text-gray-500">
            {selectedIndex + 1} / {testimonials.length}
          </span>
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Thumbnail Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((t, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setSelectedIndex(index);
                  scrollToIndex(index);
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex-shrink-0 w-72 snap-center bg-white rounded-xl p-5 border-2 transition-all text-left ${
                  index === selectedIndex
                    ? "border-teal-600 shadow-lg"
                    : "border-gray-200 shadow-md hover:border-teal-300"
                }`}
              >
                <h4 className="font-bold text-gray-900">{t.name}</h4>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                  {t.role}
                </p>
                <div className="flex gap-1 mb-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-700 line-clamp-3 italic">
                  "{t.quote}"
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Optional: Hide scrollbar with CSS */}
        <style jsx>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </section>
  );
}
