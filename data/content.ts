export const site = {
  brand: "Nexcent",
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Service", href: "#services" },
    { label: "Feature", href: "#features" },
    { label: "Product", href: "#product" },
    { label: "Testimonial", href: "#testimonial" },
    { label: "FAQ", href: "#faq" }
  ],
  actions: [
    { label: "Login", href: "#login", variant: "ghost" },
    { label: "Sign up", href: "#signup", variant: "solid" }
  ] as const
};

export const hero = {
  eyebrow: "",
  title: ["Lessons and insights", "from 8 years"],
  description: "Where to grow your business as a photographer: site or social media?",
  button: { label: "Register", href: "#signup" },
  slides: [
    { src: "/assets/hero-1.png", alt: "Developer working with a digital platform" },
    { src: "/assets/hero-2.png", alt: "Membership profile illustration" },
    { src: "/assets/hero-3.png", alt: "Secure signup illustration" }
  ]
};

export const clients = {
  title: "Our Clients",
  description: "We have been working with some Fortune 500+ clients",
  logos: [1, 2, 3, 4, 5, 6, 7].map((id) => ({ src: `/assets/client-${id}.png`, alt: `Client logo ${id}` }))
};

export const services = {
  title: ["Manage your entire community", "in a single system"],
  subtitle: "Who is Nexcent suitable for?",
  cards: [
    {
      icon: "users",
      title: ["Membership", "Organisations"],
      description: "Our membership management software provides full automation of membership renewals and payments"
    },
    {
      icon: "building",
      title: ["National", "Associations"],
      description: "Our membership management software provides full automation of membership renewals and payments"
    },
    {
      icon: "handshake",
      title: ["Clubs And", "Groups"],
      description: "Our membership management software provides full automation of membership renewals and payments"
    }
  ]
};

export const features = [
  {
    id: "features",
    image: "/assets/hero-2.png",
    title: "The unseen of spending three years at Pixelgrade",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem.",
    button: "Learn More"
  },
  {
    id: "product",
    image: "/assets/hero-3.png",
    title: "How to design your site footer like we did",
    body: "Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisl ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa.",
    button: "Learn More"
  }
];

export const stats = {
  title: ["Helping a local", "business reinvent itself"],
  description: "We reached here with our hard work and dedication",
  items: [
    { icon: "users", value: "2,245,341", label: "Members" },
    { icon: "handshake", value: "46,328", label: "Clubs" },
    { icon: "calendar", value: "828,867", label: "Event Bookings" },
    { icon: "creditCard", value: "1,926,436", label: "Payments" }
  ]
};

export const testimonial = {
  image: "/assets/testimonial.jpg",
  quote: "Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.",
  name: "Manoj E",
  company: "British Dragon Boat Racing Association",
  linkLabel: "Meet all customers"
};

export const blog = {
  title: "Caring is the new marketing",
  description: "The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.",
  posts: [
    { image: "/assets/blog-1.jpg", title: "Creating Streamlined Safeguarding Processes with OneRen" },
    { image: "/assets/blog-2.jpg", title: "What are your safeguarding responsibilities and how can you manage them?" },
    { image: "/assets/blog-3.jpg", title: "Revamping the Membership Model with Triathlon Australia" }
  ]
};

export const cta = {
  title: ["Pellentesque suscipit", "fringilla libero eu."],
  button: "Get a Demo"
};

export const footer = {
  copyright: ["Copyright © 2026 Nexcent ltd.", "All rights reserved"],
  company: ["About us", "Blog", "Contact us", "Pricing", "Testimonials"],
  support: ["Help center", "Terms of service", "Legal", "Privacy policy", "Status"],
  newsletter: "Stay up to date",
  placeholder: "Your email address"
};
