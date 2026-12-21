export type TechTreeMode = "wide" | "tablet" | "phone";

export type TechGroup = {
  title: string;
  items: readonly string[];
};

export type TreePoint = {
  x: number;
  y: number;
};

export type BranchKind = "root" | "trunk" | "limb" | "branch" | "twig";

export type BranchSegment = {
  id: string;
  parentId: string | null;
  points: TreePoint[];
  thickness: number;
  groupIndex: number | null;
  kind: BranchKind;
  depth: number;
  growthStart: number;
  growthDuration: number;
  length: number;
};

export type TechTreeFruit = {
  key: string;
  name: string;
  groupIndex: number;
  itemIndex: number;
  x: number;
  y: number;
  branchChainIds: string[];
  flowDelay: number;
  revealDelay: number;
};

export type TechTreeLeaf = {
  x: number;
  y: number;
  groupIndex: number;
  size: number;
  phase: number;
  cycle: number;
  rotation: number;
};

export type TechTreeGroupLayout = {
  title: string;
  groupIndex: number;
  centerX: number;
  centerY: number;
  labelX: number;
  labelY: number;
  leafRx: number;
  leafRy: number;
  limbId: string;
  fruits: TechTreeFruit[];
};

export type TechTreeLayout = {
  width: number;
  height: number;
  rootX: number;
  rootY: number;
  rootNodeX: number;
  rootNodeY: number;
  branches: BranchSegment[];
  groups: TechTreeGroupLayout[];
  fruits: TechTreeFruit[];
  leaves: TechTreeLeaf[];
  leafCount: number;
};

type GroupSlot = {
  side: -1 | 1;
  centerX: number;
  centerY: number;
  attachY: number;
};

type FruitDraft = Omit<TechTreeFruit, "branchChainIds"> & {
  twigId: string;
};

const wideSlots: GroupSlot[] = [
  { side: -1, centerX: 465, centerY: 260, attachY: 335 },
  { side: 1, centerX: 1135, centerY: 860, attachY: 890 },
  { side: -1, centerX: 300, centerY: 500, attachY: 555 },
  { side: 1, centerX: 1300, centerY: 600, attachY: 660 },
  { side: 1, centerX: 1135, centerY: 260, attachY: 335 },
  { side: -1, centerX: 465, centerY: 730, attachY: 770 },
];

const tabletSlots: GroupSlot[] = [
  { side: -1, centerX: 250, centerY: 250, attachY: 365 },
  { side: 1, centerX: 750, centerY: 1160, attachY: 1240 },
  { side: -1, centerX: 240, centerY: 700, attachY: 780 },
  { side: 1, centerX: 770, centerY: 700, attachY: 780 },
  { side: 1, centerX: 750, centerY: 250, attachY: 365 },
  { side: -1, centerX: 250, centerY: 1160, attachY: 1240 },
];

const phoneRowGap = 74;
const tabletRowGap = 108;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

function hashSeed(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 16777619);
  }
  return hash >>> 0;
}

function createRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function cubicPoints(
  start: TreePoint,
  control1: TreePoint,
  control2: TreePoint,
  end: TreePoint,
  samples = 10,
) {
  const points: TreePoint[] = [];
  for (let step = 0; step <= samples; step += 1) {
    const t = step / samples;
    const inverse = 1 - t;
    const a = inverse ** 3;
    const b = 3 * inverse ** 2 * t;
    const c = 3 * inverse * t ** 2;
    const d = t ** 3;
    points.push({
      x: a * start.x + b * control1.x + c * control2.x + d * end.x,
      y: a * start.y + b * control1.y + c * control2.y + d * end.y,
    });
  }
  return points;
}

function polylineLength(points: TreePoint[]) {
  let length = 0;
  for (let index = 1; index < points.length; index += 1) {
    length += Math.hypot(
      points[index].x - points[index - 1].x,
      points[index].y - points[index - 1].y,
    );
  }
  return length;
}

function pointAtFraction(points: TreePoint[], fraction: number): TreePoint {
  const targetLength = polylineLength(points) * clamp(fraction, 0, 1);
  let traversed = 0;

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const length = Math.hypot(current.x - previous.x, current.y - previous.y);
    if (traversed + length >= targetLength) {
      const ratio = length === 0 ? 0 : (targetLength - traversed) / length;
      return {
        x: previous.x + (current.x - previous.x) * ratio,
        y: previous.y + (current.y - previous.y) * ratio,
      };
    }
    traversed += length;
  }

  return points[points.length - 1];
}

