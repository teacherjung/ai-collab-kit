// 套件倉庫自己的 settings.json 釘值題（BACKLOG 2026-09-26 那一條，擁有者 2026-10-08 裁另開一支一起做）。
//
// 為什麼住 kit-only/ 而不是 tests/：tests/ 整批搬進使用專案（README「搬進一個新專案」第 1 步的清單），
// 釘的是套件倉庫自己的值（參與者、主幹、平台、複審者、閘的順序、驗收分級），搬進別的專案就釘到錯的值；
// kit-only/ 不在那張清單上、不搬。node --test 不帶參數會把這裡的 *.test.js 一起撿起來（package.json 的 test 就是這樣跑）。
//
// 守得到的：下面釘住的值一改就紅（改值要連這一支一起改，那是看得見的改動）。
// ⚠️ 守不到的：沒釘的欄位（位置表的字、未列入斷言的指令樣板、忽略清單）；settings.json 整份被換掉但釘的值剛好一樣；
//   使用專案的設定（它們各有自己的釘值題）。
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'settings.json'), 'utf8'));
const IN_KIT = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).name === 'ai-collab-kit';

test('套件倉庫 settings.json 釘住的值', { skip: IN_KIT ? false : '不是套件倉庫：這一支只釘套件自己的值' }, () => {
  const s = read();
  assert.equal(s.owner, 'William');
  assert.equal(s.mainBranch, 'main');
  assert.deepEqual(s.participants.map((p) => [p.role, p.id, p.account]), [
    ['裁示者（人）', 'William', 'teacherjung'],
    ['AI 甲', 'Claude', 'teacherjung'],
    ['AI 乙', 'Codex', 'teacherjung'],
    ['AI 丙（2026-12-16 起不再派工、2026-12-17 拆掉它的執行器與 reviewers 那一列；這一列留著只為認歷史留言的 Grok 身分）', 'Grok', 'teacherjung'],
    ['AI 丁（2026-12-18 起不再派工、拿掉 reviewers 那一列；這一列留著只為認歷史留言的 Gemini 身分）', 'Gemini', 'teacherjung'],
    ['AI 戊', 'Antigravity', 'teacherjung'],
    ['前任裁示代理（Fable 5.2 最高推理；2026-12-16 起管一般題、2026-12-24 改由 Astra 接，另管的三類同日也停；這一列留著只為認歷史留言的 Fable 身分）', 'Fable', 'teacherjung'],
    ['一般裁示代理（GPT‑6.3 Astra 最高推理 gpt-6.3-astra／max；擁有者 2026-12-24 裁示跟理財一樣；走 owner 的題除外）', 'Astra', 'teacherjung'],
  ]);
  // 2026-12-16 #155：擁有者裁示套件照理財 11/30、12/08 辦理，登記 Fable 與指派表；2026-12-24 #188 裁一般題改問 Astra，切點＝那則 ⚖️ 的建立時間；同日 #189 裁只有擁有者、裁示者兩個角色，owner-only 與 owner-delegated 都停用，範圍變了所以另立 owner（templates/ruling-record.md「同一路由的範圍若實質改變，另立 id」）
  assert.deepEqual(s.rulingAssignments.map((a) => [a.id, a.decider, a.from, a.until, a.source]), [
    ['default', 'William', null, '2026-12-16T09:38:22Z', 'https://github.com/teacherjung/ai-collab-kit/pull/155#issuecomment-7766033059'],
    ['default', 'Fable', '2026-12-16T09:38:22Z', '2026-12-24T05:55:16Z', 'https://github.com/teacherjung/ai-collab-kit/pull/155#issuecomment-7766033059'],
    ['default', 'Astra', '2026-12-24T05:55:16Z', '2026-12-24T06:39:57Z', 'https://github.com/teacherjung/ai-collab-kit/pull/188#issuecomment-8022685445'],
    ['default', 'Astra', '2026-12-24T06:39:57Z', null, 'https://github.com/teacherjung/ai-collab-kit/pull/189#issuecomment-8023787893'],
    ['owner-only', 'William', '2026-12-16T09:38:22Z', '2026-12-24T06:39:57Z', 'https://github.com/teacherjung/ai-collab-kit/pull/155#issuecomment-7766033059'],
    ['owner', 'William', '2026-12-24T06:39:57Z', null, 'https://github.com/teacherjung/ai-collab-kit/pull/189#issuecomment-8023787893'],
    ['owner-delegated', 'Fable', '2026-12-16T09:38:22Z', '2026-12-24T06:39:57Z', 'https://github.com/teacherjung/ai-collab-kit/pull/155#issuecomment-7766033059'],
  ]);
  // 擁有者 2026-12-18：新任務 Claude 實作、Antigravity 複審、Codex 掃描
  assert.deepEqual(s.defaultDivision, { implementer: 'Claude', reviewer: 'Antigravity' });
  assert.equal(s.platform.name, 'GitHub');
  assert.equal(s.platform.project, 'teacherjung/ai-collab-kit');
  assert.deepEqual(s.platform.clearEnv, ['GH_REPO', 'GH_HOST']);
  assert.deepEqual(s.reviewers.map((r) => [r.participant, r.strongest, r.second, r.maxEffort, r.autoMode, r.source]), [
    // 2026-12-18 擁有者「a（只開 Claude 和 Codex 對調）」：Claude 這一席改官方 claude -p、最高推理；Gemini 那一列拿掉
    ['Claude', 'claude-opus-5-6', 'claude-sonnet-5-6', 'max', 'Ultracode（這一檔會自動派助手；指令不放行）', 'Claude CLI'],
    ['Codex', 'gpt-6.3-astra', 'gpt-6.2-sol', 'max', 'ultra（這一檔會自動派助手）', 'codex CLI'],
    ['Antigravity', 'gemini-4-neon-xhigh', 'gemini-4-neon-high', 'xhigh', '不啟用（agentMode 留空；預設的自動模式會自己放行跳出沙箱的指令）', 'Antigravity CLI'],
  ]);
  assert.deepEqual(s.gates.map((g) => g.name), [
    '待裁（本支貼的 ❓ 都配到 ⚖️ 或 🚫）',
    '複審結論聯集（有沒有未撤銷的阻擋、有沒有對目前版本的通過）',
    '協作欄位（四欄齊全、實作者不等於複審者）',
    '堆疊（底是主幹、上面沒有疊別支）',
    '真考卷（必要檢查最新場次真的跑過且成功）',
    '跨PR試合併（主幹又前進時，與最新主幹真合起來跑三關）',
  ], '六道閘的名字與順序（合併指令照這個順序跑）');
  assert.deepEqual(s.checks.commands, [['node', '--test']]);
  assert.deepEqual(s.acceptance.tiers.map((t) => t.id), ['免驗收']);
  assert.equal(s.acceptance.unknownTier, '免驗收');
  assert.deepEqual(s.acceptance.families, [{ pattern: '^', tier: '免驗收' }]);
  // 掃描：統一由 tools/review-launch.js --scan / --scan-post / --scan-close 管生命週期
  // 擁有者 2026-12-18 指示 Codex 掃描、12-19 定為續用（AGENTS.md「新分工續用」）；Antigravity 的隔離箱保留、用 --scanner 指名，細項由 kit-only/antigravity-scan-settings.test.js 釘
  // 換預設掃描者：settings.json 的 scanner.participant 與這裡的名字一起改；模型與指令住 reviewers 那一列（擁有者 2026-12-24）
  assert.equal(s.scanner.participant, 'Codex');
  const codex = s.reviewers.find((r) => r.participant === 'Codex');
  assert.deepEqual([codex.strongest, codex.maxEffort, codex.source], ['gpt-6.3-astra', 'max', 'codex CLI']);
  assert.equal(s.scanner.isolation, undefined, '不再設定 scanner.isolation');
  assert.ok(s.scanner.tool.includes('node tools/review-launch.js --scan <編號>'), '掃描入口統一為 review-launch.js --scan');
  const codexScan = `codex exec -m {model} -c model_reasoning_effort='"{effort}"' -c approval_policy='"never"' -s read-only -C {scanTree} -o {outFile} - < {promptFile}`;
  assert.equal(codex.scanCommand, codexScan, 'Codex 的掃描指令＝codex exec 的唯讀沙箱：換成 workspace-write 就寫得進掃描樹');
  // Grok 座位 2026-12-16 起退役（擁有者「不要Grok這個座位了」）、2026-12-17 拆掉 reviewers 那一列（停損線配套②）：
  // 指名它複審或掃描都要在動到平台之前就被拒——只拆掉指令不夠，要明確拒收（BACKLOG 那一條的要求）
  const rl = require('../tools/review-launch.js');
  const noPlatform = { ask: () => { throw new Error('不該動到平台'); } };
  assert.throws(() => rl.launch('1', 'Grok', { settings: s, platform: noPlatform }), /--reviewer 給的「Grok」是已退役的 Grok 座位/u, '--reviewer Grok 要被拒');
  assert.throws(() => rl.resolveScannerSpec(s, 'Grok', s.participants.map((p) => p.id)), /--scanner 給的「Grok」是已退役的 Grok 座位/u, '--scanner Grok 要被拒');
  assert.ok(!JSON.stringify(s).includes('--grok-exec'), '設定裡不再有任何一條指令走已拆掉的 --grok-exec');
  // Claude 複審席：官方 claude -p。這裡只守樣板的字（兩份清單逐項釘死）；不驗 Claude 執行時真的怎麼判
  const claude = s.reviewers.find((r) => r.participant === 'Claude').command;
  assert.ok(claude.startsWith('cd {reviewTree} && claude -p '), 'Claude 複審啟動指令先切到審查樹、用官方 claude -p');
  for (const part of ['--permission-mode dontAsk', '--setting-sources user,project', '--add-dir {mutationCopy}', '--verbose', '--output-format json', '< /dev/null > {outFile}']) assert.ok(claude.includes(part), `Claude 複審啟動指令要帶 ${part}`);
  assert.ok(!claude.includes('--dangerously-skip-permissions'), 'Claude 複審啟動指令不得略過權限');
  const listOf = (flag) => (claude.match(new RegExp(`--${flag} '([^']*)'`, 'u')) || ['', ''])[1].split(',');
  assert.deepEqual(listOf('allowedTools'), ['Read', 'Grep', 'Glob', 'Bash(node --test *)', 'Bash(npm --prefix {mutationCopy} test *)', 'Bash(git diff *)', 'Bash(git log *)', 'Bash(git show *)',
    'Bash(git rev-parse HEAD)', 'Bash(git -C {mutationCopy} rev-parse HEAD)', 'Bash(git -C {mutationCopy} status --porcelain)', 'Bash(git -C {mutationCopy} diff *)', 'Bash(git -C {mutationCopy} checkout -- *)',
    'Bash(gh pr view *)', 'Bash(gh pr diff *)', 'Bash(gh pr checks *)', 'Bash(gh run view *)', 'Bash(gh run list *)', 'Edit(/{mutationCopy}/**)'], 'Claude 複審席的放行清單');
  assert.deepEqual(listOf('disallowedTools'), ['Write', 'NotebookEdit', 'WebFetch', 'WebSearch', 'Workflow', 'Edit(/{reviewTree}/**)',
    ...['gh pr comment', 'gh pr merge', 'gh pr edit', 'gh pr close', 'gh pr review', 'gh pr ready', 'git push', 'git commit', 'git checkout', 'git switch', 'git stash', 'git worktree', 'git fetch',
      'npm install', 'npm ci', 'npx', 'node -e'].map((c) => `Bash(${c} *)`)], 'Claude 複審席的拒絕清單');
  assert.throws(() => rl.launch('1', 'Gemini', { settings: s, platform: noPlatform }), /Gemini/u, 'Gemini 沒有複審者那一列，指名它要被拒');
  assert.throws(() => rl.resolveScannerSpec(s, 'Gemini', s.participants.map((p) => p.id)), /Gemini/u, '--scanner Gemini 也要被拒');
  // 機器表：哪些已啟用（名字 → 狀態）；新增或停用一台都要連這裡一起改
  const states = Object.fromEntries(s.machines.map((m) => [m.name.split('（')[0], m.state]));
  assert.deepEqual(states, {
    平台介面: '已啟用', 合併指令: '已啟用', 協作欄位閘: '已啟用', 結論聯集閘: '已啟用', 禁區攔截器: '已安裝未啟用',
    忽略清單一致考題: '已啟用', '推送前鉤子範本＋三關執行器': '已安裝未啟用', 雲端三關與協作欄位閘的範本: '已啟用',
    清版本控制環境變數的共用實作: '已啟用', 閘的退出路徑與進入點行為題: '已啟用', 檔名考題: '已啟用',
    合併閘登記對帳題: '已啟用', 堆疊閘: '已啟用', 真考卷閘: '已啟用', 跨PR試合併閘: '已啟用',
    驗收分級工具: '已啟用', 本文長度考題: '已啟用', '案例簿考題＋索引產生器': '已啟用', 共用檔清單: '未移植', 專案設定產生器: '已啟用',
    範本存在與固定小標考題: '已啟用', 路標考題: '已啟用', 待裁清單工具: '已啟用', 待裁閘: '已啟用', 風險分級工具: '已啟用',
    舊文字掃描: '已啟用', 開工印待辦: '已啟用', 進度摘要檢查: '已啟用', 本週成果產生器: '已啟用', 下游落後: '已啟用',
    整理清單: '已啟用',
  });
  for (const m of s.machines) {
    if (m.state === '已啟用') assert.match(m.verified, /^\d{4}-\d{2}-\d{2}$/u, `已啟用的機器要有驗證日期：${m.name}`);
  }
});

