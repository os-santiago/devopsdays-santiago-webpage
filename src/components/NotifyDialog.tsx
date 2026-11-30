import { useState, type FormEvent, type ReactNode } from "react";
import { BellRing } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { sendContactForm } from "@/lib/contact-api";
import { submitContactForm } from "@/pages/contact-form";
import { event2027 } from "@/data/event";

const empty = { name: "", email: "", website: "" };

export type NotifyTopic = "tickets" | "cfp" | "locked-level";

const topics: Record<
  NotifyTopic,
  { label: string; title: string; description: string; subject: string; message: string; success: string }
> = {
  tickets: {
    label: "Avísame cuando abran las postulaciones",
    title: "Avísame cuando abran 🔔",
    description: "Las entradas son gratuitas y por postulación. Déjanos tu correo y te avisamos apenas abramos el proceso.",
    subject: "Avísame 2027 – Postulación entradas",
    message: "Quiero que me avisen cuando abran las postulaciones a entradas de DevOpsDays Santiago 2027.",
    success: "Te avisaremos apenas abramos las postulaciones.",
  },
  "locked-level": {
    label: "Avísame cuando se desbloquee",
    title: "Avísame cuando se desbloquee 🔔",
    description: "Déjanos tu correo y te avisaremos cuando este nivel se desbloquee.",
    subject: "Avísame 2027 – Desbloqueo de nivel",
    message: "Quiero que me avisen cuando se desbloquee este nivel de DevOpsDays Santiago 2027.",
    success: "Te avisaremos cuando se desbloquee este nivel.",
  },
  cfp: {
    label: "Avísame cuando se abra el CFP",
    title: "Avísame cuando se abra el CFP 🔔",
    description: `El Call for Papers abre el ${event2027.cfpOpens}. Déjanos tu correo y te avisamos apenas abra.`,
    subject: "Avísame 2027 – Apertura CFP",
    message: "Quiero que me avisen cuando se abra el Call for Papers de DevOpsDays Santiago 2027.",
    success: "Te avisaremos apenas se abra el CFP.",
  },
};

// ponytail: each sign-up lands as an email in the organizers' inbox, not a list.
// Swap sendContactForm for a Google Form / mailing-list endpoint if volume grows.
const NotifyDialog = ({
  children,
  className = "btn-block",
  topic = "tickets",
}: {
  children?: ReactNode;
  className?: string;
  topic?: NotifyTopic;
}) => {
  const copy = topics[topic];
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    return submitContactForm({
      form: {
        ...form,
        subject: copy.subject,
        message: copy.message,
      },
      isSubmitting,
      setIsSubmitting,
      sendForm: sendContactForm,
      toast,
      resetForm: () => {
        setForm(empty);
        setOpen(false);
      },
      successToast: { title: "¡Listo! 🪙", description: copy.success },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className={className}>
          {children ?? (
            <>
              <BellRing className="h-5 w-5" aria-hidden="true" />
              {copy.label}
            </>
          )}
        </button>
      </DialogTrigger>
      <DialogContent className="toy sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-sm font-semibold">
            Nombre
            <input
              required
              minLength={3}
              maxLength={100}
              disabled={isSubmitting}
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-xl border-2 border-input bg-white px-4 py-3 focus:border-land-sky focus:outline-none"
            />
          </label>
          <label className="block text-sm font-semibold">
            Email
            <input
              required
              type="email"
              disabled={isSubmitting}
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-xl border-2 border-input bg-white px-4 py-3 focus:border-land-sky focus:outline-none"
            />
          </label>
          {/* Honeypot: bots fill it, contact.php rejects it. */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
          <button type="submit" disabled={isSubmitting} className="btn-block w-full">
            {isSubmitting ? "Enviando..." : "Quiero que me avisen"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NotifyDialog;
