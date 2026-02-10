import { useLang } from "@/components/LanguageProvider";
import { slugify } from "@/utils/slugify";
import Link from "next/link";

export function ProjectCard({ data }) {
  const { locale } = useLang();

  // Buat slug manual dari nama project
  const projectSlug = slugify(data.nama_project || "project");

  return (
    <Link
      // URL diarahkan ke /[locale]/task/[tasksSlug]/[tasksId]
      href={`tasks/${projectSlug}/${data.id}`}
    >
      <div className="group relative w-full overflow-hidden rounded-md bg-slate-100 dark:bg-[#1d2125] shadow-md hover:brightness-110 cursor-pointer transition-all active:scale-95 border border-transparent hover:border-chamber-500/30">
        <div className="relative h-20 w-full overflow-hidden">
          {data.bg_image ? (
            <img
              src={data.bg_image}
              alt={data.nama_project}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-orange-600/40 via-[#1d2125] to-[#2c333a]"></div>
          )}
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        <div className="bg-white dark:bg-[#17191c] p-2">
          <h3 className="text-xs font-bold text-black dark:text-[#b6c2cf] truncate group-hover:text-orange-500 transition-colors">
            {data.nama_project}
          </h3>
        </div>
      </div>
    </Link>
  );
}
