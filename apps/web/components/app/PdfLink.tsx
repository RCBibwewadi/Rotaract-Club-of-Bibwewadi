import { Download, FileText } from 'lucide-react';

/**
 * Download button for an announcement's PDF. The file lives on Supabase
 * storage (another origin), where the `download` attribute is ignored, so the
 * `?download=` query asks storage to serve it as an attachment instead.
 */
export default function PdfLink({ url }: { url: string }) {
  return (
    <a
      href={`${url}?download=`}
      className="mt-3 flex items-center gap-2 rounded-xl bg-app-plum/5 px-4 py-3 text-sm font-medium text-app-plum"
    >
      <FileText size={16} className="shrink-0 text-accent" aria-hidden />
      <span className="min-w-0 flex-1 truncate">Attachment (PDF)</span>
      <Download size={16} className="shrink-0 text-app-plum/50" aria-hidden />
    </a>
  );
}
