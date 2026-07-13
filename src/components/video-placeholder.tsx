import { PlayCircle } from "lucide-react";
import { useTranslations } from "next-intl";

interface VideoPlaceholderProps {
  title: string;
  youtubeId?: string;
}

export function VideoPlaceholder({ title, youtubeId }: VideoPlaceholderProps) {
  const t = useTranslations("videoPlaceholder");

  if (youtubeId) {
    return (
      <div className="aspect-video overflow-hidden rounded-2xl border border-border">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-surface-muted text-center">
      <PlayCircle size={36} className="text-muted" />
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="mt-1 px-6 text-xs text-muted">{t("pendingText")}</p>
      </div>
    </div>
  );
}
