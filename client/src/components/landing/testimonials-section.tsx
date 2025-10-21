import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    id: 1,
    name: "Mike Richardson",
    company: "Richardson Roofing Solutions",
    text: "FREE website? I thought it was BS. But they actually built everything, sent me a preview, and I only paid when I loved it. Got 47 leads in the first month. Best ROI I've ever had.",
    rating: 5,
    avatar: "/testimonials/person1.png",
    initials: "MR",
  },
  {
    id: 2,
    name: "James Cooper",
    company: "Cooper's Commercial Roofing",
    text: "Quoted $8K elsewhere for a basic website. Digiten built me a BETTER one for FREE and I only pay $50/month for hosting. Absolutely wild. My phone hasn't stopped ringing.",
    rating: 5,
    avatar: "/testimonials/person2.png",
    initials: "JC",
  },
  {
    id: 3,
    name: "David Thompson",
    company: "Storm Damage Specialists Inc.",
    text: "Zero-risk guarantee is real. They built the site, I reviewed it, loved it, and went live. No upfront costs, no hidden fees. Just results. 10/10 would recommend to any roofing contractor.",
    rating: 5,
    avatar: "/testimonials/person3.jpg",
    initials: "DT",
  },
  {
    id: 4,
    name: "Robert Chen",
    company: "Residential Roofing Pros",
    text: "Website paid for itself in the first week. Three new customers from Google. Can't believe this is only $50/month when I'm making an extra $15K+ monthly from the leads.",
    rating: 5,
    avatar: "/testimonials/person4.jpg",
    initials: "RC",
  },
  {
    id: 5,
    name: "Marcus Sullivan",
    company: "Elite Roof Repairs",
    text: "Hands down the easiest business decision I've made. No money down, professional design, and it's bringing in 20+ qualified leads per month. This is a no-brainer for any roofer.",
    rating: 5,
    avatar: "/testimonials/person5.jpg",
    initials: "MS",
  },
  {
    id: 6,
    name: "Paul Anderson",
    company: "Anderson Family Roofing",
    text: "FREE website build saved me at least $6,000 upfront. The $50/month hosting is literally cheaper than my coffee budget. Already got 12 new customers from the website.",
    rating: 5,
    avatar: "/testimonials/person6.jpg",
    initials: "PA",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 border border-accent/20 mb-2 sm:mb-4">
            <span className="text-xs sm:text-sm font-semibold text-accent">⭐ 4.9/5.0 Average Rating</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold" data-testid="text-testimonials-headline">
            Roofing Contractors Just Like You
            <span className="block text-accent mt-2">Are Growing Their Business Daily</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-testimonials-subheadline">
            Real roofing business owners sharing their experience with our FREE website builds
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="hover-elevate transition-all duration-300"
              data-testid={`card-testimonial-${testimonial.id}`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1" data-testid={`stars-${testimonial.id}`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-sm leading-relaxed" data-testid={`text-testimonial-quote-${testimonial.id}`}>
                  "{testimonial.text}"
                </p>
                
                <div className="pt-4 border-t border-border flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm" data-testid={`text-testimonial-name-${testimonial.id}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-testimonial-company-${testimonial.id}`}>
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 sm:mt-16 text-center space-y-3 sm:space-y-4">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">
            Over 100+ Roofing Companies Trust Digiten
          </p>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
            500+ Professional Websites Launched • $0 Upfront Cost • Average 30+ Leads/Month
          </p>
        </div>
      </div>
    </section>
  );
}
