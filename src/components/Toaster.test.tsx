import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toaster } from "./Toaster";
import { toast } from "@/lib/toast";

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  for (const t of toast.getSnapshot()) {
    toast.dismiss(t.id);
  }
});

afterEach(() => {
  vi.useRealTimers();
});

describe("Toaster", () => {
  it("renders nothing when there are no toasts", () => {
    const { container } = render(<Toaster />);
    expect(container.querySelector(".toast-container")).toBeNull();
  });

  it("renders a toast when one is shown", () => {
    render(<Toaster />);

    act(() => {
      toast.success("Hello!");
    });

    expect(screen.getByText("Hello!")).toBeInTheDocument();
  });

  it("renders the correct type class", () => {
    render(<Toaster />);

    act(() => {
      toast.error("Bad thing");
    });

    const el = screen.getByText("Bad thing").closest(".toast");
    expect(el).toHaveClass("toast--error");
  });

  it("renders multiple toasts", () => {
    render(<Toaster />);

    act(() => {
      toast.success("one");
      toast.info("two");
      toast.error("three");
    });

    expect(screen.getByText("one")).toBeInTheDocument();
    expect(screen.getByText("two")).toBeInTheDocument();
    expect(screen.getByText("three")).toBeInTheDocument();
  });

  it("dismisses a toast when close button is clicked", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<Toaster />);

    act(() => {
      toast.success("dismiss me");
    });

    expect(screen.getByText("dismiss me")).toBeInTheDocument();

    const closeBtn = screen.getByLabelText("Dismiss");
    await user.click(closeBtn);

    expect(screen.queryByText("dismiss me")).not.toBeInTheDocument();
  });

  it("has aria-live polite for accessibility", () => {
    render(<Toaster />);

    act(() => {
      toast.info("accessible");
    });

    const container = screen.getByText("accessible").closest(".toast-container");
    expect(container).toHaveAttribute("aria-live", "polite");
  });
});
