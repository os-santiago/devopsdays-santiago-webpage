import { Send } from "lucide-react";
import NotifyDialog from "@/components/NotifyDialog";
import { event2027, type Status } from "@/data/event";

/** The CFP call-to-action, driven by `event2027.cfp`. */
const CfpCta = ({ status = event2027.cfp, className = "btn-block" }: { status?: Status; className?: string }) => {
  if (status === "open") {
    return (
      <a href={event2027.cfpUrl} target="_blank" rel="noopener noreferrer" className={className}>
        <Send className="h-5 w-5" aria-hidden="true" />
        Postula tu charla
      </a>
    );
  }

  if (status === "closed") {
    return (
      <button type="button" disabled className={className}>
        CFP cerrado
      </button>
    );
  }

  return <NotifyDialog topic="cfp" className={className} />;
};

export default CfpCta;
