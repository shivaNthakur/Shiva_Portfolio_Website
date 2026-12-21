"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  useId,
  type CSSProperties,
} from "react";
import { motion, useInView } from "motion/react";
import { projects, techStackGroups } from "@/data";
import { useProjectFilter } from "./ProjectFilterProvider";
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";
import {
  createTechTreeLayout,
  type BranchSegment,
  type TechTreeMode,
  type TechTreeFruit,
  type TreePoint,
} from "./tech-tree-layout";
import styles from "./TechTree.module.css";

const groupColors = [
  { light: "#6579D8", dark: "#AAB8FF" },
  { light: "#A65308", dark: "#F5AE69" },
  { light: "#16784F", dark: "#57D6A3" },
  { light: "#7043B8", dark: "#C5A3FF" },
  { light: "#00758A", dark: "#65DCE7" },
  { light: "#875400", dark: "#F0CB67" },
] as const;

const GROWTH_DURATION = 3100;
const FLOW_PERIOD = 5000;
const FLOW_DURATION = 2600;
const FLOW_START_DELAY = 3100;
const GLOW_DURATION = 600;

type CanvasSize = {
  width: number;
  height: number;
};

type Route = {
  fruit: TechTreeFruit;
  segments: BranchSegment[];
  length: number;
};

const normalizeTechnology = (technology: string) =>
  technology.toLowerCase().replace(/[^a-z0-9]/g, "");

const subscribeToViewport = (callback: () => void) => {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
};

const getViewportMode = (): TechTreeMode => {
  if (window.innerWidth < 640) return "phone";
  if (window.innerWidth < 1024) return "tablet";
  return "wide";
};

const getServerViewportMode = (): TechTreeMode => "wide";

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

