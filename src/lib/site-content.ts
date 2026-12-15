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
  rating: "5.0" as string | null,
  // Multiple recent public directories report 5.0 from 32 Google reviews (Nov 2026); confirm directly with the owner before launch.
  reviewCount: 32 as number | null,
  // No verified direct review URL is configured yet, so no outbound reviews link is shown.
  reviewsUrl: null as string | null,
};

export const heroImage = heroAsset.url;

export const siteUrl = "https://pelu2-paws-and-bookings.lovable.app";

export const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Boarding Info", to: "/suites-pricing" },
  { label: "Reviews", to: "/reviews" },
  { label: "About Us", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

export const intro =
  "Pelu2 Dog Club is a dog care business on South La Brea Avenue in Los Angeles, California, offering dog boarding, dog day care, dog walking and group hikes.";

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
      "Neighborhood walks and group hikes. Contact us to ask about scheduling.",
    details:
      "Group walks include pick-up and drop-off. Tell us about your dog's routine and preferred days.",
    image: walkingAsset.url,
    alt: "A Labrador on a leash walking along a sunny Los Angeles sidewalk",
  },
] as const;

export const serviceNames = services.map((s) => s.title);

// Customer-review themes from the public business listing; these are review themes, not guarantees.
export const trustCards = [
  {
    icon: "trees",
    title: "Pack walks & hikes",
    description: "Customers regularly mention group walks and pack hikes as a favorite part of their dogs' routine.",
  },
  {
    icon: "camera",
    title: "Photo & video updates",
    description: "Owners mention receiving photos and videos while their dogs are in the club's care.",
  },
  {
    icon: "shield",
    title: "Thoughtful introductions",
    description: "Reviews describe gradual introductions and clear guidance for dogs that need a calmer start.",
  },
  {
    icon: "award",
    title: "Responsive communication",
    description: "Customers call out friendly communication and flexibility when plans need to change.",
  },
] as const;

export const suites: { name: string; price: string }[] = [];

// Add genuine reviews here: { name: "First name", text: "Review text" }.
export const testimonials: { name: string; text: string }[] = [];
export const testimonialSlots = 0;

export const steps = [
  {
    title: "Tell us what you need",
    description: "Choose boarding, day care or walking and share your preferred dates and a little about your dog.",
    placeholder: false,
  },
  {
    title: "Talk through the details",
    description: "The Pelu2 team can discuss your dog's routine, care needs, timing and the service you're looking for.",
    placeholder: false,
  },
  {
    title: "Get your request confirmed",
    description: "The team will follow up directly to confirm availability, current pricing and the next steps. Your inquiry is not a confirmed booking.",
    placeholder: false,
  },
] as const;

export const faqs = [
  {
    q: "What services does Pelu2 Dog Club offer?",
    a: "Pelu2 Dog Club lists dog boarding, dog day care, dog walking and group hikes in Los Angeles. Contact the team to find the right option for your dog.",
  },
  {
    q: "Where are you located?",
    a: "1427 S La Brea Ave, Los Angeles, CA 90019, United States. Use the directions link on this website or call +1 323-433-4105 if you need help finding us.",
  },
  {
    q: "How do I request a booking?",
    a: "Choose your service on the Contact & Booking page, add your preferred dates and contact details, then submit the form. The team will follow up directly. Submitting an inquiry does not reserve a space or confirm a booking.",
  },
  {
    q: "When is my booking confirmed?",
    a: "Your request is only confirmed after Pelu2 Dog Club has contacted you and agreed the availability and details. Please wait for direct confirmation before making plans.",
  },
  {
    q: "How much do services cost?",
    a: "Rates are not published on this website. Call +1 323-433-4105 or send an inquiry for current pricing based on the service and dates you need.",
  },
  {
    q: "What should I include in my inquiry?",
    a: "Include your dog's name, breed or size, the service you need, your preferred dates and any useful details about your dog's routine. You can add extra information in the message field.",
  },
  {
    q: "Do group walks include pick-up and drop-off?",
    a: "Pick-up and drop-off are listed for group walks. Contact the team to confirm the route, timing and arrangements for your location.",
  },
  {
    q: "What are your opening hours?",
    a: "Public listings show daily hours of 7:00 AM to 8:00 PM. Please call +1 323-433-4105 before visiting to confirm current visitor hours.",
  },
  {
    q: "Can I discuss overnight care or special requirements?",
    a: "Yes. Add your questions to the inquiry message or call the team before booking so you can discuss your dog's needs and the arrangements available.",
  },
] as const;