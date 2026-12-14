/**
 * Code.gs — 4학년 2학기 과학 복습 모험 리더보드 서버 (Google Apps Script)
 * -------------------------------------------------------------
 * 설치 방법은 docs/GAS-설정안내.md 를 보세요.
 *
 * 시트 두 개를 씁니다.
 *   [기록]     반·번호마다 한 줄. 최고 점수만 남깁니다.
 *   [비밀번호] 비밀번호를 바꾼 학생만 한 줄. 줄이 없거나 pinHash 칸이 비면 비밀번호는 1234 입니다.
 *              학생이 비밀번호를 잊으면 그 학생의 pinHash 칸을 지우세요 → 1234 로 초기화.
 *
 * 게임(index.html)은 POST 로 JSON 을 보냅니다.
 *   { action: "login",     class, number, pin }
 *   { action: "changePin", class, number, pin, newPin }
 *   { action: "submit",    class, number, pin, nickname, job, score, recovery, ending,
 *                          ch1, ch2, ch3, ch4, route, playMinutes }
 *   { action: "top",       class, number? }      ← 반별 상위 10명 (+ 내 순위)
 * 브라우저 주소창 확인용: 웹 앱 주소?action=ping  /  ?action=top&class=4학년 1반
 */

// ===================== 설정 =====================
// 반 이름은 게임 링크에서 정한다. 서버는 형식(한글·영문·숫자·공백·-, 20자까지)만 검사한다.
const CLASS_PATTERN = /^[0-9A-Za-z가-힣 \-]{1,20}$/;
const MAX_NUMBER = 40;
const MAX_SCORE = 300;
const DEFAULT_PIN = "1234";
const ENDINGS = ["다시 푸르러진 마을", "회복 중인 마을", "아직 갈 길이 먼 마을"];
const JOBS = ["astro", "eco", "gas", "climate"];
const TOP_N = 10;
const MAX_TRIES = 5;        // 비밀번호를 이만큼 틀리면
const LOCK_SECONDS = 600;   // 이 시간(초) 동안 잠금

// 시트 주소. 시트의 [확장 프로그램 → Apps Script]로 만들었으면 비워 두세요.
// script.google.com 에서 따로 만든 스크립트라면 시트 주소(https://docs.google.com/spreadsheets/d/…)를 통째로 붙여 넣으세요.
const SHEET_URL = "";

const SHEET_SCORES = "기록";
const SHEET_PINS = "비밀번호";
const SCORE_HEADERS = ["timestamp", "class", "number", "nickname", "job", "score", "recovery",
  "ending", "ch1", "ch2", "ch3", "ch4", "route", "playMinutes"];
const PIN_HEADERS = ["class", "number", "pinHash", "changedAt"];

// ===================== 처음 한 번 실행: 시트 만들기 =====================
function setup() {
  const ss = book_();
  let sc = ss.getSheetByName(SHEET_SCORES);
  if (!sc) sc = ss.insertSheet(SHEET_SCORES);
  if (sc.getLastRow() === 0) sc.appendRow(SCORE_HEADERS);
  sc.setFrozenRows(1);

  // 비밀번호 줄은 학생이 처음 비밀번호를 바꿀 때 생긴다 (줄이 없으면 비밀번호는 1234)
  let pn = ss.getSheetByName(SHEET_PINS);
  if (!pn) pn = ss.insertSheet(SHEET_PINS);
  if (pn.getLastRow() === 0) pn.appendRow(PIN_HEADERS);
  pn.setFrozenRows(1);

  // 비밀번호를 섞을 때 쓰는 비밀 값 (처음 한 번만 만들고 바꾸지 않음)
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("SECRET")) props.setProperty("SECRET", Utilities.getUuid() + Utilities.getUuid());
  // 어느 시트에 만들었는지 실행 로그에 남김
  Logger.log("설정 완료: " + ss.getName() + " → " + ss.getUrl());
  return "설정 완료";
}

