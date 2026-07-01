/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ClubSettings,
  Announcement,
  ClubEvent,
  Publication,
  Project,
  ExecutiveMember,
  FounderProfile,
  AdvisorMember,
  AwardItem,
  GalleryItem,
  ConstitutionArticle,
  ClubHistorySection,
  HomeStat,
  AdminUser,
  TransferLog
} from "./types";

export const initialSettings: ClubSettings = {
  clubName: "AL-AMIN ACADEMY MATH & SCIENCE CLUB",
  institution: "Al-Amin Academy School & College",
  established: "31 August 2025",
  mottoBangla: "জ্ঞানই আলো, আলোকেই পথ",
  mottoEnglish: "Knowledge is Light, Light Leads the Way",
  logoUrl: "",
  email: "info.aaamsc@gmail.com",
  phone: "+880 1712-345678",
  address: "Al-Amin Academy Campus, Main Road, Chandpur, Bangladesh",
  facebookUrl: "https://facebook.com/aaamsc",
  youtubeUrl: "https://youtube.com/aaamsc",
  twitterUrl: "https://twitter.com/aaamsc",
  linkedinUrl: "https://linkedin.com/school/al-amin-academy",
  googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.5621820682054!2d90.6480!3d23.2325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37550e1ef0000001%3A0x6b4f707f4dfd541!2sAl-Amin+Academy%2C+Chandpur!5e0!3m2!1sen!2sbd!4v1700000000000"
};

export const initialStats: HomeStat[] = [
  { id: "stat-1", label: "Active Members", value: "320+", iconName: "Users" },
  { id: "stat-2", label: "Annual Events", value: "15+", iconName: "Calendar" },
  { id: "stat-3", label: "Innovative Projects", value: "45+", iconName: "Lightbulb" },
  { id: "stat-4", label: "National Trophies", value: "12+", iconName: "Trophy" }
];

export const initialHistory: ClubHistorySection[] = [
  {
    id: "hist-1",
    title: "The Inception",
    content: "Al-Amin Academy Math & Science Club (AAAM&S Club) was officially established on 31 August 2025 by a passionate group of students and teachers who envisioned a hub for intellectual growth. The goal was simple: to make science and mathematics enjoyable, practical, and highly engaging.",
    year: "August 2025"
  },
  {
    id: "hist-2",
    title: "First Olympiad Triumph",
    content: "Within months of foundation, our members participated in the Regional Science Olympiad, capturing multiple top spots and establishing the club's presence as an academic powerhouse in Chandpur district.",
    year: "December 2025"
  },
  {
    id: "hist-3",
    title: "Research Wing Activation",
    content: "In early 2026, the club launched its first research and publication unit, guiding students to pen scientific reviews and code initial software prototypes in mathematics and environmental science.",
    year: "February 2026"
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: "ann-1",
    title: "Registration Open: 1st Intra-Academy Science Carnival 2026",
    description: "The biggest science event of the year is here! Join us for Math Olympiad, Physics Quiz, Project Showcasing, and Astronomy Workshops. Register before July 15, 2026.",
    author: "General Secretary",
    date: "2026-06-25",
    category: "Competition Notice",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
    isFeatured: true,
    pdfUrl: "#",
    externalUrl: "https://forms.gle/aaamsc-carnival"
  },
  {
    id: "ann-2",
    title: "Weekly Physics Study Circle: Particle Mechanics",
    description: "Our weekly discussion focusing on Newtonian mechanics and an introduction to special relativity. Conducted by senior advisors of the physics department. Open to all members.",
    author: "Director of Research",
    date: "2026-06-30",
    category: "General Notice",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    isFeatured: false
  },
  {
    id: "ann-3",
    title: "Urgent: Executive Committee Meeting for Annual Budget",
    description: "All Executive Committee members must attend the emergency planning session this Saturday at 10:00 AM in the Math Lab to finalize the budget and resource allocation.",
    author: "President",
    date: "2026-06-28",
    category: "Meeting Notice",
    isFeatured: false
  },
  {
    id: "ann-4",
    title: "Membership Drive 2026: Recruitments Extended",
    description: "Due to high demand, the online portal for new memberships is extended until July 10, 2026. Students from Grade 8 to 12 are encouraged to apply and explore their scientific potential.",
    author: "Membership Committee",
    date: "2026-06-20",
    category: "Membership Notice",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    isFeatured: false
  },
  {
    id: "ann-5",
    title: "Emergency Campus Lab Maintenance Notice",
    description: "The Science and Robotics Club Lab will remain closed for bi-annual calibration and safety checks from July 2 to July 5, 2026. All active project teams must clear their tables.",
    author: "Lab Administrator",
    date: "2026-06-29",
    category: "Emergency Notice",
    isFeatured: false
  },
  {
    id: "ann-6",
    title: "New Research Paper Submissions Invited for 'The Catalyst' Journal",
    description: "The Publication Unit invites high-school researchers to submit draft papers on Math Modeling, Environmental Science, and Applied Physics. Accepted works will be published in our December Journal.",
    author: "Editor-in-Chief",
    date: "2026-06-15",
    category: "Executive Notice",
    isFeatured: false,
    pdfUrl: "#"
  }
];

