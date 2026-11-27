import { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema, courseSchema } from "@/lib/schema";
import SpecializedMathPage from "@/components/courses/SpecializedMathPage";

export const metadata: Metadata = {
  title:
    "Specialized Mathematics Classes – O Level to University | Smart Study Center",
  description:
    "Expert Mathematics classes for O Level/IGCSE, A Level, Intermediate, Entry Test (MDCAT/ECAT), University, and Admission Test preparation. Conceptual understanding, past-paper practice & individual guidance.",
  keywords:
    "specialized mathematics, O Level maths tutor, A Level maths, FSc mathematics, entry test maths, university maths tuition, MDCAT maths, ECAT maths, smart study center",
  openGraph: {
    title: "Specialized Mathematics Classes | Smart Study Center",
    description:
      "Build strong mathematical concepts from O Level to University level with expert tutors at Smart Study Center.",
    url: "https://www.smartstudycenter.com/courses/specialized-mathematics",
    type: "website",
  },
  alternates: {
    canonical:
      "https://www.smartstudycenter.com/courses/specialized-mathematics",
  },
};

export default function SpecializedMathematicsPage() {
  const jsonLdCourse = courseSchema({
    title: "Specialized Mathematics Classes",
    description:
      "Specialized Mathematics classes for O Level, A Level, Intermediate, Entry Test, University, and Admission Test preparation with expert guidance.",
    category: "Mathematics",
    level: "O Level to University",
    duration: "Flexible",
    price: "Contact Us",
    rating: 4.9,
    students: "1200+",
  });

  const jsonLdBreadcrumb = breadcrumbSchema([
    { name: "Home", url: "https://www.smartstudycenter.com" },
    { name: "Courses", url: "https://www.smartstudycenter.com/courses" },
    {
      name: "Specialized Mathematics Classes",
      url: "https://www.smartstudycenter.com/courses/specialized-mathematics",
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([jsonLdCourse, jsonLdBreadcrumb]),
        }}
      />
      <SpecializedMathPage />
    </>
  );
}