// ===================== 요청 받기 =====================
// 기록용 스프레드시트 열기 — 이름 끝의 _ 는 실행 목록에 안 보이게 하는 표시. (시트에 붙은 스크립트면 그 시트, 아니면 SHEET_URL)
function book_() {
  const ss = SHEET_URL ? SpreadsheetApp.openByUrl(SHEET_URL) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("시트를 찾을 수 없습니다. 시트의 [확장 프로그램 → Apps Script]에서 만들거나, Code.gs 위쪽 SHEET_URL 에 시트 주소를 넣으세요.");
  return ss;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === "top") return json(top(p));
  return json({ ok: true, app: "과학 모험 리더보드" });
}

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    switch (d.action) {
      case "login": return json(login(d));
      case "changePin": return json(changePin(d));
      case "submit": return json(submit(d));
      case "top": return json(top(d));
      default: return json({ ok: false, error: "action" });
    }
  } catch (err) {
    return json({ ok: false, error: "server", message: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ===================== 비밀번호 =====================
function validStudent(d) {
  const n = Number(d.number);
  return CLASS_PATTERN.test(String(d["class"] || "")) && Number.isInteger(n) && n >= 1 && n <= MAX_NUMBER;
}
function hashPin(cls, num, pin) {
  const secret = PropertiesService.getScriptProperties().getProperty("SECRET") || "";
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,
    secret + ":" + cls + ":" + num + ":" + pin, Utilities.Charset.UTF_8);
  return Utilities.base64Encode(bytes);
}
function pinRow(sheet, cls, num) {
  const vals = sheet.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) {
    if (String(vals[i][0]) === cls && Number(vals[i][1]) === num) return { row: i + 1, hash: String(vals[i][2] || "") };
  }
  return null;
}
// 비밀번호 확인. 여러 번 틀리면 잠시 잠근다.
function checkPin(d) {
  if (!validStudent(d)) return { ok: false, error: "student" };
  const cls = String(d["class"]), num = Number(d.number), pin = String(d.pin || "");
  const cache = CacheService.getScriptCache();
  const key = "try:" + cls + ":" + num;
  const tries = Number(cache.get(key) || 0);
  if (tries >= MAX_TRIES) return { ok: false, error: "locked" };

  const sheet = book_().getSheetByName(SHEET_PINS);
  const r = pinRow(sheet, cls, num);
  const stored = r ? r.hash : "";
  const good = /^\d{4}$/.test(pin) && (stored ? stored === hashPin(cls, num, pin) : pin === DEFAULT_PIN);
  if (!good) {
    cache.put(key, String(tries + 1), LOCK_SECONDS);
    return { ok: false, error: tries + 1 >= MAX_TRIES ? "locked" : "pin" };
  }
  cache.remove(key);
  return { ok: true, isDefault: !stored, sheet: sheet, row: r ? r.row : 0, cls: cls, num: num };
}

function login(d) {
  const c = checkPin(d);
  return c.ok ? { ok: true, isDefault: c.isDefault } : c;
}

function changePin(d) {
  const newPin = String(d.newPin || "");
  if (!/^\d{4}$/.test(newPin) || newPin === DEFAULT_PIN) return { ok: false, error: "newPin" };
  const c = checkPin(d);
  if (!c.ok) return c;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (c.row) {
      c.sheet.getRange(c.row, 3, 1, 2).setValues([[hashPin(c.cls, c.num, newPin), new Date()]]);
    } else {
      c.sheet.appendRow([c.cls, c.num, hashPin(c.cls, c.num, newPin), new Date()]);
    }
  } finally { lock.releaseLock(); }
  return { ok: true };
}

// ===================== 기록 등록 (최고 점수만) =====================
function submit(d) {
  const c = checkPin(d);
  if (!c.ok) return c;

  // 값 검사 (이상한 값은 받지 않음)
  const score = Number(d.score);
  if (!Number.isInteger(score) || score < 0 || score > MAX_SCORE) return { ok: false, error: "score" };
  const chs = [d.ch1, d.ch2, d.ch3, d.ch4].map(Number);
  if (chs.some(v => !Number.isInteger(v) || v < 0 || v > 20)) return { ok: false, error: "ch" };
  const ending = String(d.ending || "");
  if (ENDINGS.indexOf(ending) < 0) return { ok: false, error: "ending" };
  const job = String(d.job || "");
  if (JOBS.indexOf(job) < 0) return { ok: false, error: "job" };
  const nickname = String(d.nickname || "").replace(/[<>"'=]/g, "").slice(0, 20);
  const route = String(d.route || "").replace(/[^AB]/g, "").slice(0, 4);
  const playMinutes = Math.max(0, Math.min(600, Math.round(Number(d.playMinutes) || 0)));
  const recovery = Math.round(score / MAX_SCORE * 100);   // 서버에서 다시 계산

  const row = [new Date(), c.cls, c.num, nickname, job, score, recovery, ending,
    chs[0], chs[1], chs[2], chs[3], route, playMinutes];

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let best = false;
  try {
    const sheet = book_().getSheetByName(SHEET_SCORES);
    const vals = sheet.getDataRange().getValues();
    let at = 0;
    for (let i = 1; i < vals.length; i++) {
      if (String(vals[i][1]) === c.cls && Number(vals[i][2]) === c.num) { at = i + 1; break; }
    }
    if (!at) { sheet.appendRow(row); best = true; }
    else if (score > Number(vals[at - 1][5]) ||
             (score === Number(vals[at - 1][5]) && nickname.indexOf("⭐") === 0 && String(vals[at - 1][3]).indexOf("⭐") !== 0)) {
      // 더 높을 때만 바꿈. 같은 점수면 먼저 세운 기록 유지, 단 도전 모드(⭐)로 같은 점수를 내면 ⭐ 기록으로
      sheet.getRange(at, 1, 1, row.length).setValues([row]); best = true;
    }
  } finally { lock.releaseLock(); }

  const t = top({ "class": c.cls, number: c.num });
  return { ok: true, best: best, me: t.me };
}

// ===================== 반별 순위 =====================
// 점수 내림차순, 같으면 먼저 등록한 학생이 위
function top(d) {
  const cls = String(d["class"] || "");
  if (!CLASS_PATTERN.test(cls)) return { ok: false, error: "class" };
  const num = Number(d.number) || 0;
  const sheet = book_().getSheetByName(SHEET_SCORES);
  const vals = sheet.getDataRange().getValues().slice(1)
    .filter(r => String(r[1]) === cls && r[5] !== "")
    .sort((a, b) => (Number(b[5]) - Number(a[5])) || (new Date(a[0]) - new Date(b[0])));
  const rows = vals.slice(0, TOP_N).map((r, i) => ({
    rank: i + 1, nickname: String(r[3]), score: Number(r[5]), recovery: Number(r[6]), ending: String(r[7])
  }));
  let me = null;
  if (num) {
    const i = vals.findIndex(r => Number(r[2]) === num);
    if (i >= 0) me = { rank: i + 1, nickname: String(vals[i][3]), score: Number(vals[i][5]) };
  }
  return { ok: true, "class": cls, total: vals.length, rows: rows, me: me };
}