export const initialEvents: ClubEvent[] = [
  {
    id: "evt-1",
    title: "National Math Camp 2026 Preparation Workshop",
    type: "Workshop",
    date: "2026-07-10",
    time: "10:00 AM - 1:00 PM",
    location: "Auditorium Hall, Al-Amin Academy",
    description: "Intensive training session for students preparing for the National Math Olympiad. We will cover Combinatorics, Number Theory, Geometry, and Advanced Algebra formulas.",
    speakerOrOrganizer: "Prof. Dr. Rafiqul Islam (Advisory Panel)",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    status: "Upcoming"
  },
  {
    id: "evt-2",
    title: "Robotics and Arduino Crash Course",
    type: "Workshop",
    date: "2026-07-22",
    time: "02:00 PM - 5:00 PM",
    location: "Robotics Lab, Floor 3",
    description: "Learn how to program microcontrollers, use breadboards, connect ultrasonic sensors, and build your very first obstacle-avoiding vehicle from scratch.",
    speakerOrOrganizer: "Engr. Tasnim Ahmed (Lead Roboticist)",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    status: "Upcoming"
  },
  {
    id: "evt-3",
    title: "Astronomy Night & Sky Observation",
    type: "Seminar",
    date: "2026-06-12",
    time: "07:30 PM - 10:30 PM",
    location: "Academy Main Roof Deck",
    description: "Stargazing and lunar mapping event. Utilizing our school's 114mm Newtonian reflector telescope to capture Jupiter's moons and ring details of Saturn.",
    speakerOrOrganizer: "Sheikh Md. Naim (Club Founder & Astronomy Enthusiast)",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    status: "Completed"
  },
  {
    id: "evt-4",
    title: "Intra-Academy Science & Technology Fair 2025",
    type: "Science Fair",
    date: "2025-11-15",
    time: "09:00 AM - 4:00 PM",
    location: "Academy Ground Field",
    description: "Our premier science exhibition with over 35 active model displays, including automated irrigation units, eco-friendly purifiers, and Python graph helpers.",
    speakerOrOrganizer: "Principal's Advisory Committee",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    status: "Completed"
  }
];

export const initialPublications: Publication[] = [
  {
    id: "pub-1",
    title: "Mathematical Modeling of Epidemic Propagation in Semi-Isolated Academic Environments",
    type: "Research Paper",
    authors: "Sheikh Md. Naim, Jubair Hossain",
    date: "2026-05-18",
    abstract: "This paper analyzes disease transmission dynamics using an adjusted SIR model adapted specifically for residential educational centers, focusing on quarantine zones and hybrid classes.",
    pdfUrl: "#",
    downloadCount: 42
  },
  {
    id: "pub-2",
    title: "AAAM&S Club Annual Newsletter 'Catalyst' - Issue 1",
    type: "Newsletter",
    authors: "Editorial Board, Al-Amin Academy Math & Science Club",
    date: "2025-12-31",
    abstract: "The inaugural newsletter documenting the founding details, introductory workshops, executive logs, and visual highlight boards of 2025.",
    pdfUrl: "#",
    downloadCount: 118
  },
  {
    id: "pub-3",
    title: "Low-Cost Automated Solar Tracking System for Coastal Chandpur Schools",
    type: "Journal",
    authors: "Md. Golam Kibria, Mushfiqul Alam",
    date: "2026-03-10",
    abstract: "Exploring an optimized, light-dependent resistor (LDR) based sun-tracking bracket designed with recyclable polymers to increase solar efficiency by 24% for remote institutions.",
    pdfUrl: "#",
    downloadCount: 65
  },
  {
    id: "pub-4",
    title: "High School Introductory Guide to Competitive Coding & Graph Traversal",
    type: "Article",
    authors: "Zubayer Hossain",
    date: "2026-04-05",
    abstract: "A highly intuitive, visual blueprint teaching graph databases, BFS, DFS algorithms, and custom dynamic matrices tailored for high-school competitive coders.",
    pdfUrl: "#",
    downloadCount: 89
  }
];

