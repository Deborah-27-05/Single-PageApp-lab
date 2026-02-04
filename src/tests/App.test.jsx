import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

test("adds a new project", () => {
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/project title/i), {
    target: { value: "My Project" },
  });

  fireEvent.change(screen.getByPlaceholderText(/project description/i), {
    target: { value: "Awesome work" },
  });

  fireEvent.click(screen.getByText(/add project/i));

  expect(screen.getByText("My Project")).toBeInTheDocument();
});
