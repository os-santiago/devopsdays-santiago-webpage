import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const toast = vi.fn();
const sendContactForm = vi.fn();

vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast }) }));
vi.mock("@/lib/contact-api", () => ({ sendContactForm: (payload: unknown) => sendContactForm(payload) }));

import LockedLevel from "@/components/LockedLevel";
import NotifyDialog from "@/components/NotifyDialog";

describe("NotifyDialog", () => {
  beforeEach(() => {
    toast.mockReset();
    sendContactForm.mockReset();
  });

  it("sends a sign-up through the contact API and closes on success", async () => {
    sendContactForm.mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    const user = userEvent.setup();
    render(<NotifyDialog />);

    await user.click(screen.getByRole("button", { name: /Avísame cuando abran las postulaciones/ }));
    await user.type(screen.getByLabelText("Nombre"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.click(screen.getByRole("button", { name: "Quiero que me avisen" }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: /Avísame cuando abran las postulaciones/ }));
    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(sendContactForm).toHaveBeenCalledWith({
      name: "Ada Lovelace",
      email: "ada@example.com",
      website: "",
      subject: "Avísame 2027 – Postulación entradas",
      message: expect.stringContaining("DevOpsDays Santiago 2027"),
    });
    expect(toast).toHaveBeenCalledWith({
      title: "¡Listo! 🪙",
      description: "Te avisaremos apenas abramos las postulaciones.",
    });
  });

  it("subscribes to the CFP opening with its own subject and copy", async () => {
    sendContactForm.mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    const user = userEvent.setup();
    render(<NotifyDialog topic="cfp" />);

    await user.click(screen.getByRole("button", { name: /Avísame cuando se abra el CFP/ }));
    expect(screen.getByText(/El Call for Papers abre el 1 de enero de 2027/)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Nombre"), "Grace Hopper");
    await user.type(screen.getByLabelText("Email"), "grace@example.com");
    await user.click(screen.getByRole("button", { name: "Quiero que me avisen" }));

    await waitFor(() => expect(sendContactForm).toHaveBeenCalled());
    expect(sendContactForm).toHaveBeenCalledWith(
      expect.objectContaining({ subject: "Avísame 2027 – Apertura CFP", message: expect.stringContaining("Call for Papers") }),
    );
    await waitFor(() =>
      expect(toast).toHaveBeenCalledWith({ title: "¡Listo! 🪙", description: "Te avisaremos apenas se abra el CFP." }),
    );
  });

  it("subscribes to a locked level without exposing ticket registration", async () => {
    sendContactForm.mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    const user = userEvent.setup();
    render(<LockedLevel title="La agenda se está construyendo">Muy pronto.</LockedLevel>);

    await user.click(screen.getByRole("button", { name: "Avísame cuando se desbloquee" }));
    expect(screen.getByRole("dialog")).toHaveTextContent("cuando este nivel se desbloquee");
    expect(screen.getByRole("dialog")).not.toHaveTextContent(/entradas|postulaci/i);
    await user.type(screen.getByLabelText("Nombre"), "Grace Hopper");
    await user.type(screen.getByLabelText("Email"), "grace@example.com");
    await user.click(screen.getByRole("button", { name: "Quiero que me avisen" }));

    expect(sendContactForm).toHaveBeenCalledWith(expect.objectContaining({
      subject: "Avísame 2027 – Desbloqueo de nivel",
      message: expect.stringContaining("se desbloquee este nivel"),
    }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("disables fields during submission and preserves their values after failure", async () => {
    let respond!: (response: { ok: boolean; json: () => Promise<{ error: string }> }) => void;
    sendContactForm.mockReturnValue(new Promise((resolve) => {
      respond = resolve;
    }));
    const user = userEvent.setup();
    render(<NotifyDialog>Avísame</NotifyDialog>);

    await user.click(screen.getByRole("button", { name: "Avísame" }));
    const name = screen.getByLabelText("Nombre");
    const email = screen.getByLabelText("Email");
    await user.type(name, "Ada");
    await user.type(email, "ada@example.com");
    await user.click(screen.getByRole("button", { name: "Quiero que me avisen" }));

    expect(name).toBeDisabled();
    expect(email).toBeDisabled();
    expect(screen.getByRole("button", { name: "Enviando..." })).toBeDisabled();

    respond({ ok: false, json: async () => ({ error: "rate_limited" }) });
    await waitFor(() => expect(email).toBeEnabled());
    expect(name).toBeEnabled();
    expect(name).toHaveValue("Ada");
    expect(email).toHaveValue("ada@example.com");
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Demasiados intentos" }));
  });
});