export const initialProjects: Project[] = [
  {
    id: "prj-1",
    title: "EcoSense: IoT-Based Air and Water Quality Monitoring Node",
    innovators: "Mushfiqul Alam, Md. Golam Kibria",
    date: "2026-04-12",
    description: "An environmental analysis rig using ESP8266 and multi-sensors (MQ135, DHT11, pH Probe) connected to a public dashboard tracking particulate parameters on campus in real-time.",
    category: "Robotics",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    isFeatured: true,
    githubUrl: "https://github.com/aaamsc/ecosense"
  },
  {
    id: "prj-2",
    title: "GraphCalc: Educational Dynamic Graph Solver & Matrix Visualizer",
    innovators: "Sheikh Md. Naim, Zubayer Hossain",
    date: "2026-02-20",
    description: "A lightweight web applet written in TypeScript which visually renders network nodes, finds the shortest path using Dijkstra's protocol, and demonstrates matrix operations step-by-step.",
    category: "Computer Science",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    isFeatured: true,
    githubUrl: "https://github.com/aaamsc/graphcalc"
  },
  {
    id: "prj-3",
    title: "Automated Hydroponics Grid with Smart Moisture Feedback",
    innovators: "Faisal Rahman, Farzana Akter (Class 10)",
    date: "2025-10-18",
    description: "A compact bio-chemistry project utilizing water-circulating tubes and micro-submersible pumps that deliver rich nitrogen mixes only when soil moisture falls below 40%.",
    category: "Biology",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
    isFeatured: false
  }
];

export const initialExecutives: ExecutiveMember[] = [
  {
    id: "exec-1",
    name: "Md. Tanvir Rahman",
    position: "President",
    department: "Science Department (HSC Candidate)",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    shortBio: "Tanvir is an astronomy expert and coordinator of district level science olympiads. He oversees overall operations and liaises with institutional heads.",
    email: "president.aaamsc@gmail.com",
    academicYear: "Class 12",
    order: 1
  },
  {
    id: "exec-2",
    name: "Afsana Mimi",
    position: "Vice President",
    department: "Mathematics Division (HSC)",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
    shortBio: "Afsana specializes in Combinatorics and algebra training. She heads our daily curriculum planning and female STEM student outreach programs.",
    email: "vp.aaamsc@gmail.com",
    academicYear: "Class 12",
    order: 2
  },
  {
    id: "exec-3",
    name: "Sajidul Islam",
    position: "General Secretary",
    department: "Computer Club Representative",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
    shortBio: "Sajidul is the organizer-in-chief, coordinating executive logs, handling external communications, and managing our membership drive portals.",
    email: "gs.aaamsc@gmail.com",
    academicYear: "Class 11",
    order: 3
  },
  {
    id: "exec-4",
    name: "Taskin Ahmed",
    position: "Treasurer",
    department: "Business & Applied Math Core",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80",
    shortBio: "Taskin manages the club funds, membership fees, sponsorship invoices, and prepares budget statements for the Advisory Board audits.",
    email: "treasurer.aaamsc@gmail.com",
    academicYear: "Class 11",
    order: 4
  },
  {
    id: "exec-5",
    name: "Nabila Tabassum",
    position: "Director",
    department: "Publications & Content Unit",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80",
    shortBio: "Nabila heads the newsletter drafting panel and evaluates peer science reviews submitted by high school candidates.",
    academicYear: "Class 11",
    order: 5
  },
  {
    id: "exec-6",
    name: "Ismail Hossain",
    position: "Convener",
    department: "Event Management & Logistics Division",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80",
    shortBio: "Ismail directs volunteer allocation, venue coordination, seating setups, and tech support during large scale science exhibitions.",
    academicYear: "Class 10",
    order: 6
  }
];

