import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

describe("ContactForm", () => {
  it("exposes visible labels for name, email, and message", () => {
    render(<ContactForm />);

    expect(screen.getByLabelText("Nome")).toBeRequired();
    expect(screen.getByLabelText("E-mail")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Mensagem")).toBeRequired();
    expect(screen.getByRole("button", { name: "Enviar mensagem" })).toHaveAttribute(
      "type",
      "submit",
    );
  });

  it("opens a mailto draft with the typed fields", async () => {
    const user = userEvent.setup();
    const location = { href: "http://localhost/" };
    vi.stubGlobal("location", location);

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Nome"), "Ana Costa");
    await user.type(screen.getByLabelText("E-mail"), "ana@example.com");
    await user.type(screen.getByLabelText("Mensagem"), "Quero sugerir uma pauta.");
    await user.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    expect(location.href).toContain(`mailto:${siteConfig.email}`);
    expect(location.href).toContain(encodeURIComponent("Ana Costa"));
    expect(location.href).toContain(encodeURIComponent("ana@example.com"));
    expect(location.href).toContain(encodeURIComponent("Quero sugerir uma pauta."));

    vi.unstubAllGlobals();
  });
});
