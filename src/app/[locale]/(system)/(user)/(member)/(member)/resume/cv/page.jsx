"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Download,
  Share2,
  Edit,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Globe,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  BadgeCheck,
  Calendar
} from "lucide-react";

export default function CVPage() {
  
  // --- DUMMY DATA ---
  const USER_PROFILE = {
    name: "Rizky Fauzan",
    role: "Frontend Developer Enthusiast",
    location: "Jakarta Selatan, Indonesia",
    email: "rizky.fauzan@student.edu",
    phone: "+62 812-3456-7890",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2662&auto=format&fit=crop",
    about: "Mahasiswa tingkat akhir jurusan Teknik Informatika dengan passion kuat di pengembangan web Front-end. Berpengalaman menggunakan React.js dan Tailwind CSS dalam berbagai proyek kampus. Memiliki kemampuan komunikasi yang baik dan cepat beradaptasi dengan teknologi baru. Sedang mencari kesempatan magang untuk menerapkan ilmu dan berkontribusi nyata.",
    skills: [
      "React.js", "Next.js", "TypeScript", "Tailwind CSS", "Figma", "Git/GitHub", "REST API", "Responsive Design"
    ],
    languages: [
      { name: "Bahasa Indonesia", level: "Native" },
      { name: "Bahasa Inggris", level: "Conversational (B2)" }
    ]
  };

  const EXPERIENCES = [
    {
      id: 1,
      role: "Ketua Divisi Web Development",
      company: "Himpunan Mahasiswa Informatika",
      type: "Organisasi",
      date: "Jan 2023 - Sekarang",
      description: [
        "Memimpin tim beranggotakan 5 orang untuk meremajakan website himpunan.",
        "Mengadakan workshop React.js dasar untuk mahasiswa baru.",
        "Mengelola deployment website menggunakan Vercel."
      ]
    },
    {
      id: 2,
      role: "Freelance Web Developer",
      company: "Projects.co.id",
      type: "Freelance",
      date: "Jun 2023 - Des 2023",
      description: [
        "Membangun landing page responsif untuk klien UMKM lokal.",
        "Mengoptimalkan performa website hingga mencapai skor Lighthouse 90+.",
        "Berkomunikasi langsung dengan klien untuk revisi desain."
      ]
    }
  ];

  const EDUCATION = [
    {
      id: 1,
      school: "Universitas Teknologi Digital",
      degree: "S1 Teknik Informatika",
      date: "2021 - Sekarang",
      grade: "IPK: 3.85/4.00",
      activities: "Anggota Klub Programming, Finalis Gemastik 2023"
    },
    {
      id: 2,
      school: "SMK Negeri 1 Jakarta",
      degree: "Rekayasa Perangkat Lunak",
      date: "2018 - 2021",
      grade: "Lulusan Terbaik",
      activities: ""
    }
  ];

  const CERTIFICATES = [
    { name: "Dicoding: Belajar Membuat Aplikasi Web dengan React", issuer: "Dicoding Indonesia", date: "2023" },
    { name: "Google Data Analytics Professional Certificate", issuer: "Coursera", date: "2022" },
    { name: "Sertifikasi Kompetensi Junior Web Developer", issuer: "BNSP", date: "2021" }
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8 space-y-8">
      
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Curriculum Vitae</h1>
          <p className="text-gray-500 mt-1">
            Profil profesional dan riwayat pengalaman Anda.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors shadow-sm">
            <Share2 className="size-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors shadow-sm">
            <Edit className="size-4" />
            <span className="hidden sm:inline">Edit CV</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#F04E30] to-[#F9A01B] text-white rounded-xl font-medium shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:opacity-95 transition-all">
            <Download className="size-5" />
            <span>Unduh PDF</span>
          </button>
        </div>
      </div>

      {/* 2. CONTENT GRID (Left: Profile, Right: Details) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* --- LEFT COLUMN: PROFILE CARD (Span 4) --- */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            
            {/* Profile Header */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-32 h-32 mb-4">
                <Image
                  src={USER_PROFILE.avatar}
                  alt={USER_PROFILE.name}
                  fill
                  className="object-cover rounded-full border-4 border-orange-50"
                />
                <div className="absolute bottom-1 right-1 bg-green-500 border-2 border-white w-5 h-5 rounded-full" title="Open to Work"></div>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{USER_PROFILE.name}</h2>
              <p className="text-[#F04E30] font-medium text-sm mt-1">{USER_PROFILE.role}</p>
              
              <div className="flex items-center gap-1.5 text-gray-500 text-sm mt-2">
                <MapPin className="size-3.5" />
                {USER_PROFILE.location}
              </div>
            </div>

            <div className="border-t border-gray-100 my-6"></div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Kontak</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#F04E30] transition-colors cursor-pointer group">
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-orange-50 group-hover:text-[#F04E30] transition-colors">
                    <Mail className="size-4" />
                  </div>
                  <span className="truncate">{USER_PROFILE.email}</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#F04E30] transition-colors cursor-pointer group">
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-orange-50 group-hover:text-[#F04E30] transition-colors">
                    <Phone className="size-4" />
                  </div>
                  <span>{USER_PROFILE.phone}</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#F04E30] transition-colors cursor-pointer group">
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-orange-50 group-hover:text-[#F04E30] transition-colors">
                    <Linkedin className="size-4" />
                  </div>
                  <span>linkedin.com/in/rizkyfauzan</span>
                </li>
                 <li className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#F04E30] transition-colors cursor-pointer group">
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-orange-50 group-hover:text-[#F04E30] transition-colors">
                    <Globe className="size-4" />
                  </div>
                  <span>rizkyfauzan.dev</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-100 my-6"></div>

            {/* Hard Skills */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Keahlian</h3>
              <div className="flex flex-wrap gap-2">
                {USER_PROFILE.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded-lg border border-gray-100 hover:border-orange-200 hover:bg-orange-50 hover:text-[#F04E30] transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 my-6"></div>

            {/* Languages */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Bahasa</h3>
              <ul className="space-y-3">
                {USER_PROFILE.languages.map((lang) => (
                  <li key={lang.name} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700 font-medium">{lang.name}</span>
                    <span className="text-gray-400 text-xs">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>


        {/* --- RIGHT COLUMN: DETAILS (Span 8) --- */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* 1. About Me */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-[#F04E30] to-[#F9A01B] rounded-full block"></span>
              Tentang Saya
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {USER_PROFILE.about}
            </p>
          </div>

          {/* 2. Experience */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-[#F04E30] to-[#F9A01B] rounded-full block"></span>
              Pengalaman
            </h3>
            <div className="space-y-8">
              {EXPERIENCES.map((exp, index) => (
                <div key={exp.id} className="relative pl-6 md:pl-0">
                   {/* Timeline Connector (Desktop Only) */}
                   {index !== EXPERIENCES.length - 1 && (
                      <div className="hidden md:block absolute left-[19px] top-10 bottom-[-20px] w-0.5 bg-gray-100"></div>
                   )}
                   
                   <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                      {/* Icon */}
                      <div className="hidden md:flex flex-none items-center justify-center w-10 h-10 rounded-full bg-orange-50 text-[#F04E30] border border-orange-100 z-10">
                        <Briefcase className="size-5" />
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 mb-2">
                           <div>
                             <h4 className="text-base font-bold text-gray-900">{exp.role}</h4>
                             <p className="text-sm font-medium text-gray-600">{exp.company} <span className="text-gray-300 mx-1">•</span> <span className="text-gray-500 font-normal">{exp.type}</span></p>
                           </div>
                           <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F04E30] bg-orange-50 px-2.5 py-1 rounded-full w-fit h-fit">
                             <Calendar className="size-3.5" />
                             {exp.date}
                           </div>
                        </div>
                        <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-gray-600 mt-3">
                           {exp.description.map((desc, i) => (
                             <li key={i}>{desc}</li>
                           ))}
                        </ul>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Education */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-[#F04E30] to-[#F9A01B] rounded-full block"></span>
              Pendidikan
            </h3>
            <div className="space-y-6">
              {EDUCATION.map((edu) => (
                 <div key={edu.id} className="flex gap-4">
                    <div className="flex-none mt-1">
                       <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-500">
                          <GraduationCap className="size-5" />
                       </div>
                    </div>
                    <div className="flex-1">
                       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                          <h4 className="text-base font-bold text-gray-900">{edu.school}</h4>
                          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md w-fit">{edu.date}</span>
                       </div>
                       <p className="text-sm text-[#F04E30] font-medium">{edu.degree}</p>
                       <div className="flex items-center gap-3 mt-1.5 text-sm text-gray-600">
                          <span>{edu.grade}</span>
                       </div>
                       {edu.activities && (
                         <p className="text-xs text-gray-500 mt-2">
                           <span className="font-semibold">Aktivitas:</span> {edu.activities}
                         </p>
                       )}
                    </div>
                 </div>
              ))}
            </div>
          </div>

          {/* 4. Certificates */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
               <span className="w-1 h-6 bg-gradient-to-b from-[#F04E30] to-[#F9A01B] rounded-full block"></span>
              Sertifikasi & Penghargaan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CERTIFICATES.map((cert, idx) => (
                <div key={idx} className="flex gap-3 p-3 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50/30 transition-colors group">
                   <div className="mt-1">
                     <BadgeCheck className="size-5 text-gray-400 group-hover:text-[#F04E30] transition-colors" />
                   </div>
                   <div>
                     <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#F04E30] transition-colors line-clamp-2 leading-tight">
                       {cert.name}
                     </h4>
                     <p className="text-xs text-gray-500 mt-1">
                       {cert.issuer} • {cert.date}
                     </p>
                   </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}