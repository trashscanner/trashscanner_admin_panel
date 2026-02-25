import { toast } from "./toast";

beforeEach(() => {
  // Drain any leftover toasts from previous tests
  for (const t of toast.getSnapshot()) {
    toast.dismiss(t.id);
  }
});

describe("toast store", () => {
  it("starts with an empty list", () => {
    expect(toast.getSnapshot()).toEqual([]);
  });

  it("adds a success toast", () => {
    toast.success("saved");
    const items = toast.getSnapshot();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ message: "saved", type: "success" });
  });

  it("adds an error toast", () => {
    toast.error("oops");
    const items = toast.getSnapshot();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ message: "oops", type: "error" });
  });

  it("adds an info toast", () => {
    toast.info("heads up");
    const items = toast.getSnapshot();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ message: "heads up", type: "info" });
  });

  it("dismiss removes a specific toast", () => {
    const id = toast.success("one");
    toast.success("two");
    expect(toast.getSnapshot()).toHaveLength(2);

    toast.dismiss(id);
    const remaining = toast.getSnapshot();
    expect(remaining).toHaveLength(1);
    expect(remaining[0]?.message).toBe("two");
  });

  it("notifies subscribers on show", () => {
    const fn = vi.fn();
    const unsub = toast.subscribe(fn);

    toast.info("ping");
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ message: "ping" })]),
    );

    unsub();
  });

  it("notifies subscribers on dismiss", () => {
    const id = toast.success("temp");
    const fn = vi.fn();
    const unsub = toast.subscribe(fn);

    toast.dismiss(id);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith([]);

    unsub();
  });

  it("unsubscribe stops notifications", () => {
    const fn = vi.fn();
    const unsub = toast.subscribe(fn);
    unsub();

    toast.info("ignored");
    expect(fn).not.toHaveBeenCalled();
  });

  it("auto-dismisses after duration", () => {
    vi.useFakeTimers();
    toast.success("auto");
    expect(toast.getSnapshot()).toHaveLength(1);

    // success uses default 4000ms
    vi.advanceTimersByTime(4100);
    expect(toast.getSnapshot()).toHaveLength(0);

    vi.useRealTimers();
  });

  it("assigns unique ids", () => {
    const id1 = toast.success("a");
    const id2 = toast.success("b");
    expect(id1).not.toBe(id2);
  });
});
