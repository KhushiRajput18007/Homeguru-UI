export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "are-online-classes-safe-for-students",
    title: "Are Online Classes Safe for Students?",
    category: "Parent Guide",
    readTime: "5 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.jpg",
    excerpt:
      "A practical guide for parents on how verified 1-on-1 tutoring platforms protect student privacy, safety, and academic focus.",
    content: [
      "As online 1-on-1 tutoring becomes mainstream across India, parents rightly ask whether virtual classrooms are safe, distraction-free, and accountable.",
      "On HomeGuru, every tutor undergoes identity verification, academic credential screening, and a live teaching demo evaluation before appearing on the platform.",
      "Unlike unmoderated public video links, all classes run inside authenticated classrooms with parent visibility, attendance logs, and transparent session feedback.",
      "Parents can also sit in on the free 30–45 minute demo session to evaluate teaching quality and rapport before committing.",
    ],
  },
  {
    slug: "why-reading-is-still-one-of-the-most-powerful-skills-a-student-can-develop",
    title: "Why Reading Is Still One of the Most Powerful Skills a Student Can Develop",
    category: "Study Skills",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.jpg",
    excerpt:
      "Deep reading builds comprehension, vocabulary, and analytical stamina across every subject — from Science to Mathematics word problems.",
    content: [
      "In an era of 30-second videos, sustained reading gives students a decisive academic advantage.",
      "Strong readers parse complex exam questions faster, make fewer misreading errors in Maths and Science, and write clearer answers in board and competitive exams.",
    ],
  },
  {
    slug: "why-consistency-beats-talent-in-academic-success",
    title: "Why Consistency Beats Talent in Academic Success",
    category: "Exam Prep",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.jpg",
    excerpt:
      "Small daily study habits and weekly 1-on-1 check-ins compound far more reliably than last-minute cramming.",
    content: [
      "Most students struggle not because of a lack of ability, but because of irregular study cycles and unaddressed doubts.",
      "A structured 1-on-1 weekly routine keeps momentum steady, turns weak chapters into strengths, and removes pre-exam panic.",
    ],
  },
  {
    slug: "the-hidden-cost-of-learning-gaps-and-why-early-intervention-matters",
    title: "The Hidden Cost of Learning Gaps and Why Early Intervention Matters",
    category: "Learning Science",
    readTime: "5 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.jpg",
    excerpt:
      "Missing one foundational concept in Class 7 or 8 often snowballs into exam anxiety in Class 10 and 12.",
    content: [
      "Subjects like Mathematics, Physics, and Chemistry are cumulative. A single unclarified topic — such as linear equations or mole concept — silently blocks later chapters.",
      "With 1-on-1 tutoring, a mentor spots and repairs foundational gaps immediately instead of rushing ahead with a 40-student batch.",
    ],
  },
  {
    slug: "can-ai-replace-teachers-what-students-and-parents-need-to-know",
    title: "Can AI Replace Teachers? What Students and Parents Need to Know",
    category: "EdTech",
    readTime: "6 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.jpg",
    excerpt:
      "AI tools like Guru AI accelerate practice and instant doubt solving — but human mentors provide empathy, accountability, and true inspiration.",
    content: [
      "AI is transforming how students practice problems and revise concepts on demand.",
      "However, real learning happens when an experienced teacher notices hesitation in a student's voice, adapts an explanation in real time, and builds confidence.",
      "At HomeGuru, we combine verified human 1-on-1 tutors with Guru AI practice paths for the best of both worlds.",
    ],
  },
  {
    slug: "how-online-tuition-is-changing-education-in-tier-2-and-tier-3-cities",
    title: "How Online Tuition Is Changing Education in Tier-2 and Tier-3 Cities",
    category: "Education",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.jpg",
    excerpt:
      "Students in Jaipur, Jodhpur, Lucknow, Patna, and Dehradun now access India's top 1-on-1 subject experts from home.",
    content: [
      "Geography no longer limits access to great teachers. Families across Tier-2 and Tier-3 cities can now book IIT, NIT, and board-specialist tutors online.",
      "Zero commute time means more hours for self-study, rest, and extracurriculars.",
    ],
  },
];

export function formatBlogTitleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}
