import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/Header";
import { navItems } from "@/lib/site";

const getMenuButton = () => screen.getByRole("button", { name: /abrir menu|fechar menu/i });

describe("Header", () => {
  it("renders the site name and every primary destination", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: /transporte coletivo/i })).toHaveAttribute(
      "href",
      "/",
    );

    for (const item of navItems) {
      expect(screen.getByRole("link", { name: item.label })).toHaveAttribute("href", item.href);
    }

    expect(screen.getByRole("link", { name: "Publicar" })).toHaveAttribute("href", "/admin/");
  });

  it("keeps the mobile menu closed until the menu button is pressed", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const button = getMenuButton();
    const nav = document.getElementById("site-nav");

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveAttribute("aria-controls", "site-nav");
    expect(nav?.className.split(" ")).toContain("hidden");

    await user.click(button);

    expect(getMenuButton()).toHaveAttribute("aria-expanded", "true");
    expect(getMenuButton()).toHaveAttribute("aria-label", "Fechar menu");
    expect(nav?.className.split(" ")).toContain("flex");
    expect(nav?.className.split(" ")).not.toContain("hidden");
  });

  it("closes the mobile menu after a destination is chosen", async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(getMenuButton());
    await user.click(screen.getByRole("link", { name: "Blog" }));

    expect(getMenuButton()).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("site-nav")?.className.split(" ")).toContain("hidden");
  });
});
