import Link from "next/link";
import { Github } from "lucide-react";

interface ProjectLinksProps {
  githubUrl: string;
}

export function ProjectLinks({ githubUrl }: ProjectLinksProps) {
  return (
    <div className="mt-6">
      <Link
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text-secondary transition-all duration-300 ease-premium hover:border-moss hover:bg-[rgba(122,132,80,0.08)] hover:text-text"
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        View Code
      </Link>
    </div>
  );
}