function tangentAtFraction(points: TreePoint[], fraction: number) {
  const index = clamp(
    Math.floor(fraction * (points.length - 1)),
    1,
    points.length - 1,
  );
  return Math.atan2(
    points[index].y - points[index - 1].y,
    points[index].x - points[index - 1].x,
  );
}

function constrainToLobe(
  point: TreePoint,
  centerX: number,
  centerY: number,
  radiusX: number,
  radiusY: number,
) {
  const dx = (point.x - centerX) / radiusX;
  const dy = (point.y - centerY) / radiusY;
  const distance = Math.hypot(dx, dy);
  if (distance <= 0.92) return point;
  const scale = 0.92 / distance;
  return {
    x: centerX + dx * scale * radiusX,
    y: centerY + dy * scale * radiusY,
  };
}

function makeSegment(
  segment: Omit<BranchSegment, "length">,
): BranchSegment {
  return { ...segment, length: polylineLength(segment.points) };
}

function nearestPointOnSegments(
  point: TreePoint,
  segments: BranchSegment[],
) {
  let nearest = segments[0];
  let nearestPoint = nearest.points[0];
  let shortestDistance = Number.POSITIVE_INFINITY;

  segments.forEach((segment) => {
    segment.points.forEach((candidate) => {
      const distance = Math.hypot(candidate.x - point.x, candidate.y - point.y);
      if (distance < shortestDistance) {
        nearest = segment;
        nearestPoint = candidate;
        shortestDistance = distance;
      }
    });
  });

  return { segment: nearest, point: nearestPoint };
}

function allocateLeaves(groups: TechGroup[], total: number) {
  const totalItems = groups.reduce((sum, group) => sum + group.items.length, 0);
  if (!totalItems) return groups.map(() => 0);

  const exact = groups.map((group) => (total * group.items.length) / totalItems);
  const allocated = exact.map(Math.floor);
  let remainder = total - allocated.reduce((sum, count) => sum + count, 0);

  exact
    .map((count, index) => ({ index, fraction: count - allocated[index] }))
    .sort((left, right) => right.fraction - left.fraction)
    .forEach(({ index }) => {
      if (remainder > 0) {
        allocated[index] += 1;
        remainder -= 1;
      }
    });

  return allocated;
}

function createFruitPositions(
  group: TechGroup,
  groupIndex: number,
  centerX: number,
  centerY: number,
  mode: TechTreeMode,
  width: number,
  cursorY: number,
) {
  const isPhone = mode === "phone";
  const columns = isPhone
    ? 2
    : mode === "tablet"
      ? 2
      : group.items.length >= 7
        ? 3
        : 2;
  const rowCount = Math.ceil(group.items.length / columns);
  const rowGap = isPhone
    ? phoneRowGap
    : mode === "tablet"
      ? tabletRowGap
      : 70;
  const fruitCenterY = isPhone
    ? cursorY + 82 + (rowCount - 1) * rowGap / 2
    : centerY;
  const items = group.items.map((name, itemIndex) => {
    const row = Math.floor(itemIndex / columns);
    const column = itemIndex % columns;
    const itemsInRow = Math.min(columns, group.items.length - row * columns);
    const rowCenterOffset = (itemsInRow - 1) / 2;
    const columnSpacing = isPhone
      ? 180
      : mode === "tablet"
        ? 250
        : columns === 3
          ? 220
          : 230;
    const x = isPhone
      ? width / 2 + (column - rowCenterOffset) * columnSpacing
      : centerX + (column - rowCenterOffset) * columnSpacing;
    const y = isPhone
      ? cursorY + 82 + row * rowGap
      : centerY + (row - (rowCount - 1) / 2) * rowGap;

    return {
      key: `${groupIndex}:${itemIndex}`,
      name,
      groupIndex,
      itemIndex,
      x,
      y,
    };
  });

  return {
    items,
    rowCount,
    rowGap,
    fruitCenterY,
    labelY: isPhone
      ? cursorY + 24
      : fruitCenterY + (rowCount - 1) * rowGap / 2 + 54,
    nextCursorY: isPhone
      ? cursorY + 114 + rowCount * rowGap
      : cursorY,
  };
}

