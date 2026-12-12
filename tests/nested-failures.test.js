'use strict';
// tests/helpers/nested-failures.js 的考題：拿這一版 node 真的印出來的 spec 與 TAP 報告餵它。
// 為什麼用真的報告：兩種格式都跟著 node 版本走，手寫的樣本會跟真的漂開。

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { gitEnv } = require('../tools/git-env.js');
const { nestedFailureDetails, nestedFailureNote, LIMITS } = require('./helpers/nested-failures.js');

// 紅題比上限多；「很長的訊息」那題的行數與第一行長度都超過上限。
const FAILING = [
  "const test = require('node:test');",
  "const assert = require('node:assert/strict');",
  "test('外層', async (t) => {",
  "  await t.test('子題會紅', () => { assert.equal('unknown', 'empty', '合成訊息：群組狀態'); });",
  "  await t.test('子題會過', () => {});",
  '});',
  "test('會過的那題', () => {});",
  "test('拋錯的那題', () => { throw new Error('合成的錯'); });",
  "test('很長的訊息', () => { assert.fail(['長'.repeat(1000), ...Array.from({ length: 11 }, (_, i) => `第 ${i + 2} 行`)].join('\\n')); });",
  "for (let i = 1; i <= 6; i += 1) test(`多出來的第 ${i} 題`, () => { assert.fail(`第 ${i} 題的訊息`); });",
].join('\n');
const PASSING = "require('node:test')('都過', () => {});";

function report(reporter, source) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nested-failures-'));
  try {
    fs.writeFileSync(path.join(dir, 'sample.test.js'), source);
    const env = gitEnv();
    delete env.NODE_TEST_CONTEXT;   // 不拿掉的話子行程的 node --test 不管紅不紅都退 0
    return spawnSync(process.execPath, ['--test', `--test-reporter=${reporter}`, 'sample.test.js'], { cwd: dir, env, encoding: 'utf8' });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// 每題的第一行頂格（題名行），其餘行都有縮排：照這個切回一題一塊。
function blocks(details) {
  const out = [];
  for (const line of details.split('\n')) {
    if (/^\S/u.test(line)) out.push([line]);
    else out.at(-1).push(line);
  }
  return out;
}

for (const reporter of ['spec', 'tap']) {
  test(`巢狀失敗訊息（${reporter} 報告）：抓得到斷言訊息與實際值、不帶呼叫堆疊與位置，題數、行數、每行長度都有上限`, () => {
    const r = report(reporter, FAILING);
    assert.notEqual(r.status, 0, `前提：樣本考卷有紅題（${r.stderr}）`);
    const details = nestedFailureDetails(r.stdout);
    assert.match(details, /合成訊息：群組狀態/u);
    assert.match(details, /'unknown' !== 'empty'|actual: 'unknown'/u, '實際值要印出來');
    assert.match(details, /合成的錯/u);
    assert.doesNotMatch(details, /^\s*at /mu, '呼叫堆疊不印');
    assert.doesNotMatch(details, /sample\.test\.js/u, '位置不印');
    const got = blocks(details);
    assert.equal(got.length, LIMITS.tests, '紅題比上限多：只印上限那麼多題');
    for (const b of got) assert.ok(b.length <= LIMITS.lines, `每題最多 ${LIMITS.lines} 行：\n${b.join('\n')}`);
    const long = got.find((b) => /很長的訊息/u.test(b[0]));
    assert.ok(long, '前提：很長的訊息那題在印出的題裡');
    assert.equal(long.length, LIMITS.lines, '那題的行數超過上限：剛好印到上限');
    assert.ok(details.split('\n').every((l) => l.length <= LIMITS.chars), `每行最多 ${LIMITS.chars} 字`);
    assert.match(details, /長{100}/u, '太長的那一行截短後仍印出來');
    assert.equal(nestedFailureNote(r.stdout).endsWith(details), true);
    assert.match(nestedFailureNote(r.stdout), /^\n——巢狀那一輪失敗題的訊息/u);
  });

  test(`巢狀失敗訊息（${reporter} 報告）：全綠時是空字串，斷言訊息跟原本一樣只有題名行`, () => {
    const r = report(reporter, PASSING);
    assert.equal(r.status, 0, `前提：樣本考卷全綠（${r.stdout}${r.stderr}）`);
    assert.equal(nestedFailureDetails(r.stdout), '');
    assert.equal(nestedFailureNote(r.stdout), '');
  });
}
