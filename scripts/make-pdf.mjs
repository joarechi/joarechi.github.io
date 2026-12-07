// 이력서 PDF 생성 → dist-private/resume-ko.pdf (공개 배포 out/에는 넣지 않음, dist-private/는 .gitignore 대상)
// npm run build 뒤 postbuild로 자동 실행. 순서:
//   1) 공개용 out/을 잠시 옮겨 두고
//   2) RESUME_VARIANT=pdf 로 한 번 더 빌드(보안 도구명·수치 등 PDF 전용 상세 포함, lib/variant.ts)
//   3) 그 결과를 dist-private/site/로 옮겨 Chrome 헤드리스로 인쇄
//   4) 공개용 out/을 되돌린다 — 공개 HTML에는 PDF 전용 문구가 들어가지 않는다.
// 브라우저가 없으면 경고만 하고 넘어간다(빌드는 실패시키지 않음). 인쇄 모양은 app/globals.css @page / @media print.
import http from "node:http";
import { createReadStream, existsSync, statSync, mkdirSync, mkdtempSync, rmSync, renameSync } from "node:fs";
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

// 같은 프로세스의 서버가 응답해야 하므로 인쇄는 비동기 실행.
const run = promisify(execFile);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const pdfDir = path.join(root, "dist-private");
const siteDir = path.join(pdfDir, "site");
const parkedWeb = path.join(root, ".out-web-parked");
const targets = [{ route: "/", file: "resume-ko.pdf" }];

const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));

if (process.env.CI) {
  console.log("[pdf] CI 환경이라 PDF 생성을 건너뜀 (공개 배포에는 PDF 불필요)");
  process.exit(0);
}

if (!chrome) {
  console.warn("[pdf] Chrome/Chromium을 찾지 못해 PDF 생성을 건너뜀 (CHROME_PATH로 지정 가능)");
  process.exit(0);
}

// 1~3) PDF용 빌드
mkdirSync(pdfDir, { recursive: true });
rmSync(siteDir, { recursive: true, force: true });
rmSync(parkedWeb, { recursive: true, force: true });
const hadWeb = existsSync(outDir);
if (hadWeb) renameSync(outDir, parkedWeb);
try {
  execFileSync(path.join(root, "node_modules", ".bin", "next"), ["build"], {
    cwd: root,
    stdio: "ignore",
    env: { ...process.env, RESUME_VARIANT: "pdf" },
  });
  renameSync(outDir, siteDir);
} catch (error) {
  console.warn("[pdf] PDF용 빌드 실패:", error.message);
} finally {
  // 4) 공개용 out/ 복구
  rmSync(outDir, { recursive: true, force: true });
  if (hadWeb) renameSync(parkedWeb, outDir);
}

if (!existsSync(siteDir)) process.exit(0);

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };

const server = http.createServer((req, res) => {
  const p = decodeURIComponent((req.url || "/").split("?")[0]);
  let file = path.join(siteDir, p);
  if (!file.startsWith(siteDir)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  createReadStream(file).pipe(res);
});

server.listen(0, "127.0.0.1", async () => {
  const { port } = server.address();
  // 이미 떠 있는 Chrome과 프로필이 겹치면 헤드리스가 멈추므로 임시 프로필을 쓴다.
  const profile = mkdtempSync(path.join(os.tmpdir(), "resume-pdf-"));
  try {
    for (const { route, file } of targets) {
      const outPdf = path.join(pdfDir, file);
      await run(
        chrome,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-sandbox",
          "--no-first-run",
          "--no-default-browser-check",
          `--user-data-dir=${profile}`,
          "--no-pdf-header-footer",
          `--print-to-pdf=${outPdf}`,
          `http://127.0.0.1:${port}${route}`,
        ],
        { timeout: 90000 },
      );
      console.log(`[pdf] dist-private/${file} (${Math.round(statSync(outPdf).size / 1024)} KB)`);
    }
  } catch (error) {
    console.warn("[pdf] 생성 실패:", error.message);
  } finally {
    rmSync(profile, { recursive: true, force: true });
    server.close();
  }
});
