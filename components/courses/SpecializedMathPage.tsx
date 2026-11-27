"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronRight,
  BookOpen,
  CheckCircle2,
  FileText,
  MessageCircle,
  Star,
  Users,
  Clock,
  Target,
  TrendingUp,
  Award,
  Lightbulb,
} from "lucide-react";

const levels = [
  {
    icon: "🎯",
    title: "O Level / IGCSE Mathematics",
    description:
      "Cambridge syllabus with topical questions, structured paper practice, and exam technique mastery.",
  },
  {
    icon: "📐",
    title: "A Level Mathematics",
    description:
      "Pure Mathematics, Statistics & Mechanics — deep conceptual coverage with past-paper sessions.",
  },
  {
    icon: "🏫",
    title: "Intermediate Mathematics",
    description:
      "FSc & ICS Mathematics with board-focused preparation, notes, and regular assessments.",
  },
  {
    icon: "🚀",
    title: "Entry Test Mathematics",
    description:
      "MDCAT, ECAT & NET Mathematics — speed, accuracy drills and targeted topic coverage.",
  },
  {
    icon: "🎓",
    title: "University Mathematics",
    description:
      "Calculus, Linear Algebra, Differential Equations, and more for university-level students.",
  },
  {
    icon: "🏆",
    title: "University Admission Test",
    description:
      "Focused preparation for admission tests at top universities across Pakistan.",
  },
];

const highlights = [
  {
    icon: Lightbulb,
    title: "Conceptual Understanding",
    description:
      "We don't just teach formulas — we build deep understanding through step-by-step problem solving.",
  },
  {
    icon: Target,
    title: "Exam Techniques",
    description:
      "Learn how to approach exam questions strategically and manage time effectively.",
  },
  {
    icon: TrendingUp,
    title: "Past-Paper Practice",
    description:
      "Extensive practice with past papers from Cambridge, FBISE, and university admission tests.",
  },
  {
    icon: Award,
    title: "Regular Assessments",
    description:
      "Frequent tests and individual feedback to track progress and address weak areas.",
  },
];

const documentsRequired = [
  "Most Recent Result Card / Transcript",
  "Copy of Student CNIC / B-Form",
  "Copy of Parent / Guardian CNIC",
  "1 Passport Size Photograph",
];

const whatsappMessage = encodeURIComponent(
  "Hello Smart Study Center, I am interested in enrolling in the Specialized Mathematics Classes. Please provide more details about the program, schedule, and fees."
);

export default function SpecializedMathPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-500 flex-wrap">
            <li>
              <Link
                href="/"
                className="hover:text-[#C71585] transition-colors py-1 inline-block"
              >
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-4 h-4 text-gray-400 inline" />
            </li>
            <li>
              <Link
                href="/courses"
                className="hover:text-[#C71585] transition-colors py-1 inline-block font-medium"
              >
                Courses
              </Link>
            </li>
            <li>
              <ChevronRight className="w-4 h-4 text-gray-400 inline" />
            </li>
            <li
              className="font-semibold text-gray-800"
              aria-current="page"
            >
              Specialized Mathematics Classes
            </li>
          </ol>
        </nav>

        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#C71585]/10 text-[#C71585] mb-4">
            <BookOpen className="w-4 h-4" />
            Mathematics
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Specialized{" "}
            <span className="text-[#C71585]">Mathematics</span> Classes
          </h1>

          <p className="text-gray-600 text-base sm:text-lg max-w-3xl leading-relaxed mb-6">
            Specialized Mathematics classes are designed for students who want
            to develop strong mathematical concepts, improve problem-solving
            skills, and achieve better academic results.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
              <span className="font-semibold text-gray-800">4.9</span>
              <span>Rating</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-gray-400" />
              <span className="font-semibold text-gray-800">1200+</span>
              <span>Students</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="font-semibold text-gray-800">Flexible</span>
              <span>Schedule</span>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#C71585]" />
                About the Program
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We offer specialized Mathematics preparation for O Level/IGCSE
                Mathematics, A Level Mathematics, Intermediate Mathematics,
                Entry Test preparation, University Mathematics, and University
                Admission Test Mathematics. Our classes focus on conceptual
                understanding, step-by-step problem solving, exam techniques,
                past-paper practice, regular assessments, and individual
                guidance. The aim is to build confidence in Mathematics and
                prepare students effectively for their academic and university
                goals.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                Whether you are struggling with basic concepts or aiming for top
                marks, our subject-specialist Mathematics teachers provide
                personalized support at every level.
              </p>
            </motion.div>

            {/* Levels We Cover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#C71585]" />
                Levels We Cover
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {levels.map((level, i) => (
                  <motion.div
                    key={level.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05 }}
                    className="flex gap-3 p-4 rounded-xl bg-gray-50 hover:bg-[#C71585]/5 border border-gray-100 hover:border-[#C71585]/20 transition-all duration-200"
                  >
                    <span className="text-2xl shrink-0 mt-0.5">
                      {level.icon}
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">
                        {level.title}
                      </h3>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {level.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* What Makes Us Different */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#C71585]" />
                Our Teaching Approach
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {highlights.map((item, i) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#C71585]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon className="w-4 h-4 text-[#C71585]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Enroll CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-[#C71585] to-[#a0116b] rounded-2xl p-6 text-white shadow-lg shadow-[#C71585]/20"
            >
              <h3 className="text-lg font-bold mb-1">Ready to Enroll?</h3>
              <p className="text-white/80 text-sm mb-5">
                Contact us now and our team will guide you to the right
                Mathematics level.
              </p>
              <a
                href={`https://wa.me/923000412637?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-white text-[#C71585] font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full mt-3 border border-white/40 text-white font-semibold py-3 rounded-xl hover:bg-white/10 transition-colors text-sm"
              >
                Send Inquiry
              </Link>
            </motion.div>

            {/* Program Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Program Details</h3>
              <div className="space-y-3 text-sm">
                {[
                  { label: "Category", value: "Mathematics" },
                  { label: "Level", value: "O Level to University" },
                  {
                    label: "Duration",
                    value: "Flexible (Based on Level & Exam Schedule)",
                  },
                  { label: "Mode", value: "Online & On-campus" },
                  { label: "Eligibility", value: "O Level through University" },
                  { label: "Fee", value: "Contact for Details" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between items-start gap-2 py-2.5 border-b border-gray-100 last:border-0"
                  >
                    <span className="text-gray-500 shrink-0">{item.label}</span>
                    <span className="font-medium text-gray-900 text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Documents Required */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C71585]" />
                Documents Required
              </h3>
              <ul className="space-y-2.5">
                {documentsRequired.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#C71585] shrink-0 mt-0.5" />
                    <span className="text-gray-600">{doc}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-[#C71585]/10 via-white to-[#C71585]/10 border border-[#C71585]/20 rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Build Your{" "}
            <span className="text-[#C71585]">Mathematics Confidence</span> Today
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            From O Level to University — our expert Mathematics teachers are
            ready to guide you every step of the way.
          </p>
          <a
            href={`https://wa.me/923000412637?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#C71585] hover:bg-[#a0116b] text-white font-bold rounded-xl transition-colors shadow-lg shadow-[#C71585]/25 text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Enroll via WhatsApp
          </a>
        </motion.div>
      </div>
    </main>
  );
}
