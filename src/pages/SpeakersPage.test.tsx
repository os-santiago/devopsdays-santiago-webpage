import { afterEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SpeakersPage, { SpeakersContent } from "@/pages/SpeakersPage";
import { renderWithRouter } from "@/test/test-utils";
import { event2027, type AgendaItem, type Speaker } from "@/data/event";

const originalCfp = event2027.cfp;

afterEach(() => {
  event2027.cfp = originalCfp;
});

const sessions: AgendaItem[] = [
  { id: "keynote-session", time: "09:00", title: "El futuro de DevOps", speakerIds: ["ada"], type: "keynote", room: "main", description: "Una mirada al futuro.", topics: ["Cultura"] },
  { id: "sponsor-session", time: "10:30", title: "DevOps a escala", speakerIds: ["grace"], type: "talk", room: "main", description: "Experiencias a escala.", topics: ["Plataforma"] },
  { id: "accepted-session", time: "12:00", title: "Operaciones simples", speakerIds: ["linus", "grace"], type: "talk", room: "room-a", description: "Menos complejidad.", topics: ["SRE"] },
  { id: "second-session", time: "15:00", title: "Sistemas mantenibles", speakerIds: ["linus"], type: "talk", room: "main", description: "Cómo mantener sistemas.", topics: ["Diseño"] },
];

const speakerList: Speaker[] = [
  { id: "ada", category: "keynote", name: "Ada", role: "Referente DevOps", photo: "/ada.jpg", banner: "/ada-banner.jpg", socials: [{ label: "LinkedIn", url: "https://example.com/ada" }] },
  { id: "grace", category: "sponsor", name: "Grace", role: "Platform Lead", photo: "/grace.jpg", company: "Acme", companyLogo: "/acme.svg", socials: [{ label: "LinkedIn", url: "https://example.com/grace" }] },
  { id: "linus", category: "accepted", name: "Linus", role: "SRE", photo: "/linus.jpg", socials: [{ label: "GitHub", url: "https://example.com/linus" }] },
];

describe("SpeakersContent", () => {
  it("renders the three categories in order with their distinct card content", () => {
    render(<SpeakersContent speakerList={speakerList} sessions={sessions} />);

    const headings = ["Keynotes", "Panelistas Platinum", "Nuestros Speakers"].map((name) => screen.getByRole("heading", { name }));
    expect(headings[0].compareDocumentPosition(headings[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(headings[1].compareDocumentPosition(headings[2]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByAltText("Gráfica promocional de Ada")).toHaveAttribute("src", "/ada-banner.jpg");
    expect(screen.getByAltText("Gráfica promocional de Ada")).toHaveClass("h-auto", "w-full");
    expect(screen.getByAltText("Gráfica promocional de Ada")).not.toHaveClass("object-cover");
    expect(screen.getByAltText("Gráfica promocional de Ada").closest("section")?.querySelector(".grid")).toHaveClass("grid-cols-1", "min-[900px]:grid-cols-2");
    expect(screen.getByAltText("Logo de Acme")).toHaveAttribute("src", "/acme.svg");
    expect(screen.getByRole("button", { name: /Ada/ })).not.toHaveClass("max-w-sm", "max-w-xs");
    expect(screen.getByRole("button", { name: /Grace/ })).toHaveClass("max-w-sm", "toy");
    // expect(screen.getByText("Platform Lead")).toHaveClass("text-slate-600");
    // expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.queryByText("LinkedIn")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Linus/ })).toHaveClass("max-w-xs");
    expect(screen.getByRole("button", { name: /Linus/ })).not.toHaveTextContent("Acme");
  });

  it.each([
    ["Ada", ["El futuro de DevOps"], "3 de septiembre · 09:00", "Cultura"],
    ["Grace", ["DevOps a escala", "Operaciones simples"], "3 de septiembre · 10:30", "Plataforma"],
    ["Linus", ["Operaciones simples", "Sistemas mantenibles"], "3 de septiembre · 12:00", "SRE"],
  ])("opens %s details", async (name, titles, schedule, topic) => {
    const user = userEvent.setup();
    render(<SpeakersContent speakerList={speakerList} sessions={sessions} />);

    await user.click(screen.getByRole("button", { name: new RegExp(name) }));
    const dialog = within(screen.getByRole("dialog"));

    expect(dialog.getByRole("heading", { name })).toBeInTheDocument();
    titles.forEach((title) => expect(dialog.getByText(title)).toBeInTheDocument());
    expect(dialog.getByText(schedule)).toBeInTheDocument();
    expect(dialog.getAllByText(topic).length).toBeGreaterThan(0);
    expect(dialog.getByRole("link")).toHaveAttribute("target", "_blank");
  });

  it("shows the upcoming announcement when no accepted speaker has a session", () => {
    render(<SpeakersContent speakerList={speakerList} sessions={sessions.slice(0, 2)} />);

    const category = within(screen.getByRole("region", { name: "Nuestros Speakers" }));
    expect(category.getByText(/Próximamente anunciaremos/)).toBeInTheDocument();
    expect(category.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Grace/ })).toBeInTheDocument();
  });

  it("falls back when an external speaker photo fails", () => {
    render(<SpeakersContent speakerList={speakerList} sessions={sessions} />);

    const photo = screen.getByAltText("Foto de Linus");
    fireEvent.error(photo);

    expect(photo).toHaveAttribute("src", "/placeholder.svg");
  });

  it("hides keynotes without banners and uses placeholders for other undeclared images", () => {
    const speakersWithoutImages = speakerList.map((speaker) => ({
      ...speaker,
      photo: "",
      banner: undefined,
      companyLogo: undefined,
    }));

    render(<SpeakersContent speakerList={speakersWithoutImages} sessions={sessions} />);

    expect(screen.queryByAltText("Gráfica promocional de Ada")).not.toBeInTheDocument();
    expect(screen.getByAltText("Foto de Grace")).toHaveAttribute("src", "/placeholder.svg");
    expect(screen.getByAltText("Logo de Acme")).toHaveAttribute("src", "/placeholder.svg");
  });

  it("renders the page with speakers, or a locked level when there are none", () => {
    const { unmount } = renderWithRouter(<SpeakersPage speakerList={speakerList} sessions={sessions} />);
    expect(screen.getByRole("heading", { level: 1, name: /Los Jugadores/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Keynotes" })).toBeInTheDocument();
    unmount();

    renderWithRouter(<SpeakersPage speakerList={[]} />);
    expect(screen.getByRole("heading", { name: /Los jugadores aún no se revelan/ })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Keynotes" })).not.toBeInTheDocument();
  });

  it.each([
    ["soon", /Primero abriremos el Call for Papers/],
    ["open", /El Call for Papers está abierto/],
    ["closed", /El Call for Papers ya cerró/],
  ] as const)("shows the %s CFP message when there are no speakers", (status, message) => {
    event2027.cfp = status;
    renderWithRouter(<SpeakersPage speakerList={[]} />);

    expect(screen.getByText(message)).toBeInTheDocument();
  });
});
