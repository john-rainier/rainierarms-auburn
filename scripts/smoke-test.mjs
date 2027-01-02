import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const port = process.env.SMOKE_PORT || "3010";
const base = `http://127.0.0.1:${port}`;

const checks = [
  {
    path: "/",
    status: 200,
    title: "Gun Store in Auburn, WA | Rainier Arms HQ",
    h1: "Gun Store in Auburn, WA",
    includes: ["2504 Auburn Way N", "Washington Headquarters"],
  },
  {
    path: "/staccato/",
    status: 200,
    title: "Staccato 2011 Dealer in Auburn, WA | Rainier Arms",
    h1: "Staccato 2011 pistols in Auburn, WA",
    includes: ["Staccato HD C3.6"],
  },
  {
    path: "/suppressors/",
    status: 200,
    title: "Suppressors in Auburn, WA | Rainier Arms HQ",
    h1: "Suppressors & NFA in Auburn, WA",
    includes: ["How to Start an NFA Transfer"],
  },
  {
    path: "/brands/",
    status: 200,
    title: "Featured Firearm Brands in Auburn | Rainier Arms",
    h1: "Featured Brands at Auburn HQ",
    includes: ["Staccato", "SilencerCo"],
  },
  {
    path: "/showroom/",
    status: 200,
    title: "Auburn Gun Showroom | Firearms & Optics | Rainier Arms",
    h1: "The Auburn Headquarters Showroom",
    includes: ["Walk the Floor"],
  },
  {
    path: "/contact/",
    status: 200,
    title: "Auburn Gun Store Hours & Directions | Rainier Arms",
    h1: "Visit Rainier Arms in Auburn, WA",
    includes: ["2504 Auburn Way N, Auburn, WA 98002"],
  },
  {
    path: "/about/",
    status: 200,
    title: "About Rainier Arms Auburn | Washington HQ Since 2005",
    h1: "Rainier Arms HQ, Auburn Since 2005",
  },
  {
    path: "/faq/",
    status: 200,
    title: "Auburn Gun Store FAQ | FFL, Buying & Pickup | Rainier",
    h1: "Auburn Store FAQ",
  },
  {
    path: "/ffl-transfers/",
    status: 200,
    title: "FFL Transfers in Auburn, WA | Rainier Arms HQ",
    h1: "FFL Transfers in Auburn, WA",
  },
  {
    path: "/gunsmithing/",
    status: 200,
    title: "Gunsmith in Auburn, WA | Rainier Arms Auburn",
    h1: "Onsite Gunsmithing in Auburn, WA",
  },
  {
    path: "/gunsmithing/pricing/",
    status: 200,
    title: "Gunsmithing Prices in Auburn, WA | Rainier Arms Auburn",
    h1: "Gunsmithing Prices in Auburn, WA",
  },
  {
    path: "/in-store-pickup/",
    status: 200,
    title: "In-Store Pickup in Auburn, WA | Rainier Arms HQ",
    h1: "In-Store Pickup at Auburn HQ",
  },
  {
    path: "/ammunition/",
    status: 200,
    title: "Ammunition in Auburn, WA | Rainier Arms HQ",
    h1: "Ammunition at Auburn HQ",
  },
  {
    path: "/blog/",
    status: 200,
    title: "Auburn Blog | Washington Firearms Notes | Rainier Arms",
    h1: "Auburn & Washington Firearms Blog",
  },
  {
    path: "/blog/buying-a-firearm-in-washington-auburn/",
    status: 200,
    title: "Buying a Firearm in Washington at Rainier Arms Auburn",
    h1: "Buying a Firearm in Washington at Rainier Arms Auburn",
  },
  {
    path: "/apply/",
    status: 200,
    title: "Careers at Rainier Arms Auburn HQ",
    h1: "Work the Auburn floor",
  },
  {
    path: "/ci-smoke-missing-page/",
    status: 404,
    title: "Page not found | Rainier Arms Auburn",
    h1: "This page is off the floor",
  },
];

function decodeHtml(value) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function textContent(html) {
  return decodeHtml(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? textContent(match[1]) : "";
}

function extractH1(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? textContent(match[1]) : "";
}

function startServer() {
  const child = spawn("npx", ["next", "start", "-p", port], {
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
    env: { ...process.env, PORT: port },
  });

  let output = "";
  const capture = (chunk) => {
    output += chunk.toString();
  };
  child.stdout.on("data", capture);
  child.stderr.on("data", capture);

  return { child, getOutput: () => output };
}

async function waitForServer(child, getOutput) {
  const started = Date.now();
  while (Date.now() - started < 60_000) {
    if (child.exitCode !== null) {
      throw new Error(
        `next start exited before becoming ready (code ${child.exitCode}).\n${getOutput()}`,
      );
    }
    try {
      const response = await fetch(`${base}/`, { redirect: "manual" });
      if (response.status > 0) return;
    } catch {
      // Server is still starting.
    }
    await delay(400);
  }
  throw new Error(`next start did not become ready.\n${getOutput()}`);
}

async function runChecks() {
  const failures = [];

  for (const check of checks) {
    const response = await fetch(`${base}${check.path}`, {
      redirect: "follow",
    });
    const body = await response.text();
    const title = extractTitle(body);
    const h1 = extractH1(body);
    const missing = (check.includes ?? []).filter((text) => !body.includes(text));
    const problems = [];

    if (response.status !== check.status) {
      problems.push(`expected ${check.status}, got ${response.status}`);
    }
    if (check.title && title !== check.title) {
      problems.push(`expected title ${JSON.stringify(check.title)}, got ${JSON.stringify(title)}`);
    }
    if (check.h1 && h1 !== check.h1) {
      problems.push(`expected H1 ${JSON.stringify(check.h1)}, got ${JSON.stringify(h1)}`);
    }
    if (missing.length > 0) {
      problems.push(`missing text: ${missing.join(" | ")}`);
    }

    if (problems.length > 0) {
      failures.push(`${check.path}: ${problems.join("; ")}`);
    } else {
      console.log(`ok ${response.status} ${check.path}`);
    }
  }

  if (failures.length > 0) {
    throw new Error(`Smoke test failed:\n- ${failures.join("\n- ")}`);
  }
}

function stopServer(child) {
  if (!child.pid) return;
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    child.kill("SIGTERM");
  }
}

const { child, getOutput } = startServer();
let exitCode = 0;

try {
  await waitForServer(child, getOutput);
  await runChecks();
  console.log("Smoke test passed.");
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  exitCode = 1;
} finally {
  stopServer(child);
  child.stdout.destroy();
  child.stderr.destroy();
  await delay(500);
  try {
    process.kill(-child.pid, "SIGKILL");
  } catch {
    // The process group already exited.
  }
}

process.exit(exitCode);