export const initialFounders: FounderProfile[] = [
  {
    id: "fnd-1",
    name: "শেখ মোঃ নাঈম",
    designation: "Founder Member, AAAM&S Club",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    quote: "গণিত ও বিজ্ঞান কোনো মুখস্থ বিদ্যা নয়, এটি সৃষ্টিশীলতার চূড়ান্ত আনন্দ।",
    message: "আমাদের মূল লক্ষ্য ছিল একাডেমি ক্যাম্পাসে মুখস্থ করার সনাতন ধারা ভেঙে শিক্ষার্থীদের বাস্তবমুখী বৈজ্ঞানিক গবেষণায় যুক্ত করা। আমরা যখন ৩১ আগস্ট ২০২৩ তারিখে প্রথম এটার পরিকল্পনা হাতে নিই এবং ২০২৫-এ আনুষ্ঠানিকভাবে প্রতিষ্ঠা করি, তখন এটি কেবলই একটি ধারণা ছিল। আজ তা একটি পূর্ণাঙ্গ বাতিঘর।",
    contribution: "Co-authored first mathematics and physics syllabus, managed astronomy observation setups, and drafted original club constitution.",
    order: 1
  },
  {
    id: "fnd-2",
    name: "মোঃ গোলাম কিবরিয়া",
    designation: "Founder Member, AAAM&S Club",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
    quote: "প্রযুক্তি এবং গবেষণাই আমাদের দেশের ভবিষ্যৎ উন্নয়নের মেরুদণ্ড।",
    message: "বিজ্ঞানের আসল সৌন্দর্য হলো এটি আমাদের প্রশ্ন করতে শেখায়। আল-আমিন একাডেমির শিক্ষার্থীদের মাঝে বৈজ্ঞানিক অনুসন্ধিৎসা জাগিয়ে তোলার ক্ষেত্রে এই ক্লাব ঐতিহাসিক ভূমিকা রাখবে বলে আমার বিশ্বাস। আমরা প্রথম ল্যাবরেটরি ড্রাফটিং এবং হার্ডওয়্যার রিসোর্সিং পরিচালনা করি।",
    contribution: "Pioneered Arduino/Robotics labs, donation systems, and secured first educational grants for core hardware displays.",
    order: 2
  },
  {
    id: "fnd-3",
    name: "মুশফিকুল আলম",
    designation: "Founder Member, AAAM&S Club",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80",
    quote: "সমস্যার মাঝেই লুকিয়ে থাকে উদ্ভাবনের সেরা সমাধান।",
    message: "জলবায়ু পরিবর্তন এবং পরিবেশ রক্ষায় বিজ্ঞানের প্রয়োগ আমাদের অন্যতম প্রধান উদ্দেশ্য ছিল। আমরা শিক্ষার্থীদের চন্দ্রভাগ নদী এবং উপকূলীয় জেলা চাঁদপুরের পরিবেশ রক্ষায় বৈজ্ঞানিক প্রজেক্ট তৈরিতে উদ্বুদ্ধ করেছি। এই ধারা অব্যাহত থাকবে বলে আমি আশাবাদী।",
    contribution: "Established the Environmental & Green Science program; pioneered ecological monitoring nodes.",
    order: 3
  },
  {
    id: "fnd-4",
    name: "জুবায়ের হোসেন",
    designation: "Founder Member & Tech Lead, AAAM&S Club",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80",
    quote: "কোডিং এবং গণিতের মেলবন্ধনই ভবিষ্যতের নতুন দিগন্ত উন্মোচন করবে।",
    message: "ডিজিটাল অগ্রগতির এই যুগে শিক্ষার্থীদের জন্য প্রোগ্রামিং অত্যন্ত জরুরি। আমাদের উদ্দেশ্য ছিল কম্পিউটার বিজ্ঞান ও তথ্য প্রযুক্তির ব্যবহার ক্লাবের প্রতিটি ক্রিয়াকলাপে নিয়ে আসা। আমাদের এই অফিশিয়াল ওয়েব পোর্টালটি সেই স্বপ্ন পূরণেরই একটি পদক্ষেপ।",
    contribution: "Designed the official web platform architecture; integrated code learning bootcamps and competitive math workshops.",
    order: 4
  }
];