function colorWithAlpha(color: string, alpha: number) {
  const hex = color.replace("#", "");
  const value = Number.parseInt(hex, 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function createLeafSprite(color: string) {
  const sprite = document.createElement("canvas");
  sprite.width = 24;
  sprite.height = 30;
  const context = sprite.getContext("2d");
  if (!context) return sprite;

  const gradient = context.createRadialGradient(12, 12, 1, 12, 15, 15);
  gradient.addColorStop(0, colorWithAlpha(color, 0.96));
  gradient.addColorStop(0.55, colorWithAlpha(color, 0.78));
  gradient.addColorStop(1, colorWithAlpha(color, 0));
  context.fillStyle = gradient;
  context.beginPath();
  context.moveTo(12, 1);
  context.bezierCurveTo(23, 8, 24, 21, 12, 29);
  context.bezierCurveTo(1, 22, 1, 9, 12, 1);
  context.fill();
  context.strokeStyle = colorWithAlpha(color, 0.48);
  context.lineWidth = 0.8;
  context.beginPath();
  context.moveTo(12, 6);
  context.quadraticCurveTo(13, 16, 12, 25);
  context.stroke();
  return sprite;
}

function pointAtDistance(points: TreePoint[], distance: number): TreePoint {
  if (distance <= 0) return points[0];
  let traversed = 0;

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const length = Math.hypot(current.x - previous.x, current.y - previous.y);
    if (traversed + length >= distance) {
      const ratio = length === 0 ? 0 : (distance - traversed) / length;
      return {
        x: previous.x + (current.x - previous.x) * ratio,
        y: previous.y + (current.y - previous.y) * ratio,
      };
    }
    traversed += length;
  }

  return points[points.length - 1];
}

function polylineSlice(points: TreePoint[], start: number, end: number) {
  const result = [pointAtDistance(points, start)];
  let traversed = 0;

  for (let index = 1; index < points.length - 1; index += 1) {
    traversed += Math.hypot(
      points[index].x - points[index - 1].x,
      points[index].y - points[index - 1].y,
    );
    if (traversed > start && traversed < end) result.push(points[index]);
  }

  result.push(pointAtDistance(points, end));
  return result;
}

function tracePoints(
  context: CanvasRenderingContext2D,
  points: TreePoint[],
  progress = 1,
) {
  const totalLength = points.reduce((length, point, index) => {
    if (index === 0) return length;
    return length + Math.hypot(
      point.x - points[index - 1].x,
      point.y - points[index - 1].y,
    );
  }, 0);
  const visibleLength = totalLength * clamp(progress, 0, 1);
  const visible = polylineSlice(points, 0, visibleLength);
  if (visible.length < 2) return false;

  context.beginPath();
  context.moveTo(visible[0].x, visible[0].y);
  visible.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  return true;
}

function drawTaperedBranch(
  context: CanvasRenderingContext2D,
  segment: BranchSegment,
  progress: number,
  color: string,
  alpha: number,
  isLight: boolean,
) {
  if (progress <= 0 || !tracePoints(context, segment.points, progress)) return;

  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = color;
  context.globalAlpha = alpha * (isLight ? 0.08 : 0.14);
  context.lineWidth = segment.thickness * (isLight ? 1.3 : 1.55);
  context.shadowColor = isLight ? "transparent" : color;
  context.shadowBlur = isLight ? 0 : Math.min(12, segment.thickness * 0.3);
  context.stroke();

  const points = polylineSlice(
    segment.points,
    0,
    segment.length * clamp(progress, 0, 1),
  );
  context.shadowBlur = 0;
  context.globalAlpha = alpha * (isLight ? 0.9 : 0.82);
  context.beginPath();
  context.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.lineWidth = Math.max(0.8, segment.thickness * 0.62);
  context.stroke();
  context.restore();
}

function drawPolylineGlow(
  context: CanvasRenderingContext2D,
  points: TreePoint[],
  color: string,
  alpha: number,
  width: number,
  isLight: boolean,
) {
  if (points.length < 2) return;
  context.save();
  context.globalCompositeOperation = "lighter";
  context.globalAlpha = alpha * (isLight ? 0.42 : 0.56);
  context.strokeStyle = color;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.lineWidth = width * (isLight ? 1.1 : 1.7);
  context.shadowColor = isLight ? "transparent" : color;
  context.shadowBlur = isLight ? 0 : 10;
  context.beginPath();
  context.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.stroke();
  context.shadowBlur = 0;
  context.globalAlpha = alpha;
  context.lineWidth = Math.max(1.4, width * 0.32);
  context.stroke();
  context.restore();
}

function segmentColor(
  segment: BranchSegment,
  isLight: boolean,
  pulse = false,
) {
  if (segment.groupIndex === null) {
    return isLight ? (pulse ? "#2F5BFF" : "#0B1B33") : "#9DDCFF";
  }
  if (pulse && isLight) {
    return segment.groupIndex % 2 === 0 ? "#2F5BFF" : "#D9822B";
  }
  return isLight ? "#142B4B" : groupColors[segment.groupIndex].dark;
}

function drawCanopy(
  context: CanvasRenderingContext2D,
  layout: ReturnType<typeof createTechTreeLayout>,
  isLight: boolean,
  elapsed: number,
) {
  if (isLight) return;
  const breathe = 0.85 + Math.sin(elapsed / 5200) * 0.12;
  context.save();
  context.globalCompositeOperation = "lighter";
  layout.groups.forEach((group) => {
    const color = groupColors[group.groupIndex].dark;
    const gradient = context.createRadialGradient(
      group.centerX,
      group.centerY,
      4,
      group.centerX,
      group.centerY,
      Math.max(group.leafRx, group.leafRy),
    );
    gradient.addColorStop(0, colorWithAlpha(color, 0.075 * breathe));
    gradient.addColorStop(0.65, colorWithAlpha(color, 0.026 * breathe));
    gradient.addColorStop(1, colorWithAlpha(color, 0));
    context.fillStyle = gradient;
    context.beginPath();
    context.ellipse(
      group.centerX,
      group.centerY,
      group.leafRx,
      group.leafRy,
      0,
      0,
      Math.PI * 2,
    );
    context.fill();
  });
  context.restore();
}

function drawLeaves(
  context: CanvasRenderingContext2D,
  layout: ReturnType<typeof createTechTreeLayout>,
  sprites: HTMLCanvasElement[],
  isLight: boolean,
  elapsed: number,
  litBranches: Set<string>,
  leafFactor: number,
) {
  if (!sprites.length) return;
  const litGroups = new Set(
    layout.groups
      .filter((group) => litBranches.has(group.limbId))
      .map((group) => group.groupIndex),
  );
  context.save();
  context.globalCompositeOperation = isLight ? "source-over" : "lighter";
  const leafLimit = Math.ceil(layout.leaves.length * leafFactor);

  for (let index = 0; index < leafLimit; index += 1) {
    const leaf = layout.leaves[index];
    const twinkle = 0.58 + 0.42 * Math.sin(
      (elapsed / leaf.cycle) * Math.PI * 2 + leaf.phase,
    );
    const isDimmed =
      litBranches.size > 0 && !litGroups.has(leaf.groupIndex);
    const opacity =
      (isLight ? 0.18 + twinkle * 0.12 : 0.3 + twinkle * 0.26) *
      (isDimmed ? 0.42 : 1);
    const driftX = Math.sin(elapsed / 1700 + leaf.phase) * 1.4;
    const driftY = Math.cos(elapsed / 2300 + leaf.phase) * 1.1;
    const width = leaf.size * 2.5;
    const height = leaf.size * 3.2;
    const sprite = sprites[leaf.groupIndex % sprites.length];

    context.save();
    context.globalAlpha = opacity;
    context.translate(leaf.x + driftX, leaf.y + driftY);
    context.rotate(leaf.rotation + Math.sin(elapsed / 4000 + leaf.phase) * 0.06);
    context.drawImage(sprite, -width / 2, -height / 2, width, height);
    context.restore();
  }

  context.restore();
}

function drawRoutePulse(
  context: CanvasRenderingContext2D,
  route: Route,
  elapsed: number,
  isLight: boolean,
) {
  const relativeTime =
    elapsed -
    FLOW_START_DELAY -
    route.fruit.flowDelay * 800;
  if (relativeTime < 0) return;
  const cycleTime = relativeTime % FLOW_PERIOD;
  if (cycleTime > FLOW_DURATION) return;

  const progress = cycleTime / FLOW_DURATION;
  const headDistance = route.length * progress;
  const tailDistance = Math.max(0, headDistance - route.length * 0.13);
  let headSegment: BranchSegment | undefined;
  let headSegmentStart = 0;
  for (const segment of route.segments) {
    if (headDistance <= headSegmentStart + segment.length) {
      headSegment = segment;
      break;
    }
    headSegmentStart += segment.length;
  }

  let pathStart = 0;
  route.segments.forEach((segment) => {
    const segmentStart = pathStart;
    const segmentEnd = pathStart + segment.length;
    pathStart = segmentEnd;
    const start = Math.max(tailDistance, segmentStart);
    const end = Math.min(headDistance, segmentEnd);
    if (end <= start) return;

    const localStart = start - segmentStart;
    const localEnd = end - segmentStart;
    const points = polylineSlice(segment.points, localStart, localEnd);
    const color = segmentColor(segment, isLight, true);
    const tailFade = clamp(
      (end - tailDistance) / Math.max(1, headDistance - tailDistance),
      0.08,
      1,
    );
    drawPolylineGlow(
      context,
      points,
      color,
      (0.32 + progress * 0.55) * tailFade,
      Math.max(1.7, Math.min(4.5, segment.thickness * 0.16)),
      isLight,
    );
  });

  if (headSegment) {
    const headColor = segmentColor(headSegment, isLight, true);
    const head = pointAtDistance(
      headSegment.points,
      clamp(headDistance - headSegmentStart, 0, headSegment.length),
    );
    context.save();
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = isLight ? 0.9 : 1;
    context.fillStyle = headColor;
    context.shadowColor = isLight ? "transparent" : headColor;
    context.shadowBlur = isLight ? 0 : 18;
    context.beginPath();
    context.arc(head.x, head.y, isLight ? 3.2 : 5, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}

function drawTreeFrame({
  canvas,
  size,
  layout,
  sprites,
  isLight,
  elapsed,
  animate,
  litBranches,
  routes,
  leafFactor,
}: {
  canvas: HTMLCanvasElement;
  size: CanvasSize;
  layout: ReturnType<typeof createTechTreeLayout>;
  sprites: HTMLCanvasElement[];
  isLight: boolean;
  elapsed: number;
  animate: boolean;
  litBranches: Set<string>;
  routes: Route[];
  leafFactor: number;
}) {
  const context = canvas.getContext("2d");
  if (!context || size.width <= 0 || size.height <= 0) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(size.width * pixelRatio);
  const pixelHeight = Math.round(size.height * pixelRatio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  context.setTransform(
    (pixelWidth / layout.width),
    0,
    0,
    (pixelHeight / layout.height),
    0,
    0,
  );
  context.clearRect(0, 0, layout.width, layout.height);
  drawCanopy(context, layout, isLight, elapsed);

  layout.branches.forEach((segment) => {
    const reveal = animate
      ? clamp(
          (elapsed / 1000 - segment.growthStart) /
            segment.growthDuration,
          0,
          1,
        )
      : 1;
    const isLit = litBranches.has(segment.id);
    const isDimmed = litBranches.size > 0 && !isLit;
    const color = segmentColor(segment, isLight);
    drawTaperedBranch(
      context,
      segment,
      reveal,
      color,
      isDimmed ? 0.38 : isLit ? 1 : 0.78,
      isLight,
    );
  });

  const leafFade = animate
    ? clamp((elapsed - 1650) / 1250, 0, 1)
    : 1;
  context.save();
  context.globalAlpha = leafFade;
  drawLeaves(
    context,
    layout,
    sprites,
    isLight,
    elapsed,
    litBranches,
    leafFactor,
  );
  context.restore();

  if (litBranches.size) {
    const pulse = 0.78 + Math.sin(elapsed / 350) * 0.16;
    layout.branches.forEach((segment) => {
      if (!litBranches.has(segment.id)) return;
      const color =
        segment.groupIndex === null
          ? isLight
            ? "#2F5BFF"
            : "#DDF5FF"
          : groupColors[segment.groupIndex][isLight ? "light" : "dark"];
      drawPolylineGlow(
        context,
        segment.points,
        color,
        pulse,
        Math.max(1.8, Math.min(6, segment.thickness * 0.23)),
        isLight,
      );
    });
  }

  if (animate && elapsed >= GROWTH_DURATION) {
    routes.forEach((route) =>
      drawRoutePulse(context, route, elapsed, isLight),
    );
  }
}

function FruitButton({
  fruit,
  groupTitle,
  groupIndex,
  mode,
  color,
  left,
  top,
  isActive,
  isGlowing,
  hasStarted,
  shouldReduceMotion,
  shouldSway,
  projectsUsing,
  onToggle,
  onHotChange,
}: {
  fruit: TechTreeFruit;
  groupTitle: string;
  groupIndex: number;
  mode: TechTreeMode;
  color: (typeof groupColors)[number];
  left: string;
  top: string;
  isActive: boolean;
  isGlowing: boolean;
  hasStarted: boolean;
  shouldReduceMotion: boolean;
  shouldSway: boolean;
  projectsUsing: string[];
  onToggle: () => void;
  onHotChange: (isHot: boolean) => void;
}) {
  const tooltipId = useId();
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const showTooltip =
    projectsUsing.length > 0 && (isHovered || isFocused);
  const groupStyle = {
    "--tree-color-light": color.light,
    "--tree-color-dark": color.dark,
    left,
    top,
  } as CSSProperties;
  const sway =
    shouldSway && !shouldReduceMotion
      ? [0, 1.5, 0, -1.5, 0]
      : 0;

  return (
    <div
      className={`${styles.fruitPosition} ${mode === "phone" ? styles.phoneFruit : ""}`}
      style={groupStyle}
    >
      <motion.button
        type="button"
        className={styles.fruitButton}
        aria-label={`${fruit.name}, ${groupTitle}${
          projectsUsing.length
            ? `. Used in ${projectsUsing.join(", ")}`
            : ". No listed projects use this technology"
        }`}
        aria-pressed={isActive}
        aria-disabled={projectsUsing.length === 0 || undefined}
        aria-describedby={showTooltip ? tooltipId : undefined}
        onClick={() => {
          if (projectsUsing.length) onToggle();
        }}
        onMouseEnter={() => {
          setIsHovered(true);
          onHotChange(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          onHotChange(isFocused);
        }}
        onFocus={() => {
          setIsFocused(true);
          onHotChange(true);
        }}
        onBlur={() => {
          setIsFocused(false);
          onHotChange(isHovered);
        }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{
          opacity: shouldReduceMotion || hasStarted ? 1 : 0,
          y: shouldReduceMotion || hasStarted ? 0 : -16,
          scale: isHovered || isFocused || isActive ? 1.055 : 1,
          rotate: sway,
        }}
        transition={{
          opacity: {
            duration: shouldReduceMotion ? 0 : 0.3,
            delay: shouldReduceMotion ? 0 : fruit.revealDelay,
          },
          y: {
            duration: shouldReduceMotion ? 0 : 0.34,
            delay: shouldReduceMotion ? 0 : fruit.revealDelay,
          },
          scale: { duration: shouldReduceMotion ? 0 : 0.16 },
          rotate: shouldSway
            ? {
                duration: 3 + (fruit.itemIndex % 3) * 0.45,
                delay: groupIndex * 0.07 + fruit.itemIndex * 0.04,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : { duration: 0 },
        }}
      >
        <span className={styles.fruitGlow} aria-hidden="true" />
        <span className={styles.fruitText}>{fruit.name}</span>
        {isGlowing && (
          <span className={styles.arrivalGlow} aria-hidden="true" />
        )}
        {showTooltip && (
          <span id={tooltipId} role="tooltip" className={styles.tooltip}>
            Used in: {projectsUsing.join(", ")}
          </span>
        )}
      </motion.button>
    </div>
  );
}

export default function TechTree() {
  const mode = useSyncExternalStore(
    subscribeToViewport,
    getViewportMode,
    getServerViewportMode,
  );
  const layout = useMemo(
    () => createTechTreeLayout(techStackGroups, mode),
    [mode],
  );
  const shouldReduceMotion = usePrefersReducedMotion();
  const { activeTechnology, toggleTechnology } = useProjectFilter();
  const treeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const growthStartRef = useRef<number | null>(null);
  const leafFactorRef = useRef(1);
  const isInView = useInView(treeRef, { amount: 0.02, once: false });
  const [hasStarted, setHasStarted] = useState(false);
  const [growthComplete, setGrowthComplete] = useState(false);
  const [hotFruitKey, setHotFruitKey] = useState<string | null>(null);
  const [glowingFruits, setGlowingFruits] = useState<Set<string>>(
    () => new Set(),
  );
  const [canvasSize, setCanvasSize] = useState<CanvasSize>({
    width: 0,
    height: 0,
  });
  const [leafSprites, setLeafSprites] = useState<HTMLCanvasElement[]>([]);
  const [isLight, setIsLight] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const isAnimating = isInView && isPageVisible && !shouldReduceMotion;
  const branchMap = useMemo(
    () => new Map(layout.branches.map((branch) => [branch.id, branch])),
    [layout],
  );

  const routes = useMemo<Route[]>(
    () =>
      layout.fruits.map((fruit) => {
        const segments = fruit.branchChainIds
          .map((id) => branchMap.get(id))
          .filter((segment): segment is BranchSegment => !!segment);
        return {
          fruit,
          segments,
          length: segments.reduce((sum, segment) => sum + segment.length, 0),
        };
      }),
    [branchMap, layout.fruits],
  );

  const projectUsage = useMemo(() => {
    const usage = new Map<string, string[]>();
    projects.forEach((project) => {
      project.techStack.forEach((technology) => {
        const key = normalizeTechnology(technology.name);
        const projectNames = usage.get(key) ?? [];
        if (!projectNames.includes(project.title)) {
          usage.set(key, [...projectNames, project.title]);
        }
      });
    });
    return usage;
  }, []);

  const activeFruit = layout.fruits.find(
    (fruit) =>
      fruit.key === hotFruitKey ||
      (!!activeTechnology &&
        normalizeTechnology(activeTechnology) ===
          normalizeTechnology(fruit.name)),
  );
  const litBranches = useMemo(
    () => new Set(activeFruit?.branchChainIds ?? []),
    [activeFruit],
  );
  const updateHotFruit = useCallback((key: string, isHot: boolean) => {
    setHotFruitKey(isHot ? key : null);
  }, []);

  useEffect(() => {
    const element = treeRef.current;
    if (!element) return;

    const updateSize = () => {
      const rect = element.getBoundingClientRect();
      setCanvasSize((current) =>
        Math.abs(current.width - rect.width) < 0.5 &&
        Math.abs(current.height - rect.height) < 0.5
          ? current
          : { width: rect.width, height: rect.height },
      );
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(element);
    window.addEventListener("resize", updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  useEffect(() => {
    const updateTheme = () =>
      setIsLight(document.documentElement.classList.contains("light"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () =>
      setIsPageVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      if (growthStartRef.current === null) {
        growthStartRef.current = performance.now() - GROWTH_DURATION;
        setHasStarted(true);
      }
      setGrowthComplete(true);
      return;
    }

    if (isInView && growthStartRef.current === null) {
      growthStartRef.current = performance.now();
      setHasStarted(true);
    }
  }, [isInView, shouldReduceMotion]);

  useEffect(() => {
    if (!hasStarted) return;
    if (shouldReduceMotion) {
      setGrowthComplete(true);
      return;
    }

    const elapsed = growthStartRef.current
      ? performance.now() - growthStartRef.current
      : 0;
    const timeoutId = window.setTimeout(
      () => setGrowthComplete(true),
      Math.max(0, GROWTH_DURATION - elapsed),
    );
    return () => window.clearTimeout(timeoutId);
  }, [hasStarted, shouldReduceMotion]);

  useEffect(() => {
    const colorSet = isLight ? "light" : "dark";
    setLeafSprites(
      groupColors.map((color) => createLeafSprite(color[colorSet])),
    );
  }, [isLight]);

  useEffect(() => {
    if (!isAnimating || !hasStarted || shouldReduceMotion) {
      setGlowingFruits(new Set());
      return;
    }

    const timeouts = new Set<number>();
    const schedule = (callback: () => void, delay: number) => {
      let timeoutId = 0;
      timeoutId = window.setTimeout(() => {
        timeouts.delete(timeoutId);
        callback();
      }, Math.max(0, delay));
      timeouts.add(timeoutId);
    };
    const elapsed = growthStartRef.current
      ? performance.now() - growthStartRef.current
      : 0;

    layout.fruits.forEach((fruit) => {
      const arrival =
        FLOW_START_DELAY + fruit.flowDelay * 800 + FLOW_DURATION;
      const sinceArrival = elapsed - arrival;
      const cycleOffset =
        sinceArrival < 0
          ? 0
          : FLOW_PERIOD - (sinceArrival % FLOW_PERIOD);

      const glowAgain = (delay: number) => {
        schedule(() => {
          setGlowingFruits((current) => new Set(current).add(fruit.key));
          schedule(() => {
            setGlowingFruits((current) => {
              const next = new Set(current);
              next.delete(fruit.key);
              return next;
            });
          }, GLOW_DURATION);
          glowAgain(FLOW_PERIOD);
        }, delay);
      };

      glowAgain(sinceArrival < 0 ? -sinceArrival : cycleOffset);
    });

    return () => {
      timeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
      timeouts.clear();
    };
  }, [
    hasStarted,
    isAnimating,
    layout.fruits,
    shouldReduceMotion,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvasSize.width <= 0 || canvasSize.height <= 0) return;

    const elapsedNow = () =>
      growthStartRef.current === null
        ? 0
        : performance.now() - growthStartRef.current;
    const draw = (elapsed: number, animate: boolean) =>
      drawTreeFrame({
        canvas,
        size: canvasSize,
        layout,
        sprites: leafSprites,
        isLight,
        elapsed,
        animate,
        litBranches,
        routes,
        leafFactor: leafFactorRef.current,
      });

    if (!isAnimating) {
      draw(
        shouldReduceMotion
          ? GROWTH_DURATION
          : hasStarted
            ? elapsedNow()
            : 0,
        false,
      );
      return;
    }

    let frameId = 0;
    let previousFrame = 0;
    let averageDrawTime = 16;
    const renderFrame = (timestamp: number) => {
      frameId = window.requestAnimationFrame(renderFrame);
      if (timestamp - previousFrame < 1000 / 60) return;
      previousFrame = timestamp;

      const frameStart = performance.now();
      draw(elapsedNow(), true);
      const drawTime = performance.now() - frameStart;
      averageDrawTime = averageDrawTime * 0.9 + drawTime * 0.1;
      if (averageDrawTime > 20) leafFactorRef.current = 0.5;
    };

    frameId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(frameId);
  }, [
    branchMap,
    canvasSize,
    hasStarted,
    isAnimating,
    isLight,
    layout,
    leafSprites,
    litBranches,
    routes,
    shouldReduceMotion,
  ]);

  return (
    <div
      role="group"
      aria-label="Tech stack grouped by area"
      className={styles.region}
    >
      <div
        ref={treeRef}
        className={`${styles.canvas} ${styles[mode]}`}
        style={
          mode === "phone"
            ? { aspectRatio: `${layout.width} / ${layout.height}` }
            : undefined
        }
      >
        <canvas
          ref={canvasRef}
          className={styles.canvasDrawing}
          aria-hidden="true"
        />

        {layout.groups.map((group) => (
          <div
            key={`label-${group.groupIndex}`}
            aria-hidden="true"
            className={styles.groupLabel}
            style={{
              left: `${(group.labelX / layout.width) * 100}%`,
              top: `${(group.labelY / layout.height) * 100}%`,
            }}
          >
            {group.title}
          </div>
        ))}

        {layout.fruits.map((fruit) => {
          const group = layout.groups[fruit.groupIndex];
          const projectsUsing =
            projectUsage.get(normalizeTechnology(fruit.name)) ?? [];
          const isActive =
            !!activeTechnology &&
            normalizeTechnology(activeTechnology) ===
              normalizeTechnology(fruit.name);
          return (
            <FruitButton
              key={fruit.key}
              fruit={fruit}
              groupTitle={group.title}
              groupIndex={fruit.groupIndex}
              mode={mode}
              color={groupColors[fruit.groupIndex % groupColors.length]}
              left={`${(fruit.x / layout.width) * 100}%`}
              top={`${(fruit.y / layout.height) * 100}%`}
              isActive={isActive}
              isGlowing={glowingFruits.has(fruit.key)}
              hasStarted={hasStarted}
              shouldReduceMotion={shouldReduceMotion}
              shouldSway={growthComplete && isInView && mode === "wide"}
              projectsUsing={projectsUsing}
              onToggle={() => toggleTechnology(fruit.name)}
              onHotChange={(isHot) => updateHotFruit(fruit.key, isHot)}
            />
          );
        })}

        <div
          className={styles.rootNode}
          style={{
            left: `${(layout.rootNodeX / layout.width) * 100}%`,
            top: `${(layout.rootNodeY / layout.height) * 100}%`,
          }}
        >
          Shiva
        </div>
      </div>

      <ul className="sr-only">
        {techStackGroups.map((group) => (
          <li key={group.title}>
            {group.title}
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
