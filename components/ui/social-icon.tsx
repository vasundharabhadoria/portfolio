import { Github, Linkedin, Mail, FileText, type LucideIcon } from "lucide-react";
import type { SocialLink } from "@/types";

const ICONS: Record<SocialLink["icon"], LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  "file-text": FileText,
};

interface SocialIconProps {
  icon: SocialLink["icon"];
  className?: string;
}

export function SocialIcon({ icon, className }: SocialIconProps) {
  const Icon = ICONS[icon];
  return <Icon className={className} aria-hidden="true" />;
}
