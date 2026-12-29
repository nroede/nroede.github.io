const diagram = document.querySelector(".assembly-diagram");
const tile = 20;
const width = 420;
const floor = 168;
const step = 1 / 240;
const gravity = 1150;
const acceleration = 8000;
const topLane = 6;
const epsilon = 0.00001;

const trophy = Array.from(diagram.children, (element) => ({
  x: Number(element.style.getPropertyValue("--column")) * tile + tile / 2,
  y: Number(element.style.getPropertyValue("--row")) * tile + 8,
}));
function gridCells(cells) {
  return cells.map(([column, level]) => ({
    x: column * tile + tile / 2,
    y: floor - (level + 1) * tile,
  }));
}

function mirroredCells(leftCells) {
  return gridCells(leftCells.flatMap(([column, level]) => [[column, level], [19 - column, level]]));
}

const biped = mirroredCells([[7, 0], [8, 0], [8, 1], [8, 2], [8, 3], [9, 3], [8, 4], [9, 4]]);
const robotArm = gridCells([
  [9, 0], [10, 0], [8, 0],
  [8, 1], [9, 1],
  [9, 2], [10, 2], [8, 2],
  [9, 3], [10, 3], [8, 3], [11, 3], [12, 3],
  [11, 4],
  [11, 5], [12, 5],
]);
const crab = mirroredCells([[7, 0], [8, 0], [8, 1], [9, 1], [8, 2], [7, 2], [9, 2], [7, 3]]);
const shapes = [trophy, biped, robotArm, crab];
const blocks = Array.from(diagram.children, (element) => ({ element }));
let shapeIndex = 0;
let phase = "supply";
let elapsed = 0;
let placed = 0;
let moving = [];

function feedBlocks() {
  phase = "supply";
  elapsed = 0;
  placed = 0;
  blocks.forEach((block, index) => {
    const slot = Math.floor(index / 2);
    const left = slot < 4 ? 24 : 54;
    block.x = index % 2 === 0 ? left : width - tile - left;
    block.y = -30 - (3 - slot % 4) * tile;
    block.vx = 0;
    block.vy = 0;
    block.side = index % 2 === 0 ? -1 : 1;
  });
}

// Sweep one axis to the closest contact. Even a large step cannot cross a tile.
function move(block, axis, distance) {
  if (distance === 0) return null;
  const positive = distance > 0;
  const other = axis === "x" ? "y" : "x";
  const destination = block[axis] + distance;
  let limit = positive ? Infinity : -Infinity;
  let contact = null;
  if (axis === "x") limit = positive ? width - tile - 8 : 8;
  if (axis === "y" && positive) limit = floor - tile;

  for (const obstacle of blocks) {
    if (obstacle === block ||
        block[other] + tile <= obstacle[other] + epsilon ||
        obstacle[other] + tile <= block[other] + epsilon) continue;
    const edge = positive ? obstacle[axis] - tile : obstacle[axis] + tile;
    if (positive ? edge >= block[axis] - epsilon && edge < limit
                 : edge <= block[axis] + epsilon && edge > limit) {
      limit = edge;
      contact = obstacle;
    }
  }

  block[axis] = positive ? Math.min(destination, limit) : Math.max(destination, limit);
  return Math.abs(block[axis] - destination) > epsilon ? { contact } : null;
}

function fall(block) {
  if (phase === "collapse" &&
      (!clearOfBuildArea(block) || (elapsed < 0.85 && outwardDistance(block) < block.clearance))) {
    block.vx += block.side * 580 * step;
  }
  const hit = move(block, "x", block.vx * step);
  if (hit?.contact) {
    const impulse = (block.vx - hit.contact.vx) * 0.55;
    if (impulse * block.vx > 0) {
      block.vx -= impulse;
      hit.contact.vx += impulse;
    }
  } else if (hit) {
    block.vx *= -0.3;
  }
  block.vy += gravity * step;
  if (move(block, "y", block.vy * step)) {
    block.vy = Math.abs(block.vy) > 55 ? -block.vy * 0.22 : 0;
    block.vx *= Math.exp(-6 * step);
  }
}

function outwardDistance(block) {
  return block.side * (block.x + tile / 2 - width / 2);
}

function clearOfBuildArea(block) {
  return outwardDistance(block) >= 70 - epsilon;
}

