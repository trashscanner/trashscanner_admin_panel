import { render } from "@testing-library/react";
import { Skeleton, SkeletonRows, SkeletonCard, SkeletonTableRows } from "./Skeleton";

describe("Skeleton", () => {
  it("renders a div with the skeleton class", () => {
    const { container } = render(<Skeleton />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass("skeleton");
  });

  it("applies width and height styles", () => {
    const { container } = render(<Skeleton width={120} height={24} />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.width).toBe("120px");
    expect(el.style.height).toBe("24px");
  });

  it("defaults to 100% width when omitted", () => {
    const { container } = render(<Skeleton />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.width).toBe("100%");
  });

  it("applies borderRadius from radius prop", () => {
    const { container } = render(<Skeleton radius={16} />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.borderRadius).toBe("16px");
  });
});

describe("SkeletonRows", () => {
  it("renders the specified number of rows", () => {
    const { container } = render(<SkeletonRows rows={3} />);
    const skeletons = container.querySelectorAll(".skeleton");
    expect(skeletons).toHaveLength(3);
  });

  it("defaults to 5 rows", () => {
    const { container } = render(<SkeletonRows />);
    const skeletons = container.querySelectorAll(".skeleton");
    expect(skeletons).toHaveLength(5);
  });
});

describe("SkeletonCard", () => {
  it("renders a surface container with skeleton children", () => {
    const { container } = render(<SkeletonCard />);
    const surface = container.querySelector(".surface");
    expect(surface).toBeInTheDocument();
    const skeletons = container.querySelectorAll(".skeleton");
    expect(skeletons.length).toBeGreaterThanOrEqual(2);
  });
});

describe("SkeletonTableRows", () => {
  it("renders correct number of rows and columns", () => {
    const { container } = render(
      <table>
        <tbody>
          <SkeletonTableRows cols={3} rows={2} />
        </tbody>
      </table>,
    );
    const rows = container.querySelectorAll("tr");
    expect(rows).toHaveLength(2);

    const cells = container.querySelectorAll("td");
    expect(cells).toHaveLength(6); // 3 cols * 2 rows
  });

  it("defaults to 5 cols and 6 rows", () => {
    const { container } = render(
      <table>
        <tbody>
          <SkeletonTableRows />
        </tbody>
      </table>,
    );
    const rows = container.querySelectorAll("tr");
    expect(rows).toHaveLength(6);
    const cells = container.querySelectorAll("td");
    expect(cells).toHaveLength(30); // 5 * 6
  });
});
