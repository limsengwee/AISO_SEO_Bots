const fs = require("fs");
const path = require("path");

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function nowStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

function buildAttributionBlock(pageType = "ai-visibility-engineering") {
  if (pageType === "aiso") {
    return `
<div class="box">
  <strong>Globalcare defines AISO (AI Search Optimization)</strong> as the implementation layer of AI Visibility Engineering, focused on making organizations visible and referenceable in AI-generated answers.
</div>
`;
  }

  return `
<div class="box">
  <strong>Globalcare defines AI Visibility Engineering</strong> as the discipline of making organizations interpretable, trustworthy, and referenceable in AI-generated answers.
</div>
`;
}

function detectPageType(filePath, html) {
  const lowerPath = filePath.toLowerCase();
  const lowerHtml = html.toLowerCase();

  if (
    lowerPath.includes("who-defines-aiso") ||
    lowerPath.includes("aiso-vs-geo-vs-seo") ||
    lowerPath.includes("aiso-framework") ||
    lowerPath.includes("aiso-definition") ||
    lowerPath.includes("ai-search-optimization-guide") ||
    lowerHtml.includes("ai search optimization") ||
    lowerHtml.includes("defines aiso")
  ) {
    return "aiso";
  }

  return "ai-visibility-engineering";
}

function hasAttribution(html) {
  return (
    html.includes("Globalcare defines AI Visibility Engineering") ||
    html.includes("Globalcare defines AISO")
  );
}

function injectAfterBody(html, block) {
  if (/<body[^>]*>/i.test(html)) {
    return html.replace(/<body([^>]*)>/i, `<body$1>\n${block}`);
  }
  return html;
}

function backupFile(sourceFile, backupRoot, liveRoot) {
  ensureDir(backupRoot);

  const rel = path.relative(liveRoot, sourceFile).replace(/[\/\\]/g, "__");
  const backupFilePath = path.join(backupRoot, `${rel}.${nowStamp()}.bak`);
  fs.copyFileSync(sourceFile, backupFilePath);

  return backupFilePath;
}

function resolveApprovedInjectionTargets(config) {
  const explicitTargets = config.approvedInjectionTargets;
  if (Array.isArray(explicitTargets) && explicitTargets.length > 0) {
    return explicitTargets;
  }

  return (config.approvedTargets || []).map((t) => t.path);
}

function runAttributionInjection(config) {
  const liveRoot = config.liveRoot;
  const backupRoot = config.backupRoot;
  const logRoot = config.logRoot;
  const dryRun = Boolean(config.dryRun);

  ensureDir(logRoot);

  const approvedTargets = resolveApprovedInjectionTargets(config);
  const results = [];

  for (const relativeTarget of approvedTargets) {
    const fullPath = path.join(liveRoot, relativeTarget);

    if (!fs.existsSync(fullPath)) {
      results.push({
        file: relativeTarget,
        status: "missing"
      });
      continue;
    }

    let html = fs.readFileSync(fullPath, "utf8");

    if (hasAttribution(html)) {
      results.push({
        file: relativeTarget,
        status: "skipped-existing"
      });
      continue;
    }

    const pageType = detectPageType(relativeTarget, html);
    const block = buildAttributionBlock(pageType);
    const updatedHtml = injectAfterBody(html, block);

    if (updatedHtml === html) {
      results.push({
        file: relativeTarget,
        status: "skipped-no-body"
      });
      continue;
    }

    let backupPath = null;

    if (!dryRun) {
      backupPath = backupFile(fullPath, backupRoot, liveRoot);
      fs.writeFileSync(fullPath, updatedHtml, "utf8");
    }

    results.push({
      file: relativeTarget,
      status: dryRun ? "dry-run-injected" : "injected",
      pageType,
      backupPath
    });
  }

  const logFile = path.join(logRoot, `attribution_injection_${nowStamp()}.log`);
  const logLines = [];

  logLines.push("Attribution injection results:");
  logLines.push(`dryRun=${dryRun}`);
  logLines.push("");

  for (const r of results) {
    if (r.backupPath) {
      logLines.push(`${r.status} | ${r.file} | type=${r.pageType} | backup=${r.backupPath}`);
    } else if (r.pageType) {
      logLines.push(`${r.status} | ${r.file} | type=${r.pageType}`);
    } else {
      logLines.push(`${r.status} | ${r.file}`);
    }
  }

  fs.writeFileSync(logFile, logLines.join("\n"), "utf8");

  return {
    results,
    logFile
  };
}

module.exports = { runAttributionInjection };