import { fireEvent, render, screen } from "@testing-library/react";
import { Select } from "./Select";

describe("Select", () => {
  it("calls onChange with selected value", () => {
    const handleChange = jest.fn();

    render(
      <Select
        id="published"
        label="Published"
        value="all"
        onChange={handleChange}
        options={[
          { label: "All time", value: "all" },
          { label: "Last 7 days", value: "7d" },
        ]}
      />,
    );

    fireEvent.change(screen.getByLabelText("Published"), {
      target: { value: "7d" },
    });

    expect(handleChange).toHaveBeenCalledWith("7d");
  });
});
