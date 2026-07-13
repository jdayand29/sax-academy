import { PlayCircle } from "lucide-react";

interface VideoPlaceholderProps {
  title: string;
  youtubeId?: string;
}

export function VideoPlaceholder({ title, youtubeId }: VideoPlaceholderProps) {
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
        <p className="mt-1 px-6 text-xs text-muted">
          Video pendiente de publicar — se podrá incrustar desde YouTube o
          subir un archivo propio desde el panel admin.
        </p>
      </div>
    </div>
  );
}
