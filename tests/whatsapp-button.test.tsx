import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig, whatsappUrl } from "@/lib/site";

describe("WhatsAppButton", () => {
  it("opens the configured WhatsApp number in a new tab", () => {
    render(<WhatsAppButton />);

    const link = screen.getByRole("link", { name: `WhatsApp: ${siteConfig.whatsappDisplay}` });

    expect(link).toHaveAttribute("href", whatsappUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });
});
