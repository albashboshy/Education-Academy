import { CiMap } from "react-icons/ci";
import { FaImages, FaCreditCard } from "react-icons/fa";
import one from "../../assets/graphic-design.jpg";
import two from "../../assets/software.jpg";
import three from "../../assets/web.jpg";
export const Data = [
  {
    id: 1,
    img: <CiMap />,
    title: "Books Library",
    discription:
      "the gradual accumulation of information creates a graphic representation of knowledge.",
    color: "#e74040",
    bgColor: "#ffdcd1",
  },
  {
    id: 2,
    img: <FaImages />,
    title: "Market Analysis",
    discription:
      "the gradual accumulation of information creates a graphic representation of knowledge.",
    color: "#24c071",
    bgColor: "#b9eaa8",
  },
  {
    id: 3,
    img: <FaCreditCard />,
    title: "50+ online courses",
    discription:
      "the gradual accumulation of information creates a graphic representation of knowledge.",
    color: "#e74040",
    bgColor: "#ffdcd1",
  },
];

export const coursesdata = [
  {
    id: 1,
    img: one,
    department: "ui & ux",
    title: "master in graphic design",
    rating: "4.8",
    description:
      "the gradual accumulation of information creates a graphic representation of knowledge. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun.",
    sales: "50",
    price: "$50.00",
    discount: "$ 46",
    duration: "5 hours 38 minutes",
    lessons: "30 lessons",
    prof: "ossama Elzero",
  },
  {
    id: 2,
    title: "master in software development",
    img: two,
    department: "software development",
    rating: "4.8",
    description:
      "the gradual accumulation of information creates a graphic representation of knowledge. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun.",
    sales: "50",
    price: "$150.00",
    discount: "$ 120",
    duration: "6 hours 45 minutes",
    lessons: "20 lessons",
    prof: "Mostafa Mahmoud Ahmed",
  },
  {
    id: 3,
    title: "master in web development",
    img: three,
    department: "web development",
    rating: "4.5",
    description:
      "the gradual accumulation of information creates a graphic representation of knowledge. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun. we make learning easy and fun.",
    sales: "50",
    price: "$250.00",
    discount: "$190",
    duration: " 25 hours 20 minutes",
    lessons: "40 lessons",
    prof: "Mahmoud Ahmed",
  },
];
export  const plans = [
    {
      id: 1,
      name: "Basic",
      price: "$49",
      duration: "per month",
      features: ["Access to 5 courses", "Community support", "Basic resources"],
    },
    {
      id: 2,
      name: "Pro",
      price: "$99",
      duration: "per month",
      features: ["All Basic features", "Access to 20 courses", "Premium resources", "1-on-1 Mentorship"],
    },
    {
      id: 3,
      name: "Master",
      price: "$149",
      duration: "per month",
      features: ["All Pro features", "Unlimited courses", "Certification", "Career support"],
    },
  ];
