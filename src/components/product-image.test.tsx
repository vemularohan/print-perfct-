import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductImage } from "@/components/product-image";

describe("ProductImage", () => {
  it("fades in after loading and uses the branded fallback if loading fails", () => {
    const { container } = render(
      <ProductImage slug="standard-visiting-cards" name="Standard Visiting Cards" />,
    );
    const image = screen.getByRole("img", { name: "Standard printed business cards" });

    expect(image.getAttribute("loading")).toBe("lazy");
    expect(image.getAttribute("decoding")).toBe("async");
    expect(container.querySelector(".animate-pulse")).not.toBeNull();

    fireEvent.load(image);
    expect(container.querySelector(".animate-pulse")).toBeNull();
    expect(image.className).toContain("opacity-100");

    fireEvent.error(image);
    expect(screen.getByText("Standard Visiting Cards")).toBeTruthy();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("uses the shared image registry for category tiles", () => {
    render(<ProductImage slug="stamps-ink" name="Stamps" />);

    expect(screen.getByRole("img", { name: "Custom stamps" })).toBeTruthy();
  });
});