test('套件設定與說明不出現本機路徑', { skip: IN_KIT ? false : '不是套件倉庫' }, () => {
  const readText = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
  const texts = {
    'settings.json': readText('settings.json'),
    'README.md': readText('README.md'),
    'PROJECT-SETTINGS.md': readText('PROJECT-SETTINGS.md').replace(/\\(.)/gsu, '$1'),
  };
  const LOCAL = /\/Users\/(?!Shared(?:$|[",\s\\、]))|\/home\/|(?:~|\$\{?HOME\}?)\/(?:Desktop|Documents|Downloads)\b|\/var\/folders\/|\/tmp\/claude-\d+\/|\/Volumes\/|[A-Za-z]:(?:\\{1,2}|\/)Users|%USERPROFILE%|\$env:USERPROFILE|（投資理財）/u;
  assert.ok(LOCAL.test('/Users/teacherjung/x') && LOCAL.test('/Users/Shared/x') && !LOCAL.test('"/Users/Shared"'), '對照組：LOCAL 放行 macOS 系統固定目錄 /Users/Shared、仍攔使用者路徑與子路徑');
  for (const [name, text] of Object.entries(texts)) {
    assert.doesNotMatch(text, LOCAL, `${name} 出現了本機路徑（只寫關係、不寫路徑）`);
  }
});

test('快速通道（AI）一律不收的清單，蓋住機器表 B1 那一列點名的每一支 .js（F12：禁區清單、判斷與攔截器的檔不收）', { skip: IN_KIT ? false : '不是套件倉庫：這一支只釘套件自己的值' }, () => {
  // 為什麼：清單是手寫的正規式，B1 那一列加了一支攔截器的考題、清單沒跟上，那一支只改註解就會走輕審（#96 掃描 1-2 抓到 placement 漏了）
  const never = read().fastLane.ai.never.map((p) => new RegExp(p, 'u'));
  const row = fs.readFileSync(path.join(ROOT, 'MACHINES.md'), 'utf8').split('\n').filter((l) => l.startsWith('| B1 |'));
  assert.equal(row.length, 1, '機器表要剛好一列 B1：這一題自己的前提變了');
  const files = [...new Set([...row[0].matchAll(/`((?:tools|tests)\/[^`]+\.js)`/gu)].map((m) => m[1]))];
  assert.ok(files.length >= 5, `B1 那一列只抽到 ${files.length} 支 .js：列的形狀變了`);
  const missed = files.filter((f) => !never.some((re) => re.test(f)));
  assert.deepEqual(missed, [], `這幾支在機器表 B1 那一列、卻沒被 fastLane.ai.never 擋：${missed.join('、')}——改 settings.json 的清單`);
  // 案例簿只收案例檔與它產生的兩份 .md；cases/index.json 是產生器讀的設定（摘要挑哪一則），不是「不是規定的字」（#96 掃描 1-4）
  const files2 = read().fastLane.ai.files.map((p) => new RegExp(p, 'u'));
  // 2026-12-17 起加收說明文字：README、機器表、用語表、說明書網頁的兩份文字（擁有者裁流程簡化②「選 a」）；規矩本文與指示檔照一般流程、說明書的產生器是程式
  for (const f of ['BACKLOG.md', 'cases/README.md', 'cases/DIGEST.md', 'cases/fast-lane-two-lanes.md', 'README.md', 'MACHINES.md', 'GLOSSARY.md', 'manual/handbook.md', 'manual/plain.md']) assert.ok(files2.some((re) => re.test(f)), `${f} 應該收`);
  for (const f of ['cases/index.json', 'cases/x.js', 'rules.json', 'RULES.md', 'AGENTS.md', 'manual/build.js', 'manual/build.verify.js', 'docs/README.md', 'templates/pr-body.md']) assert.ok(!files2.some((re) => re.test(f)), `${f} 不該整檔收`);
});

test('套件自己的掃描表照擁有者裁的類別判（G1；2026-12-17「用 Codex 寬版」：相依、CI、權限、隔離箱、閘、規矩與指示檔要掃；說明文字與只列不擋的工具不掃；沒列到的掃）', { skip: IN_KIT ? false : '不是套件倉庫：這一支只釘套件自己的值' }, () => {
  const { scanTableOf, classifyScan } = require('../tools/risk-tier.js');
  const table = scanTableOf(read());
  assert.ok(table && !table.broken, '套件的掃描表要登記好、讀得出來');
  const scans = (p) => classifyScan([p], table).scan;
  // 要掃的這幾類要「明確對上要掃那一列」，不能只靠沒列到才算掃：那樣把某一類從表上拿掉，這一題也看不出來
  const listedScan = (p) => { const h = classifyScan([p], table).hits[0]; return h.known && h.scan; };
  for (const p of ['package.json', '.github/workflows/ci.yml', 'tools/forbidden-tools.js', 'tools/review-launch.js', 'tools/gates/check-stacked.js',
    'tools/merge.js', 'tools/risk-tier.js', 'tools/platform.js', 'rules.json', 'RULES.md', 'AGENTS.md', 'settings.json', 'templates/review-request.md', 'templates/scan-record.md',
    'templates/hook-claude.json', 'templates/ci-github.yml', 'tests/helpers/unfilled-settings.json', 'kit-only/settings-pin.test.js',
    // #167 掃描第 2 條：對外連線（gh）的工具、規矩產生器與守門考題、說明書產生器都要掃
    'tools/week-digest.js', 'tools/check-progress-summary.js', 'tests/check-progress-summary.test.js', 'tools/downstream-lag.js', 'tools/build-rules.js',
    'tests/rules-length.test.js', 'tests/file-names.test.js', 'tests/ignore-lists.test.js', 'manual/build.js', 'manual/build.verify.js']) assert.equal(listedScan(p), true, `${p} 要明確列在要掃的那幾列`);
  assert.equal(scans('tools/brand-new.js'), true, '沒列到的新程式檔算要掃');
  // 說明資料夾只免掃文字檔：在那裡新增的程式檔、說明書的產生器照「沒列到的算要掃」（#167 r1 R1：原本整個資料夾不掃，連新程式也不掃）
  for (const p of ['docs/new-check.js', 'manual/new-check.js', 'cases/x.js', 'manual/build.js', 'manual/build.verify.js', 'docs/sub/x.json']) {
    assert.equal(scans(p), true, `${p} 是說明資料夾裡的非文字檔，要掃`);
  }
  assert.deepEqual(classifyScan(['tools/brand-new.js'], table).unknown, ['tools/brand-new.js']);
  for (const p of ['README.md', 'BACKLOG.md', 'GLOSSARY.md', 'MACHINES.md', 'cases/x.md', 'docs/x.md', 'manual/plain.md', 'tools/tidy-list.js', 'tests/tidy-list.test.js', 'tools/stale-text.js', 'templates/progress-report.md']) {
    assert.equal(scans(p), false, `${p} 不掃`);
  }
});

// 擁有者 2026-12-24 裁：一般題改問 Astra（#188 的 ⚖️）；同日再裁只有擁有者、裁示者兩個角色（#189 的 ⚖️），原本交 Fable 的三類停用：刪除、個人資料要不要公開回到只問本人，讓檢查變鬆跟著一般題。
// 上面釘的是值；這一題釘待裁清單讀了這張表之後，誰的答覆收得掉哪一種題。
test('一般題從切點那一秒起由 Astra 收；現在有效的只剩一般題與只問本人的題兩條，停用的兩條誰都不能再代裁', { skip: IN_KIT ? false : '不是套件倉庫：這一支只釘套件自己的值' }, () => {
  const settings = read();
  const { evaluate, deciderOf } = require('../tools/pending-rulings.js');
  const CUT = '2026-12-24T05:55:16Z';
  const BEFORE = '2026-12-24T05:55:15Z';
  const TWO = '2026-12-24T06:39:57Z';
  const BEFORE_TWO = '2026-12-24T06:39:56Z';
  const FIX = '查 settings.json 的 rulingAssignments，重跑 node --test kit-only/settings-pin.test.js';
  const url = 'https://github.com/teacherjung/ai-collab-kit/pull/999#issuecomment-1001';
  /** 一題一答，回還沒收掉的題數；route＝題目標的路由，answerRoute＝答覆標的路由（null＝不寫指派行）。 */
  const left = (who, at, route, answerRoute = route) => {
    const line = (id) => (id ? `裁示指派：${id}\n` : '');
    return evaluate([
      { id: '1001', change: '999', author: 'teacherjung', createdAt: '2026-12-20T00:00:00Z', body: `## ❓ 待裁（2026-12-20）：合成問題\n${line(route)}\n- a（建議）\n` },
      { id: '1002', change: '999', author: 'teacherjung', createdAt: at, body: `## ⚖️ ${who} 裁示（2026-12-24）：合成答覆\n${line(answerRoute)}\n原話（對話中，Claude 轉述）：**「a」**\n\n原待裁：${url}\n` },
    ], deciderOf(settings), settings).open.length;
  };
  for (const route of [null, 'default']) {
    assert.equal(left('Astra', CUT, route), 0, `一般題從切點起由 Astra 收（指派行：${route}）；${FIX}`);
    assert.equal(left('Fable', BEFORE, route), 0, `切點前 Fable 裁過的照舊有效（指派行：${route}）；${FIX}`);
    assert.equal(left('Astra', BEFORE, route), 1, `切點前 Astra 還不能收（指派行：${route}）；${FIX}`);
    assert.equal(left('Fable', CUT, route), 1, `切點起 Fable 不再收一般題（指派行：${route}）；${FIX}`);
    assert.equal(left('William', CUT, route, null), 0, `本人直接裁示照樣收得掉（指派行：${route}）；${FIX}`);
  }
  for (const route of ['owner-only', 'owner-delegated']) {
    assert.equal(left('Astra', CUT, route), 1, `${route} 的題 Astra 不能收；${FIX}`);
    assert.equal(left('Astra', CUT, route, null), 1, `${route} 的題，沒寫指派行的 Astra 答覆也不能收；${FIX}`);
  }
  // 兩個角色：擁有者、裁示者
  assert.deepEqual(settings.rulingAssignments.filter((r) => r.until === null).map((r) => [r.id, r.decider]), [['default', 'Astra'], ['owner', 'William']], `現在有效的只能有一般題與只問本人的題兩條；${FIX}`);
  assert.equal(left('Fable', BEFORE_TWO, 'owner-delegated'), 0, `停用前 Fable 裁過的三類照舊有效；${FIX}`);
  for (const who of ['Fable', 'Astra']) {
    for (const route of ['owner', 'owner-only', 'owner-delegated']) {
      assert.equal(left(who, TWO, route), 1, `${route} 的題 ${who} 不能收；${FIX}`);
      assert.equal(left(who, TWO, route, null), 1, `${route} 的題，沒寫指派行的 ${who} 答覆也不能收；${FIX}`);
    }
  }
  assert.equal(left('Astra', TWO, 'default'), 0, `停用那兩條之後，一般題照樣由 Astra 收；${FIX}`);
  for (const route of ['owner', 'owner-only', 'owner-delegated']) assert.equal(left('William', TWO, route, null), 0, `本人收得掉 ${route} 的題；${FIX}`);
  // 讓檢查變鬆併進一般題是 #189 那則說的，#188 那則說的是照舊問 Fable：切點前後的來源要各指各的，人點過去才對得上。
  const sourceAt = (at) => settings.rulingAssignments.filter((r) => r.id === 'default' && r.from !== null && r.from <= at && (r.until === null || at < r.until)).map((r) => [r.source, r.scope.includes('讓檢查變鬆')]);
  assert.deepEqual(sourceAt(BEFORE_TWO), [['https://github.com/teacherjung/ai-collab-kit/pull/188#issuecomment-8022685445', false]], `切點前的一般題來源是 #188、不含讓檢查變鬆；${FIX}`);
  assert.deepEqual(sourceAt(TWO), [['https://github.com/teacherjung/ai-collab-kit/pull/189#issuecomment-8023787893', true]], `切點起的一般題來源是 #189、含讓檢查變鬆；${FIX}`);
  const now = settings.rulingAssignments.find((r) => r.id === 'owner' && r.until === null);
  for (const word of ['錢與禁區', '個人資料要不要公開', '刪除', 'A5 本人點頭', '親眼看的驗收', 'G2 疑似破口']) assert.ok(now.scope.includes(word), `只問本人的範圍少了「${word}」；${FIX}`);
});
