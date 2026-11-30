import { Check, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import SponsorCta from "@/components/SponsorCta";
import {
  sponsorBenefitGroups,
  sponsorNotes,
  sponsorTiers,
  type BenefitValue,
  type PaidSponsorTierId,
  type SponsorTier,
} from "@/data/event";

const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });

const paidTiers = sponsorTiers.filter((tier): tier is SponsorTier & { id: PaidSponsorTierId } => tier.id !== "comunidad");
const communityTier = sponsorTiers.find((tier) => tier.id === "comunidad");

const tierHeader: Record<PaidSponsorTierId, string> = {
  platinum: "bg-land-sky/40",
  gold: "bg-land-coin",
  silver: "bg-slate-200",
};

const Value = ({ value }: { value: BenefitValue }) => {
  if (value === true) {
    return (
      <>
        <Check className="mx-auto h-5 w-5 text-land-grass" strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">Incluido</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-muted-foreground">
          —
        </span>
        <span className="sr-only">No incluido</span>
      </>
    );
  }
  return <>{value}</>;
};

const rowClass = "border-t border-land-navy/10 odd:bg-white even:bg-land-sky/5";
const labelCell = "sticky left-0 bg-inherit px-4 py-2.5 text-left font-semibold";
const valueCell = "px-4 py-2.5 text-center font-semibold";

const SponsorshipPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pb-20 pt-28">
      <div className="container mx-auto px-4">
        <PageHeader eyebrow="Patrocinio" title={<>Niveles de <span className="text-land-red">Sponsorship</span></>}>
          Compara los beneficios y elige el nivel de participación para tu marca en DevOpsDays Santiago 2027.
        </PageHeader>

        <div className="mb-10 flex justify-center">
          <SponsorCta />
        </div>

        <p className="mb-3 text-center text-sm font-semibold text-muted-foreground sm:hidden">
          Desliza la tabla hacia el lado para ver todos los niveles →
        </p>
        <div className="reveal toy mx-auto max-w-5xl overflow-hidden bg-card">
          {/* `relative` keeps the absolutely positioned sr-only labels inside the scroll container. */}
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-sm sm:text-base">
              <caption className="sr-only">Comparación de beneficios por nivel de sponsorship</caption>
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 bg-land-navy px-4 py-4 text-left font-display text-xl text-white">
                    Beneficios
                  </th>
                  {paidTiers.map((tier) => (
                    <th key={tier.id} scope="col" className={`${tierHeader[tier.id]} px-4 py-4 font-display text-xl text-land-navy`}>
                      <span aria-hidden="true">{tier.emoji}</span> {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className={rowClass}>
                  <th scope="row" className={labelCell}>
                    Cupos disponibles
                  </th>
                  {paidTiers.map((tier) => (
                    <td key={tier.id} className={valueCell}>
                      {tier.slots}
                    </td>
                  ))}
                </tr>
                <tr className={rowClass}>
                  <th scope="row" className={labelCell}>
                    Inversión regular
                  </th>
                  {paidTiers.map((tier) => (
                    <td key={tier.id} className={valueCell}>
                      {tier.price ? clp.format(tier.price) : "Pronto"}
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-land-navy/10 bg-land-coin/50">
                  <th scope="row" className="sticky left-0 bg-inherit px-4 py-3 text-left font-display text-lg font-extrabold">
                    Early Bird
                  </th>
                  {paidTiers.map((tier) => (
                    <td key={tier.id} className="px-4 py-3 text-center font-display text-lg font-extrabold">
                      {tier.earlyBirdPrice ? clp.format(tier.earlyBirdPrice) : "Pronto"}
                    </td>
                  ))}
                </tr>
              </tbody>
              {sponsorBenefitGroups.map((group) => (
                <tbody key={group.title}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={paidTiers.length + 1}
                      className="bg-land-navy px-4 py-2.5 text-left text-sm font-extrabold uppercase tracking-wider text-white"
                    >
                      {group.title}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className={rowClass}>
                      <th scope="row" className={labelCell}>
                        {row.label}
                      </th>
                      {paidTiers.map((tier) => (
                        <td key={tier.id} className={valueCell}>
                          <Value value={row.values[tier.id]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>

        <ul className="mx-auto mt-6 flex max-w-5xl flex-col gap-2 text-sm text-muted-foreground md:flex-row md:flex-wrap md:justify-center md:gap-x-6">
          {sponsorNotes.map((note) => (
            <li key={note} className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-land-navy" aria-hidden="true" />
              {note}
            </li>
          ))}
        </ul>

        {communityTier && (
          <section
            aria-labelledby="community-tier"
            className="reveal toy mx-auto mt-12 flex max-w-5xl flex-col items-center gap-6 bg-[#FFF6E5] p-6 text-center md:flex-row md:text-left"
          >
            <p className="text-5xl" aria-hidden="true">
              {communityTier.emoji}
            </p>
            <div className="flex-1">
              <h2 id="community-tier" className="text-2xl font-extrabold">
                {communityTier.name}
              </h2>
              <p className="font-display text-lg font-bold text-land-red">{communityTier.slots} espacios</p>
              <p className="text-muted-foreground">{communityTier.benefits.join(" · ")}. Escríbenos para conversar.</p>
            </div>
            <SponsorCta className="btn-block btn-sm" />
          </section>
        )}
      </div>
    </main>
    <Footer />
  </div>
);

export default SponsorshipPage;
