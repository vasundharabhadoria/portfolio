interface ProjectMetaProps {
  tags: string[];
}

export function ProjectMeta({ tags }: ProjectMetaProps) {
  return (
    <div className="mb-6 flex flex-wrap gap-2.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-border px-3 py-1.5 text-xs text-text-secondary"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
