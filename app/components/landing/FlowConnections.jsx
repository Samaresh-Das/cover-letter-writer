"use client";

import { useEffect, useState } from "react";
import styles from "./FlowConnections.module.css";

// # Connections are measured from the rendered nodes rather than a stretched
// # illustration coordinate system. Text wrapping, fonts, and viewport changes
// # therefore move both the cards and their connection endpoints together.
export default function FlowConnections({
  containerRef,
  edges,
  stackedEdges,
  breakpoint = 800,
  dark = false,
}) {
  const [geometry, setGeometry] = useState({ width: 1, height: 1, paths: [] });

  // # Child layout effects can run before the parent host ref is attached.
  // # Initialize after the commit so a missing ref cannot silently skip every
  // # connector. Solid tracks remain visible while only their highlights move.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let frame;
    let disposed = false;

    function measure() {
      const bounds = container.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const stacked = window.matchMedia(`(max-width: ${breakpoint}px)`).matches;
      const nodes = new Map(
        [...container.querySelectorAll("[data-flow-node]")].map((node) => [
          node.dataset.flowNode,
          node,
        ]),
      );
      const paths = (stacked && stackedEdges ? stackedEdges : edges).flatMap(
        (edge) => {
          const source = nodes.get(edge.from)?.getBoundingClientRect();
          const target = nodes.get(edge.to)?.getBoundingClientRect();
          if (!source || !target) return [];
          const sourceX = source.right - bounds.left;
          const sourceY =
            source.top - bounds.top + source.height * (edge.fromPort ?? 0.5);
          const targetX = target.left - bounds.left;
          const targetY =
            target.top - bounds.top + target.height * (edge.toPort ?? 0.5);

          if (stacked) {
            // # A stacked diagram has a single trunk between whole groups. This
            // # avoids routing lines behind unrelated cards on a narrow screen.
            const x1 = source.left - bounds.left + source.width / 2;
            const y1 = source.bottom - bounds.top;
            const x2 = target.left - bounds.left + target.width / 2;
            const y2 = target.top - bounds.top;
            const middleY = (y1 + y2) / 2;
            return [`M${x1} ${y1} V${middleY} H${x2} V${y2}`];
          }

          // # Separate ports retain distinct incoming signals. Rounded elbows are
          // # confined to the real gutter; the line ends at the target's border.
          if (Math.abs(targetY - sourceY) < 1)
            return [`M${sourceX} ${sourceY} H${targetX}`];
          const middleX = (sourceX + targetX) / 2;
          const direction = targetY > sourceY ? 1 : -1;
          const radius = Math.min(
            10,
            Math.abs(targetY - sourceY) / 2,
            Math.max(0, (targetX - sourceX) / 4),
          );
          return [
            `M${sourceX} ${sourceY} H${middleX - radius} Q${middleX} ${sourceY} ${middleX} ${sourceY + radius * direction} V${targetY - radius * direction} Q${middleX} ${targetY} ${middleX + radius} ${targetY} H${targetX}`,
          ];
        },
      );
      const next = { width: bounds.width, height: bounds.height, paths };
      setGeometry((previous) =>
        JSON.stringify(previous) === JSON.stringify(next) ? previous : next,
      );
    }

    function schedule() {
      if (disposed) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(schedule);
    observer?.observe(container);
    container
      .querySelectorAll("[data-flow-node]")
      .forEach((node) => observer?.observe(node));
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(() => {
      if (!disposed) schedule();
    });
    measure();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [containerRef, edges, stackedEdges, breakpoint]);

  return (
    <svg
      className={styles.connections}
      data-dark={dark}
      preserveAspectRatio="none"
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      aria-hidden="true"
      focusable="false"
    >
      {geometry.paths.map((path, index) => (
        <g key={index} style={{ "--index": index }}>
          <path className={styles.track} d={path} />
          <path className={styles.current} d={path} pathLength="100" />
        </g>
      ))}
    </svg>
  );
}