// Round the two turns above the stack, where there is room to curve.
function routeToCell(block, target) {
  const direction = Math.sign(target.x - block.x);
  const start = Math.min(block.x, target.x);
  const end = Math.max(block.x, target.x) + tile;
  const obstacles = blocks.filter((other) => other !== block && other.x < end && other.x + tile > start);
  const clearance = Math.min(block.y, target.y, ...obstacles.map((other) => other.y - tile));
  const lane = Math.max(topLane, clearance - 24);
  const radius = Math.min(24, Math.abs(target.x - block.x) / 2, block.y - lane, target.y - lane);
  const path = [];
  for (let sample = 0; sample <= 6; sample += 1) {
    const t = sample / 6;
    path.push({ x: block.x + direction * radius * t ** 2, y: lane + radius * (1 - t) ** 2 });
  }
  for (let sample = 0; sample <= 6; sample += 1) {
    const t = sample / 6;
    path.push({ x: target.x - direction * radius * (1 - t) ** 2, y: lane + radius * t ** 2 });
  }
  path.push({ ...target, remaining: 0 });
  for (let index = path.length - 2; index >= 0; index -= 1) {
    const next = path[index + 1];
    const point = path[index];
    point.remaining = next.remaining + Math.hypot(next.x - point.x, next.y - point.y);
  }
  return path;
}

function guide(block) {
  const point = block.path[block.waypoint];
  const remaining = Math.hypot(point.x - block.x, point.y - block.y) + point.remaining;
  const speed = Math.min(640, Math.sqrt(2 * acceleration * remaining));
  block.speed = Math.min(speed, block.speed + acceleration * step);
  let travel = block.speed * step;
  while (block.waypoint < block.path.length && travel > epsilon) {
    const target = block.path[block.waypoint];
    const dx = target.x - block.x;
    const dy = target.y - block.y;
    const distance = Math.hypot(dx, dy);
    if (distance > epsilon) {
      const fraction = Math.min(1, travel / distance);
      move(block, "x", dx * fraction);
      move(block, "y", dy * fraction);
      if (Math.hypot(target.x - block.x, target.y - block.y) > epsilon) return;
    }
    block.waypoint += 1;
    travel -= distance;
  }
}

function sideOf(cell) {
  return cell.x + tile / 2 < width / 2 ? -1 : 1;
}

function launchNext() {
  const shape = shapes[shapeIndex];
  const first = shape[placed];
  const second = shape[placed + 1];
  // For the arm, finish each row before lifting blocks to the next one.
  const together = second && first.y === second.y && sideOf(first) !== sideOf(second);
  const targets = shape !== robotArm || together ? [first, second] : [first];
  moving = targets.map((target) => {
    const side = sideOf(target);
    const block = blocks.filter((candidate) => candidate.side === side && !candidate.attached)
      .sort((a, b) => a.y - b.y)[0];
    Object.assign(block, {
      path: routeToCell(block, target),
      waypoint: 0,
      speed: 0,
    });
    return block;
  });
}

function startBuild() {
  phase = "build";
  placed = 0;
  blocks.forEach((block) => { block.attached = false; });
  launchNext();
}

function advance() {
  elapsed += step;

  if (phase === "build") {
    for (const block of moving) {
      if (block.waypoint < block.path.length) guide(block);
    }
    if (moving.every((block) => block.waypoint === block.path.length)) {
      moving.forEach((block) => { block.attached = true; });
      placed += moving.length;
      if (placed < blocks.length) launchNext();
      else {
        phase = "hold";
        elapsed = 0;
      }
    }
  } else if (phase === "hold") {
    if (elapsed < 0.8) return;
    phase = "collapse";
    elapsed = 0;
    blocks.forEach((block, index) => {
      const spread = Math.abs(block.x + tile / 2 - width / 2);
      block.clearance = 80 + ((index * 7) % 5) * 12;
      block.vx = block.side * (110 + spread * 1.8 + (index % 5) * 12);
      block.vy = -55 - (index % 4) * 32;
    });
  } else {
    // Move lower blocks first so a falling stack keeps its vertical support.
    for (const block of [...blocks].sort((a, b) => b.y - a.y)) fall(block);
    if (phase === "supply" && elapsed >= 1.15) {
      startBuild();
    } else if (phase === "collapse" && elapsed >= 1.1 &&
               blocks.every((block) => clearOfBuildArea(block) && Math.abs(block.vx) < 18 && Math.abs(block.vy) < 15)) {
      shapeIndex = (shapeIndex + 1) % shapes.length;
      startBuild();
    }
  }
}

function paint() {
  for (const { element, x, y } of blocks) {
    element.style.transform = `translate(${x / tile * 100}%, ${y / tile * 100}%)`;
  }
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let visible = false;
let frame = 0;
let last = null;
let pending = 0;

function tick(now) {
  if (last !== null) pending += Math.min((now - last) / 1000, 0.05);
  last = now;
  while (pending >= step) {
    advance();
    pending -= step;
  }
  paint();
  frame = requestAnimationFrame(tick);
}

function updateMotion() {
  if (visible && !reducedMotion.matches) {
    if (!frame) frame = requestAnimationFrame(tick);
  } else {
    cancelAnimationFrame(frame);
    frame = 0;
    last = null;
    pending = 0;
    if (reducedMotion.matches) {
      for (const { element } of blocks) element.style.removeProperty("transform");
      shapeIndex = 0;
      feedBlocks();
    }
  }
}

feedBlocks();
reducedMotion.addEventListener("change", updateMotion);
const observer = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateMotion();
});
observer.observe(diagram);
