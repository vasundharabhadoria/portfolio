interface ProjectChallengeProps {
  label: string;
  description: string;
}

export function ProjectChallenge({ label, description }: ProjectChallengeProps) {
  return (
    <div className="border-l-2 border-clay pl-4 text-sm leading-relaxed text-text-secondary">
      <span className="font-semibold text-text">{label} — </span>
      {description}
    </div>
  );
}