export const initialAdvisors: AdvisorMember[] = [
  {
    id: "adv-1",
    name: "Alhaj Md. Harun-Ur-Rashid",
    position: "Principal",
    department: "Administration Executive",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80",
    message: "Our academy's Math & Science Club has unlocked massive creative avenues. We fully support their educational initiatives, helping create leaders of tomorrow.",
    order: 1
  },
  {
    id: "adv-2",
    name: "Mrs. Shahnaz Begum",
    position: "Vice Principal",
    department: "Academic Dean",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
    message: "Science is the gateway to critical reasoning. Seeing our girls and boys building IoT chips and solving olympiad questions fills us with absolute pride.",
    order: 2
  },
  {
    id: "adv-3",
    name: "Mr. Abdul Quddus",
    position: "Assistant Head Teacher",
    department: "Curriculum Affairs",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    order: 3
  },
  {
    id: "adv-4",
    name: "Mr. Ranjit Kumar Das",
    position: "Mathematics Teacher",
    department: "Department Head of Math",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
    order: 4
  },
  {
    id: "adv-5",
    name: "Dr. Farhana Yasmin",
    position: "Science Teacher",
    department: "Senior Biology Instructor",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80",
    order: 5
  }
];

export const initialAwards: AwardItem[] = [
  {
    id: "awd-1",
    title: "Best Member of the Year 2025",
    category: "Best Member Award",
    recipientName: "Tanvir Hossain Joy (Class 10)",
    date: "2025-12-25",
    description: "Awarded to Tanvir for outstanding attendance in all 24 physics circles, organizing logistics for the science fair, and assisting younger students with robotics kits.",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80"
  },
  {
    id: "awd-2",
    title: "Most Innovative Project Award 2026",
    category: "Best Project Award",
    recipientName: "EcoSense Smart Air Node Team",
    date: "2026-05-10",
    description: "Granted to the environmental team for building an IoT carbon-sensing kit and implementing an automated notification buzzer for school corridors.",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
  },
  {
    id: "awd-3",
    title: "Pristine Leadership Excellence",
    category: "Leadership Award",
    recipientName: "Afsana Mimi (Vice President)",
    date: "2026-05-20",
    description: "Recognizing outstanding organizational coordination, securing over 120+ registrations for the district Olympiad training camps and managing active tutor modules.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80"
  },
  {
    id: "awd-4",
    title: "National STEM Innovator Trophy",
    category: "Best Innovator Award",
    recipientName: "Zubayer Hossain & Team",
    date: "2026-02-15",
    description: "Achieved 2nd place in the National high-school programming challenge, recognizing excellence in building local web math utilities.",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80"
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Inaugural Ceremony Ribbon Cutting",
    category: "Event",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    date: "2025-08-31",
    caption: "The grand launch of Al-Amin Academy Math & Science Club on August 31, 2025 with the Honorable Principal."
  },
  {
    id: "gal-2",
    title: "Stargazing Astronomy Lab Session",
    category: "Lab Activity",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    date: "2026-06-12",
    caption: "Students observing celestial patterns using our school's Newtonian telescope."
  },
  {
    id: "gal-3",
    title: "National Math Olympiad Preparation Panel",
    category: "Workshop",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    date: "2026-05-18",
    caption: "Intense discussion on number theories, permutations, and high-school algorithm charts."
  },
  {
    id: "gal-4",
    title: "District Robotics Expo Project Displays",
    category: "Exhibition",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    date: "2025-11-15",
    caption: "Demonstration of student-engineered Arduino rover models during the open science day."
  },
  {
    id: "gal-5",
    title: "Science Fair Team Photo",
    category: "Competition",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    date: "2025-11-15",
    caption: "Co-founders and active volunteers posing with project plaques."
  }
];