function createLayout(groups: TechGroup[], mode: TechTreeMode): TechTreeLayout {
  const isPhone = mode === "phone";
  const isTablet = mode === "tablet";
  const width = isPhone ? 390 : isTablet ? 1000 : 1600;
  const height = isPhone
    ? 145 + groups.reduce(
        (sum, group) =>
          sum + 114 + Math.ceil(group.items.length / 2) * phoneRowGap,
        0,
      )
    : isTablet
      ? 1420
      : 1000;
  const rootX = isPhone ? 38 : width / 2;
  const rootY = height - (isPhone ? 54 : 70);
  const rootNodeX = rootX;
  const rootNodeY = rootY + 30;
  const branches: BranchSegment[] = [];
  const fruits: TechTreeFruit[] = [];
  const groupLayouts: TechTreeGroupLayout[] = [];

  const root = makeSegment({
    id: "root",
    parentId: null,
    points: cubicPoints(
      { x: rootX, y: rootY + 26 },
      { x: rootX - 2, y: rootY + 18 },
      { x: rootX + 2, y: rootY + 8 },
      { x: rootX, y: rootY },
      4,
    ),
    thickness: isPhone ? 10 : 18,
    groupIndex: null,
    kind: "root",
    depth: 0,
    growthStart: 0,
    growthDuration: 0.42,
  });
  branches.push(root);

  const rootCount = isPhone ? 4 : 5;
  for (let index = 0; index < rootCount; index += 1) {
    const ratio = index / (rootCount - 1);
    const sideOffset = (ratio - 0.5) * (isPhone ? 54 : 210);
    const end = { x: rootX + sideOffset, y: height - 5 };
    const start = { x: rootX, y: rootY + 3 };
    branches.push(
      makeSegment({
        id: `root-${index}`,
        parentId: "root",
        points: cubicPoints(
          start,
          { x: rootX + sideOffset * 0.14, y: rootY + 18 },
          { x: rootX + sideOffset * 0.78, y: height - 22 },
          end,
          8,
        ),
        thickness: isPhone ? 2.2 : 3.4,
        groupIndex: null,
        kind: "root",
        depth: 1,
        growthStart: 0.05,
        growthDuration: 0.5,
      }),
    );
  }

  const trunkStart = { x: rootX, y: rootY };
  const trunkEnd = { x: isPhone ? rootX + 4 : rootX - 10, y: isPhone ? 24 : 70 };
  const trunk = makeSegment({
    id: "trunk",
    parentId: "root",
    points: cubicPoints(
      trunkStart,
      {
        x: isPhone ? rootX - 12 : rootX - 92,
        y: rootY - (isPhone ? height * 0.28 : 230),
      },
      {
        x: isPhone ? rootX + 10 : rootX + 78,
        y: isPhone ? height * 0.38 : 300,
      },
      trunkEnd,
      26,
    ),
    thickness: isPhone ? 18 : isTablet ? 32 : 40,
    groupIndex: null,
    kind: "trunk",
    depth: 0,
    growthStart: 0.12,
    growthDuration: 1.35,
  });
  branches.push(trunk);

  const totalFruitCount = groups.reduce((sum, group) => sum + group.items.length, 0);
  let phoneCursor = 42;
  let fruitOrder = 0;

  groups.forEach((group, groupIndex) => {
    const slot = isPhone
      ? {
          side: 1 as const,
          centerX: width * 0.57,
          centerY: phoneCursor + 82,
          attachY: phoneCursor + 45,
        }
      : (isTablet ? tabletSlots : wideSlots)[groupIndex] ?? {
          side: (groupIndex % 2 === 0 ? -1 : 1) as -1 | 1,
          centerX: width / 2 + (groupIndex % 2 === 0 ? -1 : 1) * width * 0.28,
          centerY: height * (0.23 + (groupIndex % 3) * 0.25),
          attachY: height * (0.32 + (groupIndex % 3) * 0.23),
        };
    const rows = Math.ceil(
      group.items.length /
        (isPhone || isTablet ? 2 : group.items.length >= 7 ? 3 : 2),
    );
    const leafRx = isPhone
      ? 170
      : 150 + group.items.length * (isTablet ? 10 : 11);
    const leafRy = isPhone
      ? Math.max(95, rows * (phoneRowGap / 2) + 72)
      : 115 + rows * (isTablet ? 24 : 15);
    const positions = createFruitPositions(
      group,
      groupIndex,
      slot.centerX,
      slot.centerY,
      mode,
      width,
      phoneCursor,
    );
    const centerY = isPhone ? positions.fruitCenterY : slot.centerY;
    const lobe = { x: slot.centerX, y: centerY, rx: leafRx, ry: leafRy };
    const random = createRandom(
      hashSeed(`${group.title}:${group.items.join("|")}`),
    );
    const trunkPoint = isPhone
      ? { x: rootX, y: slot.attachY }
      : trunk.points.reduce((best, point) =>
          Math.abs(point.y - slot.attachY) < Math.abs(best.y - slot.attachY)
            ? point
            : best,
        trunk.points[0]);
    const innerPoint = isPhone
      ? { x: 92, y: centerY }
      : {
          x: slot.centerX - slot.side * leafRx * 0.5,
          y: centerY + (random() - 0.5) * 28,
        };
    const limbId = `limb-${groupIndex}`;
    const limbPoints = cubicPoints(
      trunkPoint,
      {
        x: trunkPoint.x + (innerPoint.x - trunkPoint.x) * 0.33,
        y: trunkPoint.y - (isPhone ? 0 : 55 + random() * 45),
      },
      {
        x: innerPoint.x - slot.side * 34,
        y: innerPoint.y + (random() - 0.5) * 60,
      },
      innerPoint,
      16,
    );
    const limb = makeSegment({
      id: limbId,
      parentId: "trunk",
      points: limbPoints,
      thickness:
        (isPhone ? 8 : isTablet ? 12 : 15) +
        Math.min(group.items.length, 9) * 0.52,
      groupIndex,
      kind: "limb",
      depth: 0,
      growthStart: 0.78,
      growthDuration: 0.78,
    });
    branches.push(limb);

    const groupBranches = [limb];
    let nextBranchId = 0;

    const grow = (parent: BranchSegment, depth: number) => {
      if (depth <= 0) return;
      const forkFraction = 0.48 + random() * 0.3;
      const splitPoint = pointAtFraction(parent.points, forkFraction);
      const angle = tangentAtFraction(parent.points, forkFraction);
      const parentLength = parent.length;
      const childCount = depth === 1 ? 2 : 2 + Math.floor(random() * 2);

      for (let childIndex = 0; childIndex < childCount; childIndex += 1) {
        const spread = 0.4 + random() * 0.32;
        const offset =
          (childIndex - (childCount - 1) / 2) * spread;
        const childAngle = angle + offset + (random() - 0.5) * 0.36;
        const length = parentLength * (0.5 + random() * 0.18);
        const rawEnd = {
          x: splitPoint.x + Math.cos(childAngle) * length,
          y: splitPoint.y + Math.sin(childAngle) * length,
        };
        const end = constrainToLobe(
          rawEnd,
          lobe.x,
          lobe.y,
          lobe.rx,
          lobe.ry,
        );
        const normalX = -Math.sin(childAngle);
        const normalY = Math.cos(childAngle);
        const curve = (random() - 0.5) * length * 0.16;
        const id = `branch-${groupIndex}-${nextBranchId++}`;
        const segment = makeSegment({
          id,
          parentId: parent.id,
          points: cubicPoints(
            splitPoint,
            {
              x: splitPoint.x + (end.x - splitPoint.x) * 0.34 + normalX * curve,
              y: splitPoint.y + (end.y - splitPoint.y) * 0.34 + normalY * curve,
            },
            {
              x: splitPoint.x + (end.x - splitPoint.x) * 0.68 + normalX * curve * 0.45,
              y: splitPoint.y + (end.y - splitPoint.y) * 0.68 + normalY * curve * 0.45,
            },
            end,
            9,
          ),
          thickness: parent.thickness * 0.65,
          groupIndex,
          kind: "branch",
          depth: parent.depth + 1,
          growthStart: 1.15 + (3 - depth) * 0.24,
          growthDuration: 0.46,
        });
        branches.push(segment);
        groupBranches.push(segment);
        grow(segment, depth - 1);
      }
    };
    grow(limb, 3);

    const drafts: FruitDraft[] = positions.items.map((fruit) => {
      const stemPoint = { x: fruit.x, y: fruit.y - 28 };
      const nearest = nearestPointOnSegments(stemPoint, groupBranches);
      const twigId = `twig-${fruit.key}`;
      const twigPoints = cubicPoints(
        nearest.point,
        {
          x: nearest.point.x + (stemPoint.x - nearest.point.x) * 0.35,
          y: nearest.point.y + (stemPoint.y - nearest.point.y) * 0.2 - 7,
        },
        {
          x: nearest.point.x + (stemPoint.x - nearest.point.x) * 0.72,
          y: stemPoint.y + 5,
        },
        stemPoint,
        6,
      );
      branches.push(
        makeSegment({
          id: twigId,
          parentId: nearest.segment.id,
          points: twigPoints,
          thickness: isPhone ? 1.3 : 1.7,
          groupIndex,
          kind: "twig",
          depth: 4,
          growthStart: 2.05,
          growthDuration: 0.28,
        }),
      );

      const flowDelay =
        (rootY - trunkPoint.y) / (isPhone ? 1450 : 1600) +
        fruit.itemIndex * 0.035;
      const revealDelay =
        2.2 +
        (fruitOrder / Math.max(1, totalFruitCount - 1)) * 0.72;
      fruitOrder += 1;

      return {
        ...fruit,
        twigId,
        flowDelay,
        revealDelay,
      };
    });

    const allSegments = new Map(branches.map((segment) => [segment.id, segment]));
    drafts.forEach((draft) => {
      const chain: string[] = [];
      let segment = allSegments.get(draft.twigId);
      while (segment) {
        chain.unshift(segment.id);
        segment = segment.parentId
          ? allSegments.get(segment.parentId)
          : undefined;
      }

      fruits.push({
        key: draft.key,
        name: draft.name,
        groupIndex: draft.groupIndex,
        itemIndex: draft.itemIndex,
        x: draft.x,
        y: draft.y,
        branchChainIds: chain,
        flowDelay: draft.flowDelay,
        revealDelay: draft.revealDelay,
      });
    });

    groupLayouts.push({
      title: group.title,
      groupIndex,
      centerX: slot.centerX,
      centerY,
      labelX: slot.centerX,
      labelY: positions.labelY,
      leafRx,
      leafRy,
      limbId,
      fruits: fruits.filter((fruit) => fruit.groupIndex === groupIndex),
    });

    if (isPhone) phoneCursor = positions.nextCursorY;
  });

  const leafCount = isPhone ? 120 : isTablet ? 250 : 450;
  const leaves: TechTreeLeaf[] = [];
  const leafCounts = allocateLeaves(groups, leafCount);
  groups.forEach((group, groupIndex) => {
    const groupLayout = groupLayouts[groupIndex];
    const random = createRandom(
      hashSeed(`leaves:${group.title}:${group.items.join("|")}`),
    );
    for (let index = 0; index < leafCounts[groupIndex]; index += 1) {
      let dx = 0;
      let dy = 0;
      let tries = 0;
      do {
        dx = random() * 2 - 1;
        dy = random() * 2 - 1;
        tries += 1;
      } while (dx * dx + dy * dy > 1 && tries < 20);
      leaves.push({
        x: groupLayout.centerX + dx * groupLayout.leafRx,
        y: groupLayout.centerY + dy * groupLayout.leafRy,
        groupIndex,
        size: 2.1 + random() * 2.7,
        phase: random() * Math.PI * 2,
        cycle: 3000 + random() * 3000,
        rotation: (random() - 0.5) * 0.8,
      });
    }
  });

  return {
    width,
    height,
    rootX,
    rootY,
    rootNodeX,
    rootNodeY,
    branches,
    groups: groupLayouts,
    fruits,
    leaves,
    leafCount,
  };
}

export function createTechTreeLayout(
  groups: readonly TechGroup[],
  mode: TechTreeMode,
): TechTreeLayout {
  return createLayout([...groups], mode);
}
