/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star } from "lucide-react";

const reviews = [
  {
    name: "NagarajaN L N",
    rating: 5,
    text: "Very professional and down to earth person. I will strongly recommend him to everyone.",
    time: "3 years ago",
  },
  {
    name: "Laptop Factory",
    rating: 5,
    text: "I have used business consulting idea provided by Ashok and we have benefited. Ashok knows what he is doing and we trust him.",
    time: "4 years ago",
  },
  {
    name: "Uday Kaudgaonkar",
    rating: 2,
    text: "No support post work done. No reply to calls, fake verbal commitments.",
    time: "1 year ago",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-brand-darkest py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-3xl md:text-[38px] leading-tight text-brand-off-white mb-4">
            What Our Clients Say
          </h2>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1 text-brand-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-brand-light-green font-medium">4.6 ⭐ on Google · 9 Reviews</p>
          </div>
        </div>

        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-8 snap-x no-scrollbar md:grid md:grid-cols-3 md:overflow-visible">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="min-w-[280px] sm:min-w-[320px] md:min-w-0 bg-brand-dark border border-brand-medium/30 p-6 md:p-8 rounded-brand snap-start flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-brand-gold mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < review.rating ? "fill-current" : "text-brand-medium"}`} 
                    />
                  ))}
                </div>
                <p className="text-brand-light-green text-sm leading-relaxed italic mb-8">
                  "{review.text}"
                </p>
              </div>
              <div className="flex justify-between items-end border-t border-brand-medium/30 pt-4">
                <div>
                  <h4 className="font-bold text-brand-off-white text-sm">{review.name}</h4>
                  <span className="text-[10px] text-brand-medium uppercase tracking-wider">{review.time}</span>
                </div>
                <img 
                  src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" 
                  alt="Google" 
                  className="h-4 opacity-50 contrast-0 grayscale"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://www.google.com/search?q=Ashok+Enterprises+Electronic+City+Reviews" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-off-white hover:text-white border-b border-brand-light-green pb-1 font-medium transition-colors"
          >
            Leave a Review on Google
          </a>
        </div>
      </div>
    </section>
  );
}