export const initialConstitution: ConstitutionArticle[] = [
  {
    id: "con-1",
    chapter: "Chapter 1: Name & Status",
    articleNumber: "Article 1.1",
    title: "Official Title",
    content: "The official name of the organization shall be the 'AL-AMIN ACADEMY MATH & SCIENCE CLUB', frequently referred to as 'AAAM&S Club'. It shall operate as the primary mathematical and scientific student association of Al-Amin Academy School & College."
  },
  {
    id: "con-2",
    chapter: "Chapter 1: Name & Status",
    articleNumber: "Article 1.2",
    title: "Establishment and Affiliation",
    content: "The club is founded on 31 August 2025. It is directly affiliated with the science department and administration of Al-Amin Academy, and operates under institutional guidance."
  },
  {
    id: "con-3",
    chapter: "Chapter 2: Aim & Objectives",
    articleNumber: "Article 2.1",
    title: "Primary Mission Statement",
    content: "The objective of the Club is to foster scientific thinking, clear logic, mathematical problem solving, and innovative project-building among students, transitioning from theoretical recitation to experiential learning."
  },
  {
    id: "con-4",
    chapter: "Chapter 2: Aim & Objectives",
    articleNumber: "Article 2.2",
    title: "Specific Mandates",
    content: "The club is obligated to: (a) Conduct weekly study groups; (b) Host at least one annual Science Carnival/Fair; (c) Train members for National Olympiads; (d) Document and publish research papers; and (e) Nurture technical expertise in robotics and programming."
  },
  {
    id: "con-5",
    chapter: "Chapter 3: Membership Guidelines",
    articleNumber: "Article 3.1",
    title: "Eligibility",
    content: "Any active student from Grade 8 to 12 enrolled at Al-Amin Academy School & College is eligible to apply. Members must exhibit clean academic logs, high interest in mathematics/science, and obey the core code of conduct."
  },
  {
    id: "con-6",
    chapter: "Chapter 3: Membership Guidelines",
    articleNumber: "Article 3.2",
    title: "Roles and Categories",
    content: "Members shall be classified as: (a) General Member; (b) Executive Committee Member; (c) Advisor (Academic Teacher); and (d) Honorary Life Member (such as Founders)."
  },
  {
    id: "con-7",
    chapter: "Chapter 4: Governing Body",
    articleNumber: "Article 4.1",
    title: "The Executive Committee (EC)",
    content: "The Executive Committee is the core executive team responsible for budgeting, events, and asset protection. It consists of: President, Vice President, General Secretary, Treasurer, and designated Directors/Conveners. The maximum tenure of an EC is one academic year."
  },
  {
    id: "con-8",
    chapter: "Chapter 4: Governing Body",
    articleNumber: "Article 4.2",
    title: "The Advisory Board",
    content: "The Advisory Board consists of the Principal, Vice Principal, and senior Math & Science teachers. They possess final veto power on financial budgets, institutional permits, and constitutional modifications."
  },
  {
    id: "con-9",
    chapter: "Chapter 5: Administrative Ownership & System Roles",
    articleNumber: "Article 5.1",
    title: "Super Admin Protocol",
    content: "For continuous transition, the website and operational databases shall be commanded by a single Super Admin, who has exclusive rights to register or remove normal Admins and Editors, edit core settings, and transfer absolute ownership."
  },
  {
    id: "con-10",
    chapter: "Chapter 5: Administrative Ownership & System Roles",
    articleNumber: "Article 5.2",
    title: "Ownership Transfer Policy",
    content: "To support future committee transitions without rebuilds, the current Super Admin must perform an online ownership transfer within the secure admin console. Once confirmed, the receiver gains full permissions and the previous Super Admin is demoted to a regular Admin. All actions are logged."
  }
];

export const initialAdminUsers: AdminUser[] = [
  {
    id: "adm-u1",
    name: "Jubair Hossain",
    email: "jubairjbrjbr@gmail.com",
    role: "Super Admin",
    joinedDate: "2025-08-31",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80"
  },
  {
    id: "adm-u2",
    name: "Sheikh Md. Naim",
    email: "naim.aaamsc@gmail.com",
    role: "Admin",
    joinedDate: "2025-08-31",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
  },
  {
    id: "adm-u3",
    name: "Tanvir Rahman",
    email: "tanvir.aaamsc@gmail.com",
    role: "Editor",
    joinedDate: "2026-01-10",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
  }
];

export const initialTransferLogs: TransferLog[] = [
  {
    id: "log-1",
    fromEmail: "naim.aaamsc@gmail.com",
    toEmail: "jubairjbrjbr@gmail.com",
    date: "2025-09-01 10:15 AM",
    notes: "Initial launch ownership setup as per technology guidelines and founder board agreements."
  }
];
