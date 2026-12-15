// All editable site copy lives here. Items flagged `placeholder: true` are NOT verified
// facts about the business and render with a visible "to be confirmed" tag.
import heroAsset from "@/assets/hero.jpg.asset.json";
import boardingAsset from "@/assets/boarding.jpg.asset.json";
import daycareAsset from "@/assets/daycare.jpg.asset.json";
import walkingAsset from "@/assets/walking.jpg.asset.json";

export const business = {
  name: "Pelu2 Dog Club",
  street: "1427 S La Brea Ave",
  city: "Los Angeles",
  region: "CA",
  postalCode: "90019",
  country: "United States",
  phoneDisplay: "+1 323-433-4105",
  phoneHref: "tel:+13234334105",
  directionsHref:
    "https://www.google.com/maps/search/?api=1&query=Pelu2+Dog+Club%2C+1427+S+La+Brea+Ave%2C+Los+Angeles%2C+CA+90019",
  rating: "5.0",
  // Not yet verified: set to the confirmed number of reviews (e.g. 32) to show it on the site.
  reviewCount: null as number | null,
  // Not yet verified: set to the exact review-platform URL to show a "Read the reviews" link.
  reviewsUrl: null as string | null,
};

export const heroImage = heroAsset.url;

export const siteUrl = "https://pelu2-paws-and-bookings.lovable.app";

export const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Suites & Pricing", to: "/suites-pricing" },
  { label: "Reviews", to: "/reviews" },
  { label: "About Us", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

export const intro =
  "Pelu2 Dog Club is a dog care business on South La Brea Avenue in Los Angeles, California, offering dog boarding, dog day care and dog walking.";

export const services = [
  {
    id: "boarding",
    title: "Dog Boarding",
    description:
      "Overnight stays for your dog in Los Angeles while you travel. Get in touch to talk through your dates and your dog's needs.",
    details:
      "Planning a trip? Send us your dates along with your dog's breed, size and routine, and we'll follow up to talk through the stay.",
    image: boardingAsset.url,
    alt: "A French bulldog asleep on a soft cream blanket",
  },
  {
    id: "daycare",
    title: "Dog Day Care",
    description:
      "Daytime care for your dog while you're at work or out for the day. Contact us to ask about availability.",
    details:
      "Tell us which days you have in mind and a little about your dog, and we'll get back to you about day care.",
    image: daycareAsset.url,
    alt: "Two dogs playing together with a rope toy",
  },
  {
    id: "walking",
    title: "Dog Walking",
    description:
      "Walks for your dog around the neighborhood. Reach out and tell us about your dog's routine.",
    details:
      "Let us know when your dog usually goes out and what they need from a walk, and we'll follow up with you.",
    image: walkingAsset.url,
    alt: "A Labrador on a leash walking along a sunny Los Angeles sidewalk",
  },
] as const;

export const serviceNames = services.map((s) => s.title);

export const trustCards = [
  { icon: "shield", title: "Safety", placeholder: true },
  { icon: "camera", title: "Daily Photo / Video Updates", placeholder: true },
  { icon: "trees", title: "Spacious Play Areas", placeholder: true },
  { icon: "award", title: "Trained Staff", placeholder: true },
] as const;

export const suites = [
  { name: "Suite name 1", price: "Price to be confirmed" },
  { name: "Suite name 2", price: "Price to be confirmed" },
  { name: "Suite name 3", price: "Price to be confirmed" },
] as const;

// Add genuine reviews here: { name: "First name", text: "Review text" }.
export const testimonials: { name: string; text: string }[] = [];
export const testimonialSlots = 3;

export const steps = [
  {
    title: "Book a Meet & Greet",
    description: "Send an inquiry or call us to arrange a time to meet.",
    placeholder: false,
  },
  {
    title: "Customize Your Pup's Care Plan",
    description: "Tell us about your dog's routine, needs and the service you're looking for.",
    placeholder: false,
  },
  {
    title: "Enjoy Updates While You're Away",
    description: "Ask the team how they keep in touch during your dog's stay.",
    placeholder: true,
  },
] as const;

export const faqs = [
  {
    q: "What services does Pelu2 Dog Club offer?",
    a: "Dog boarding, dog day care and dog walking in Los Angeles.",
  },
  {
    q: "Where are you located?",
    a: "1427 S La Brea Ave, Los Angeles, CA 90019, United States.",
  },
  {
    q: "How do I book a stay?",
    a: "Send a booking inquiry from the Contact & Booking page, or call +1 323-433-4105. An inquiry is a request, not a confirmed booking — the team will follow up with you directly.",
  },
  {
    q: "What are your prices?",
    a: "Pricing isn't published on this site yet. Please call or send an inquiry for current rates.",
  },
  {
    q: "What are your opening hours?",
    a: "Please call +1 323-433-4105 to confirm current hours before visiting.",
  },
] as const;
