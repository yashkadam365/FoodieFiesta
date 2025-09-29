// client/src/assets/data.js (FINAL CLEANED VERSION)

import logoImg from "./logo.svg";
import search from "./search.svg";
import user from "./user.svg";
import menu from "./menu.svg";
import menuClose from "./menu-close.svg";
import cartAdd from "./cart-add.svg";
import cartRemove from "./cart-remove.svg";
import cartAdded from "./cart-added.svg";
import forward from "./forward.svg";
import badge from "./badge.svg";
import heartAdd from "./heart-add.svg";
import returnRequest from "./return-request.svg";
import delivery from "./delivery.svg";
import secure from "./secure.svg";
import right from "./right.svg";
import pin from "./pin.svg";
import star from "./star.svg";
import starBlack from "./star-black.svg";
import facebook from "./facebook.svg";
import instagram from "./instagram.svg"; // Assuming typo fix
import twitter from "./twitter.svg";
import linkedin from "./linkedin.svg";
import rocket from "./rocket.svg";
import mail from "./mail.svg";
import phone from "./phone.svg";
import house from "./house.svg";
import graph from "./graph.svg";
import dollar from "./dollar.svg";
import map from "./map.svg";
import list from "./list.svg";
import dashboard from "./dashboard.svg";
import plus from "./plus.svg";
import squarePlus from "./square-plus.svg";
import minus from "./minus.svg";
import sliders from "./sliders.svg";
import trash from "./trash.svg";
import features1 from "./features1.png";
import features2 from "./features2.png";
import features3 from "./features3.png";
import userImg from "./user.png";
import user1 from "./user1.png";
import user2 from "./user2.png";
import user3 from "./user3.png";
import user4 from "./user4.png";
import uploadIcon from "./upload_icon.png";
// Products (Product imports removed - Images served from /public/images)

// Blogs
import blog1 from "./blogs/blog1.jpg";
import blog2 from "./blogs/blog2.jpg";
import blog3 from "./blogs/blog3.jpg";
import blog4 from "./blogs/blog4.jpg";
import blog5 from "./blogs/blog5.jpg";
import blog6 from "./blogs/blog6.jpg";
import blog7 from "./blogs/blog7.jpg";
import blog8 from "./blogs/blog8.jpg";

export const assets = {
  logoImg,
  search,
  user,
  menu,
  menuClose,
  cartAdd,
  cartRemove,
  cartAdded,
  forward,
  badge,
  heartAdd,
  returnRequest,
  delivery,
  secure,
  right,
  pin,
  star,
  starBlack,
  facebook,
  instagram,
  twitter,
  linkedin,
  rocket,
  mail,
  phone,
  dollar,
  house,
  graph,
  map,
  dashboard,
  plus,
  minus,
  squarePlus,
  trash,
  list,
  sliders,
  userImg,
  user1,
  user2,
  user3,
  user4,
  features1,
  features2,
  features3,
  uploadIcon,
};


// Blogs Dummy Data (RETAINED)
export const blogs = [
  {
    title: "Top 10 Skincare Must-Haves for 2025",
    category: "Skincare Tips",
    image: blog1,
    description:
      "Discover the essential skincare products you need in your routine for glowing, healthy skin in 2025.",
  },
  {
    title: "How to Choose the Perfect Foundation Shade",
    category: "Makeup Guide",
    image: blog2,
    description:
      "A step-by-step guide to finding your exact foundation match for a flawless and natural look.",
  },
  {
    title: "Hair Care Trends Every Woman Should Try",
    category: "Hair Care",
    image: blog3,
    description:
      "Explore the latest hair care tips and product trends that help strengthen, style, and shine.",
  },
  {
    title: "Beginner’s Guide to Building a Makeup Kit",
    category: "Beauty Basics",
    image: blog4,
    description:
      "A complete checklist of makeup essentials every beginner should own for daily and special looks.",
  },
  {
    title: "Maximizing Results with Your Night Skincare Routine",
    category: "Skincare Routine",
    image: blog5,
    description:
      "Learn how to create the perfect nighttime skincare routine for better hydration and anti-aging benefits.",
  },
  {
    title: "The Benefits of Organic and Natural Cosmetics",
    category: "Lifestyle",
    image: blog6,
    description:
      "Understand why more people are switching to natural cosmetics and the long-term skin benefits.",
  },
  {
    title: "Tips to Make Your Lipstick Last All Day",
    category: "Makeup Tips",
    image: blog7,
    description:
      "Simple but effective hacks to keep your lipstick fresh and vibrant from morning to evening.",
  },
  {
    title: "2025 Beauty Forecast: Makeup and Skincare Trends",
    category: "Beauty Trends",
    image: blog8,
    description:
      "An expert look at the upcoming beauty and skincare trends that will define style in 2025.",
  },
];


// ALL OTHER DUMMY DATA (dummyAddress, dummyOrdersData, dummyDashboardData) IS REMOVED.
// The data for these sections will be managed by the backend (MongoDB).