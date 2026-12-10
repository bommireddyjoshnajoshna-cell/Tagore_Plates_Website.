export const business = {
  name: "Tagore Plates",
  tagline: "Commitment to Quality, Responsible to Earth",
  story:
    "Tagore Plates was started in Adavipalem village with one purpose: to give people an alternative to plastic plates. Today, most gatherings and functions rely on plastic tableware that pollutes our soil and water for centuries. We looked at what nature already provides — the fallen areca palm leaf — and built a manufacturing unit that turns it into strong, beautiful, microwave-safe plates and bowls. Every plate we make is fully biodegradable and goes back to the earth, not into a landfill.",
  mission:
    "To replace plastic tableware with a natural, biodegradable alternative that supports both the environment and the local community.",
  address:
    "Adavipalem village, Malikipuram mandal, Konaseema district, Andhra Pradesh, India",
  email: "tulasirani553@gmail.com",
  phones: ["9908891269", "9515994711", "9491792024"],
  whatsapp: ["9908891269", "9515994711", "9491792024"],
  experience: "1 year",
  serviceArea: "We deliver across Andhra Pradesh and Telangana.",
  hours: [
    { day: "Monday", time: "9:00 AM – 6:00 PM" },
    { day: "Tuesday", time: "9:00 AM – 6:00 PM" },
    { day: "Wednesday", time: "9:00 AM – 6:00 PM" },
    { day: "Thursday", time: "9:00 AM – 6:00 PM" },
    { day: "Friday", time: "9:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 6:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
};

export function whatsappLink(phone: string, message: string) {
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export const processSteps = [
  {
    title: "Collection of Leaves",
    description:
      "Fallen areca leaves are collected from Karnataka and transported to our manufacturing location.",
  },
  {
    title: "Bundling the Leaves",
    description:
      "After transportation, the leaves are arranged and kept together in bundles.",
  },
  {
    title: "Soaking in Water",
    description: "The bundled leaves are placed in a water tank.",
  },
  {
    title: "Neem Oil & Rock Salt",
    description:
      "Neem oil and rock salt are added to the water — a natural cleaning and disinfecting step.",
  },
  {
    title: "Soaking for 30 Minutes",
    description:
      "The leaves are left in the prepared water for approximately 30 minutes.",
  },
  {
    title: "Washing the Leaves",
    description:
      "After 30 minutes, the leaves are removed and washed properly.",
  },
  {
    title: "Sun Drying",
    description:
      "The washed leaves are spread out and left under sunlight until they are completely dry.",
  },
  {
    title: "Ready for Plate Preparation",
    description:
      "Once completely dried, the leaves are ready for the next stage.",
  },
  {
    title: "Machine Processing",
    description:
      "The dried leaves are placed into machines to shape them into biodegradable plates and bowls.",
  },
  {
    title: "Final Products",
    description:
      "The finished plates and bowls are ready for packaging and distribution.",
  },
];

export const galleryImages = [
  {
    src: "https://images.pexels.com/photos/12017155/pexels-photo-12017155.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Fresh areca palm leaves",
  },
  {
    src: "https://images.pexels.com/photos/17676290/pexels-photo-17676290.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Serving food on a natural leaf plate",
  },
  {
    src: "https://images.pexels.com/photos/12349129/pexels-photo-12349129.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Areca palm leaves in sunlight",
  },
  {
    src: "https://images.pexels.com/photos/28548857/pexels-photo-28548857.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Appetizers served at a gathering — a typical use for our plates",
  },
  {
    src: "https://images.pexels.com/photos/27644592/pexels-photo-27644592.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Palm plantation in South India",
  },
  {
    src: "https://images.pexels.com/photos/12725408/pexels-photo-12725408.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Eco-friendly food packaging",
  },
  {
    src: "https://images.pexels.com/photos/5815823/pexels-photo-5815823.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Coconut palm plantation at sunrise",
  },
  {
    src: "https://images.pexels.com/photos/28107585/pexels-photo-28107585.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "A rustic breakfast served on a natural plate",
  },
];

export const productImages = {
  plate:
    "https://images.pexels.com/photos/6944926/pexels-photo-6944926.jpeg?auto=compress&cs=tinysrgb&w=900",
  bowl: "https://images.pexels.com/photos/6962747/pexels-photo-6962747.jpeg?auto=compress&cs=tinysrgb&w=900",
};

export const heroImage =
  "https://images.pexels.com/photos/36436050/pexels-photo-36436050.jpeg?auto=compress&cs=tinysrgb&w=1600";

export const aboutImage =
  "https://images.pexels.com/photos/11120914/pexels-photo-11120914.jpeg?auto=compress&cs=tinysrgb&w=1200";
