import { Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import { event2027 } from "@/data/event";

/** "Quiero ser sponsor": internal paths use the router, external form URLs open in a new tab. */
const SponsorCta = ({ className = "btn-block btn-coin", url = event2027.sponsorFormUrl }: { className?: string; url?: string }) => {
  const content = (
    <>
      <Handshake className="h-5 w-5" aria-hidden="true" />
      Quiero ser sponsor
    </>
  );

  return url.startsWith("/") ? (
    <Link to={url} className={className}>
      {content}
    </Link>
  ) : (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  );
};

export default SponsorCta;
