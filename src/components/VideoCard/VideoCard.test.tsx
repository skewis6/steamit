import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { VideoCard } from "./VideoCard";

describe("VideoCard", () => {
  it("renders title, thumbnail, and description", () => {
    render(
      <VideoCard
        title="Test Video"
        thumbnailUrl="https://example.com/thumb.jpg"
        description="A description"
        link="https://youtube.com/watch?v=123"
      />,
    );

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    const img = screen.getByAltText("Video Thumbnail") as HTMLImageElement;
    expect(img.src).toContain("https://example.com/thumb.jpg");
    expect(screen.getByText("A description")).toBeInTheDocument();
  });

  it("opens link when clicked", () => {
    const openSpy = jest.spyOn(window, "open").mockImplementation(() => null);

    render(
      <VideoCard
        title="Clickable Video"
        thumbnailUrl="https://example.com/thumb.jpg"
        link="https://youtube.com/watch?v=abc"
      />,
    );

    fireEvent.click(screen.getByRole("button"));
    expect(openSpy).toHaveBeenCalledWith(
      "https://youtube.com/watch?v=abc",
      "_blank",
    );

    openSpy.mockRestore();
  });
});
