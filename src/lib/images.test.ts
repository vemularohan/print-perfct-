import { describe, expect, it } from "vitest";
import { getResponsiveImageProps } from "@/lib/images";

describe("getResponsiveImageProps", () => {
  it("returns responsive optimized sources for public product images", () => {
    expect(getResponsiveImageProps("/images/custom-tshirts.png")).toEqual({
      src: "/images/optimized/custom-tshirts-1200.jpg",
      srcSet:
        "/images/optimized/custom-tshirts-480.jpg 480w, /images/optimized/custom-tshirts-1200.jpg 1200w",
    });
  });

  it("uses the source width instead of upscaling smaller images", () => {
    expect(getResponsiveImageProps("/images/event-tshirt-project.jpg")).toEqual({
      src: "/images/optimized/event-tshirt-project-506.jpg",
      srcSet:
        "/images/optimized/event-tshirt-project-480.jpg 480w, /images/optimized/event-tshirt-project-506.jpg 506w",
    });
  });

  it("leaves non-public images unchanged", () => {
    expect(getResponsiveImageProps("/assets/logo.svg")).toEqual({
      src: "/assets/logo.svg",
    });
  });
});
