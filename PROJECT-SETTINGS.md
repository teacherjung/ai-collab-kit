# 專案設定（每個使用這套架構的專案填一份；規矩本文與機器都從這裡取值）

這是產物：值住在 settings.json，改完跑 node tools/build-settings.js。搬進專案後把每個「未設定」填掉；沒填的欄位＝那條規矩的機器退化成靠自覺。「填了設定」和「機器已啟用」是兩件事，最後一節逐支登記。

本檔裡的指令是**展示**：一格一格用空白隔開，含空白、引號、反斜線或換行的那一格用 JSON 字串寫（例如換行寫成 \n）。不要把展示文字直接貼進終端機跑——那樣 \n 會變成字面的反斜線加 n；執行一律用 settings.json 裡的陣列、經工具入口。

## 一、參與者識別值

PR說明的「實作者」「複審者」兩欄、結論標頭與自評的角色格，填的是這裡的識別值，不是職稱。參與者可以登記三個以上：多一位就在下表多加一列（例如第三個 AI）。

值域：現階段只准純拉丁字母：結論標頭的正則只收 A 到 Z 的字母，協作欄位閘收得寬，兩道機器值域不同——要放寬就得標頭與欄位閘整族一起改。

| 參與者 | 識別值 | 貼文帳號 |
|---|---|---|
| 裁示者（人） | William | teacherjung |
| AI 甲 | Claude | teacherjung |
| AI 乙 | Codex | teacherjung |
| AI 丙 | Grok | teacherjung |
| AI 丁 | Gemini | teacherjung |
| AI 戊 | Antigravity | teacherjung |

貼文帳號資格：只採計登記在參與者表裡的貼文帳號貼的 ❓／⚖️／🚫；沒登記的帳號貼的不採計為有效留痕——它貼的 ❓ 不入待裁，它貼的 ⚖️／🚫 不能替已採計的問題收口（原題繼續待裁），形狀合規的會另列成疑似。⚖️ 另外要由裁示者那一位的帳號貼。結論閘只認識別值、不認帳號。多方共用同一個帳號時，機器分不出是誰親自貼的——那是這套機制的邊界，不是保證。

分工設定（規矩 A1；裁示者沒有逐支指定時，PR說明的「實作者」「複審者」兩欄照這個填）：實作者＝Gemini；複審者＝Codex

擁有者（規矩 A1；快速通道（擁有者）由他當複審者，F12，結論閘認他的「通過」不要求固定小標）：William

## 二、來源字串標準表（結論標頭的來源欄；寫作義務：跨輪次一字不改、不含會變的東西）

| 審查工具或工作階段 | 逐字來源字串 |
|---|---|
| 本機 codex CLI 起的審查 session | codex CLI |
| Claude Code CLI 或 Antigravity CLI（agy）起的 Claude 審查 session | Claude CLI |
| Codex 桌面 session | Codex 桌面 |
| Claude 桌面 session | Claude 桌面 |
| William 本人（產品裁決） | William 本人 |
| 本機 Grok CLI 起的複審或掃描 session | Grok CLI |
| 本機 Gemini CLI 或 Antigravity CLI（agy）起的 Gemini 複審 session | Gemini CLI |
| Antigravity CLI 起的唯讀掃描 | Antigravity CLI |

## 三、清單與正本的位置

| 項目 | 規矩 | 位置 |
|---|---|---|
| 禁區工具與能力清單（含攔截器安裝在哪一方） | B1 | 無：套件倉庫沒有接任何攔截器（倉庫裡沒有 \.claude\/、\.codex\/），根目錄 settings\.json 的 forbidden 維持未設定；攔截器的判斷程式與接線範本是給使用專案的（tools\/forbidden\-tools\.js、templates\/hook\-\*\.json） |
| 真實資料檔清單 | B4 | 無：套件倉庫沒有真實資料（考題一律用自己造的假資料） |
| 忽略清單、檢查豁免允許清單 | E7 | 忽略＝\.gitignore（由 settings\.json 的 ignoreLists 登記、tests\/ignore\-lists\.test\.js 逐字比對）；檢查豁免：無 |
| 路標考題掃描的目錄範圍 | K3 | tests\/signposts\.test\.js：掃 tests\/ 第一層的 \*\.test\.js 與 tests\/helpers\/ 第一層的 \.js（目錄寫死、不讀這一格） |
| 三關的實際命令、執行環境版本、稽核等級（或唯一設定檔位置） | E2、E3 | settings\.json 的 checks：只有 node \-\-test 一關（套件零相依，沒有型別與風格兩關）；雲端＝\.github\/workflows\/ci\.yml 的「三關」job 呼叫 tools\/run\-checks\.js；執行環境版本＝\.node\-version；本機推送前鉤子：套件倉庫沒裝（core\.hooksPath 沒設），E2 在本倉庫靠自覺 |
| 必要檢查名單與分支保護設定（指向平台上的設定正本與驗證入口，不另抄一份會漂的名單） | E3、H3 | 正本在 GitHub：main 分支保護的 required\_status\_checks（唯讀重讀：gh api repos\/teacherjung\/ai\-collab\-kit\/branches\/main\/protection\/required\_status\_checks）；檢查名逐字對應 \.github\/workflows\/ci\.yml 與 \.github\/workflows\/collab\-fields\.yml 的 job 名；怎麼設（傳統分支保護規則、勾哪幾格）見 README「本倉庫自己怎麼合併」的雲端那一項 |
| 合併步驟登記正本（閘登記對帳題讀它） | H1 | settings\.json 的 gates（登記；每筆＝name／rules／command／args／state）；各閘腳本＝tools\/gates\/\*\.js；對帳考題＝tests\/settings\.test\.js（磁碟上的閘 vs 登記的閘）；合併指令 tools\/merge\.js 只跑登記為已啟用的閘、任一非零就停 |
| 「按合併鍵」前要查的三種例外（裁示者叫停、本支還沒回的待裁、改到禁區清單的PR要擁有者點頭） | A5 | 本支還沒回的待裁＝合併指令裡的待裁閘（tools\/gates\/check\-pending\-rulings\.js）；開工時看全部還沒回的＝node tools\/pending\-rulings\.js。另外兩種靠自覺：叫停＝看對話與本支PR的留言；改到禁區清單的PR＝先等擁有者點頭——空白範本 tests\/helpers\/unfilled\-settings\.json 的 forbidden 那一塊與禁區攔截器 tools\/forbidden\-tools\.js 就是每個專案拿到的禁區清單與判斷，改到它們的PR一樣先等 |
| 合併後驗收分級與動作的正本（路徑家族表＋各級動作） | H6 | 已啟用（2026\-10\-08）：套件倉庫沒有畫面、部署或要重啟的程式，acceptance 只填一級「免驗收」、所有路徑都歸它（合併後 node tools\/acceptance\-tier\.js \<編號\> 印得出來，照它印的做＝不需擁有者驗收）；改動在同步進使用專案那一支照該專案的分級驗收 |
| 「指示檔」與「常設指示」寫在哪（各方開工時會自動讀進去的那一份；每一家讀多少照它的限制，見位置欄） | K6 | 根目錄 AGENTS\.md 的「擁有者的常設指示」那一節。不建 CLAUDE\.md（也不建 CLAUDE\.local\.md、\.claude\/CLAUDE\.md；工作目錄的上層任何一層也算）：只要有它，Claude 就只讀它、不讀 AGENTS\.md（Claude Code 2\.1\.277 起才讀 AGENTS\.md、2\.1\.281 起各種工作階段都讀）；Codex 只自動讀 AGENTS\.md 前約 32 KB，所以那份要保持短 |
| 「進度摘要」放在哪、已結束的留幾天（各方共用一份） | J5 | 主目錄的上一層、檔名 progress\-summary\.md，跟使用專案 personal\-finance\-webapp 共用同一份（兩個主目錄在同一層；以主目錄為準，放在別處的工作資料夾（樹）的上一層不是這裡）；附件（證據位置）從 2026\-10\-09 起另放同一層的 progress\-attachments\.md，本檔的附件那一節只留指標（檢查時帶 \-\-attachments）。已結束的留 30 天（擁有者 2026\-10\-07 裁，取代 2026\-09\-21 對 personal\-finance\-webapp 裁的七天；2026\-10\-05 裁示這套規定也放進套件）。歷史（J5「經過不寫，歷史留在版本控制」）：主目錄的上一層那個資料夾本身是一個只在本機、不推送的 git 小倉庫，只追蹤這份、附件檔與同一層幾份倉庫外文件（擁有者 2026\-10\-07 裁），每次更新由更新的那一方提交一次、只帶自己改的檔。這個小倉庫不是套件或使用專案的倉庫：考題、閘與PR的差異都看不到它；形狀、兩個時間、沒動的線、附件條號由進度摘要檢查列出（只列不擋），內容真不真、清理（結案縮一行、超過保留天數刪）靠更新的那一方（靠自覺） |

待辦清單（開工印待辦 tools/backlog-touch.js 讀它；規矩 F6）：BACKLOG\.md 的「\#\# 待辦」那一節

使用這個套件的專案（下游落後 tools/downstream-lag.js 讀它、開工時手動跑、只列不擋；只有套件倉庫要填，使用專案留空）：
- 理財：teacherjung\/personal\-finance\-webapp 的 main；還沒裝 kit-lock.json 時用的版本 0820c4d28839ff5c923c069462156f6005e61252（出處：理財 PROJECT\.md 記的套件版本（2026\-09\-28 那一版＝套件 \#19；2026\-09\-29 理財 \#645 同步）；理財裝了 kit\-lock\.json 之後改讀它，這兩格就不再用）

主幹分支名（原閘寫死 main，規矩 H2、H3、H4）：main

## 四、掃描發射者（規矩 A1、G1、G4）

- 掃描者識別值：Antigravity；怎麼起：Antigravity CLI（agy，Gemini 4 Neon XHigh），經 node tools\/review\-launch\.js \-\-scan \<編號\> 在暫存掃描樹啟動；權限由啟動指令帶的單次 \-\-settings 決定（讀檔只准掃描樹、終端指令逐條允許、連接器與寫檔一律拒；守不到的範圍見 reviewers 的 Antigravity 列），掃完由 \-\-scan\-post 核對樹乾淨、標頭合規且不含複審結論記號後代貼 🔍 掃描留言，再用 \-\-scan\-close 收樹；步驟見 README「本倉庫自己怎麼合併」的掃描那一項（沒有掃描者＝照風險級別要掃的那幾支，掃描紀錄寫「未執行：本專案無掃描者」，由下面指定的那一方記錄並轉正式；表定不掃的照規矩 G1）
- 誰指派、登記在哪：掃描發射者＝起得了掃描者的那一方（定義＝RULES A1、G4）；本倉庫現況＝實作者。擁有者 2026\-12\-09 指示掃描全部改用 Antigravity 的 Gemini Neon 最高推理（原話見 AGENTS\.md「擁有者的常設指示」）；之前登記的 Grok（擁有者 2026\-10\-18 指派、2026\-10\-19 拍板改走 review\-launch\.js 統一掃描生命週期）仍可帶 \-\-scanner Grok 起。要換現況＝想換的那一方自己實測、貼出可重跑的結果，再問裁示者
- 兩方都起得了時：由實作者發射（實作者自己起不了時改問裁示者或照下一格記錄未執行）
- 沒有合格者時，誰記錄未執行、誰轉正式：沒有任何一方起得了時（G4），由實作者在 PR說明的「\#\#\# 複審後掃」下逐字寫「未執行：\<原因\>」並轉正式；掃得起但掃不成時（例如 agy 碰到兩張清單都沒列的動作而整輪結束、回覆為空，\-\-scan\-post 找不到標頭拒收），由掃描發射者（現況實作者）寫「未執行：\<原因\>」、轉正式也由它做，不盲目重送（先看被拒的是哪個動作；要改清單＝改設定、走 PR）；表定不掃的照 G1；都不擋合併
- 掃描用的最強模型（規矩 G1；換新模型只改這裡）：gemini\-4\-neon\-xhigh；最高推理：xhigh
- 掃描留言標頭的來源字串：Antigravity CLI；啟動指令樣板（tools/review-launch.js --scan 替換記號後印出）：cd \{scanTree\} \&\& prompt\=\"\$\(cat \{promptFile\}\)\" \&\& \[ \-n \"\$prompt\" \] \&\& agy \-p \"\$prompt\$\(printf \'\\n\\n\%s\' \'（本座位的終端限制）終端只准用這些指令：cat、head、tail、wc、ls、grep、cut、tr、diff、stat、file、echo、pwd、cd，以及 git diff、git log、git show、git status、git ls\-files、git blame、git rev\-parse；可以用管線串接。清單外的指令（例如 od、python3、node、sed、awk）不要用：有的會被拒絕，有的會讓整輪掃描直接結束、回覆變成空的。把檔案內容交給指令一律寫成「cat 檔案 \| 指令」，不要寫「指令 \< 檔案」（相對路徑的 \< 在這個座位也會讓整輪結束）。讀檔工具只能讀掃描樹裡的檔案（含 node\_modules）：指令輸出太長被截斷時，改用 git diff \-\- 路徑、head、tail 分段看，不要去開截斷訊息指的檔案。git 子指令前面不要加任何選項（例如 \-\-no\-pager、\-c），直接寫成 git diff、git log 這樣。\'\)\" \-\-model \{model\} \-\-effort \{effort\} \-\-disable\-slash\-commands \-\-print\-timeout 3300s \-\-settings \'\{\"agentMode\"\:\"\"\,\"toolPermission\"\:\"request\-review\"\,\"allowNonWorkspaceAccess\"\:false\,\"enableTerminalSandbox\"\:false\,\"permissions\"\:\{\"allow\"\:\[\"read\_file\(\{scanTree\}\)\"\,\"read\_file\(\{scanTree\}\/\.\.\/deps\)\"\,\"command\(git diff\)\"\,\"command\(git log\)\"\,\"command\(git show\)\"\,\"command\(git status\)\"\,\"command\(git ls\-files\)\"\,\"command\(git blame\)\"\,\"command\(git rev\-parse\)\"\,\"command\(cat\)\"\,\"command\(head\)\"\,\"command\(tail\)\"\,\"command\(wc\)\"\,\"command\(ls\)\"\,\"command\(grep\)\"\,\"command\(cut\)\"\,\"command\(tr\)\"\,\"command\(diff\)\"\,\"command\(stat\)\"\,\"command\(file\)\"\,\"command\(echo\)\"\,\"command\(pwd\)\"\,\"command\(cd\)\"\]\,\"deny\"\:\[\"mcp\(\*\)\"\,\"write\_file\(\/\)\"\,\"command\(git worktree\)\"\,\"command\(git switch\)\"\,\"command\(\/usr\/bin\/git switch\)\"\,\"command\(git checkout\)\"\,\"command\(git restore\)\"\,\"command\(git commit\)\"\,\"command\(git push\)\"\,\"command\(git pull\)\"\,\"command\(git fetch\)\"\,\"command\(git merge\)\"\,\"command\(git rebase\)\"\,\"command\(git reset\)\"\,\"command\(git clean\)\"\,\"command\(git stash\)\"\,\"command\(git add\)\"\,\"command\(git rm\)\"\,\"command\(git mv\)\"\,\"command\(git apply\)\"\,\"command\(git am\)\"\,\"command\(git config\)\"\,\"command\(git init\)\"\,\"command\(git clone\)\"\,\"command\(git tag\)\"\,\"command\(git branch\)\"\,\"command\(git remote\)\"\,\"command\(git gc\)\"\,\"command\(git \-C\)\"\,\"command\(node\)\"\,\"command\(git grep\)\"\,\"command\(node \-e\)\"\,\"command\(node \-\-eval\)\"\,\"command\(node \-p\)\"\,\"command\(node \-\-print\)\"\,\"command\(node \-\-input\-type\)\"\,\"command\(npm\)\"\,\"command\(npx\)\"\,\"command\(yarn\)\"\,\"command\(pnpm\)\"\,\"command\(corepack\)\"\,\"command\(python\)\"\,\"command\(python3\)\"\,\"command\(perl\)\"\,\"command\(ruby\)\"\,\"command\(php\)\"\,\"command\(bash\)\"\,\"command\(sh\)\"\,\"command\(zsh\)\"\,\"command\(osascript\)\"\,\"command\(sed\)\"\,\"command\(awk\)\"\,\"command\(find\)\"\,\"command\(rg\)\"\,\"command\(sort\)\"\,\"command\(uniq\)\"\,\"command\(xargs\)\"\,\"command\(tee\)\"\,\"command\(cp\)\"\,\"command\(mv\)\"\,\"command\(rm\)\"\,\"command\(touch\)\"\,\"command\(mkdir\)\"\,\"command\(rmdir\)\"\,\"command\(chmod\)\"\,\"command\(chown\)\"\,\"command\(ln\)\"\,\"command\(dd\)\"\,\"command\(truncate\)\"\,\"command\(install\)\"\,\"command\(curl\)\"\,\"command\(wget\)\"\,\"command\(gh\)\"\,\"command\(ssh\)\"\,\"command\(scp\)\"\,\"command\(rsync\)\"\,\"command\(nc\)\"\,\"command\(security\)\"\,\"command\(open\)\"\,\"command\(env\)\"\,\"command\(printenv\)\"\,\"command\(jq\)\"\,\"command\(sudo\)\"\,\"command\(kill\)\"\,\"command\(pkill\)\"\,\"command\(launchctl\)\"\,\"command\(defaults\)\"\,\"command\(crontab\)\"\,\"command\(make\)\"\,\"command\(agy\)\"\,\"command\(claude\)\"\,\"command\(codex\)\"\,\"command\(grok\)\"\,\"command\(gemini\)\"\]\}\}\' \-\-output\-format text \< \/dev\/null \> \{outFile\}

## 五、平台介面（規矩 E5、H1；閘要問平台的每一件事都走這裡）

套件只定「問什麼」與「答案長什麼樣」，每個動作填一條指令，指令要把答案印成約定形狀的 JSON。翻譯是這個專案的事，套件不碰任何平台的語彙。沒登記的動作被問到時一律不放行，不會回一個空答案假裝問過了。

平台：GitHub；倉庫身分（指令裡的 {project}）：teacherjung\/ai\-collab\-kit；問平台前要清掉的選倉環境變數：GH\_REPO、GH\_HOST

| 動作 | 要問什麼 | 登記的指令 |
|---|---|---|
| change | 讀一支PR的基本資料 | gh pr view \{change\} \-R \{project\} \-\-json number\,title\,body\,baseRefName\,headRefName\,headRefOid\,state\,isDraft\,isCrossRepository\,autoMergeRequest\,changedFiles\,author \-\-jq \{id\:\(\.number\|tostring\)\,title\:\.title\,body\:\.body\,baseBranch\:\.baseRefName\,headBranch\:\.headRefName\,headSha\:\.headRefOid\,state\:\.state\,isDraft\:\.isDraft\,isCrossRepo\:\.isCrossRepository\,autoMergeOn\:\(\.autoMergeRequest\!\=null\)\,changedFileCount\:\(\.changedFiles\|tostring\)\,author\:\.author\.login\} |
| openChanges | 列出目前開著的每一支PR（⚠️ 必須是全部，分頁要在這條指令裡處理完；套件驗不到少給了幾支） | gh api \-\-paginate repos\/\{project\}\/pulls\?state\=open\&per\_page\=100 \-\-jq \[\.\[\]\|\{id\:\(\.number\|tostring\)\,baseBranch\:\.base\.ref\,headBranch\:\.head\.ref\,headSha\:\.head\.sha\,isDraft\:\.draft\,author\:\.user\.login\}\] |
| comments | 讀一支PR底下的留言（結論、裁示、撤回都靠它） | gh api \-\-paginate repos\/\{project\}\/issues\/\{change\}\/comments\?per\_page\=100 \-\-jq \[\.\[\]\|\{id\:\(\.id\|tostring\)\,author\:\.user\.login\,body\:\.body\,createdAt\:\.created\_at\}\] |
| allComments | 讀整個專案的每一則一般留言，各帶它所屬的PR編號（⚠️ 必須是全部、含已關的PR，分頁要在這條指令裡處理完） | gh api \-\-paginate repos\/\{project\}\/issues\/comments\?per\_page\=100 \-\-jq \"\[\.\[\]\|\{id\:\(\.id\|tostring\)\,author\:\.user\.login\,body\:\.body\,createdAt\:\.created\_at\,change\:\(\.issue\_url\|split\(\\\"\/\\\"\)\|last\)\}\]\" |
| allCommentsPage | 選填：讀整個專案一般留言的第 \{page\} 頁（從 1 起算，順序同 allComments；過了最後一頁要印空陣列）。登記了，待裁清單改成一頁一頁問、失敗只重試那一頁 | gh api repos\/\{project\}\/issues\/comments\?per\_page\=100\&page\=\{page\} \-\-jq \"\[\.\[\]\|\{id\:\(\.id\|tostring\)\,author\:\.user\.login\,body\:\.body\,createdAt\:\.created\_at\,change\:\(\.issue\_url\|split\(\\\"\/\\\"\)\|last\)\}\]\" |
| changedFiles | 讀一支PR動了哪些檔 | gh api \-\-paginate repos\/\{project\}\/pulls\/\{change\}\/files\?per\_page\=100 \-\-jq \"\[\.\[\]\|\{path\:\.filename\,status\:\.status\,previousPath\:\(\.previous\_filename \/\/ null\)\}\]\" |
| checks | 讀某一顆版本上跑過的檢查場次（⚠️ 必須是全部，分頁要在這條指令裡處理完） | gh api \-\-paginate repos\/\{project\}\/commits\/\{sha\}\/check\-runs\?per\_page\=100 \-\-jq \"\[\.check\_runs\[\]\|\{name\:\.name\,status\:\.status\,conclusion\:\.conclusion\,completedAt\:\.completed\_at\,producer\:\(if \.app then \(\.app\.id\|tostring\) else null end\)\}\]\" |
| requiredChecks | 讀主幹設了哪些必過檢查（名單的正本在平台上，不另抄一份會漂的） | gh api repos\/\{project\}\/branches\/\{branch\}\/protection\/required\_status\_checks \-\-jq \"\[\.checks\[\]\|\{name\:\.context\,producer\:\(if \(\.app\_id \/\/ \-1\) \< 0 then null else \(\.app\_id\|tostring\) end\)\}\]\" |
| branchSha | 讀一個分支現在指到哪一顆 | gh api repos\/\{project\}\/git\/ref\/heads\/\{branch\} \-\-jq \{sha\:\.object\.sha\} |
| repoTree | 讀別的倉庫某一條分支上的每一個檔（路徑與內容雜湊；⚠️ 必須是全部，平台把清單截斷時這條指令要失敗） | gh api repos\/\{repo\}\/git\/trees\/\{ref\}\?recursive\=1 \-\-jq \"if \.truncated then error\(\\\"平台把檔案清單截斷了\\\"\) else \[\.tree\[\]\|select\(\.type\=\=\\\"blob\\\"\)\|\{path\:\.path\,sha\:\.sha\}\] end\" |
| repoFile | 讀別的倉庫某一條分支上一個檔的內容（原文） | gh api repos\/\{repo\}\/contents\/\{path\}\?ref\=\{ref\} \-\-jq \{content\:\(\.content\|\@base64d\)\} |
| markReady | 把一支PR從草稿轉成正式 | node \-e \"process\.stderr\.write\(\'實跑：這個平台動作刻意封住，合併一律走 mergeCommand\\\\n\'\)\;process\.exit\(97\)\" \{change\} |
| merge | 按下合併鍵 | node \-e \"process\.stderr\.write\(\'實跑：這個平台動作刻意封住，合併一律走 mergeCommand\\\\n\'\)\;process\.exit\(97\)\" \{change\} |

## 六、三關（規矩 E2、E3、H4；跨PR試合併閘在臨時工作資料夾（樹）裡跑的就是這幾條）

- 臨時工作資料夾（樹）的準備指令（在新開的那一份裡跑一次，例如安裝相依；沒有就填「無」）：無
- 三關指令（依序跑、任一非零＝紅；每一條要自己保證執行環境跟合併後的工作資料夾（樹）一致——套件驗不到這件事）：
  1. node \-\-test
- 主目錄布局（只有三關執行器看；填「一般工作樹」＝從連結工作樹跑三關時，前後各問一次主目錄有沒有被判成裸倉庫、打不打得開；未設定＝不問）：一般工作樹
- 索引錨點（只有三關執行器看；填一串從根目錄算起的檔案路徑＝每一個都要在跑三關那棵樹的索引裡，前後各驗一次；未設定＝不驗）：package\.json、rules\.json、settings\.json

## 七、禁區（規矩 B1；攔截器的判斷讀這裡，程式裡不寫任何禁區的名字）

- 禁區叫什麼：未設定（未設定＝攔截器一律拒絕）
- 會動到禁區的連接器（servers；登記方式與判斷見「兩張樣式表」）：（空）
- 不會動到禁區的連接器（safeServers；登記方式與判斷見「兩張樣式表」）：（空）
- 個別准用的完整工具名（allowedTools；登記方式與判斷見「兩張樣式表」）：（空）
- 碰禁區連接器上准用的工具（allowlist；分工見「兩張樣式表」）：（空）
- 逐字拒絕的工具名：（空）
- 家族網的動詞：（空）；名詞：（空）；唯讀前綴（豁免到哪一道、代價與射程＝「兩張樣式表」，正本＝`docs/money-guard-two-pattern-tables.md`，本檔不重述）：（空）
- 兩張樣式表的條數：額外樣式 0 條、patternsReadSafe 0 條（分工＝見「兩張樣式表」）
- 額外樣式（patterns）：（空）
- 額外樣式（patternsReadSafe）：（空）

## 八、合併後驗收分級（規矩 H6；分級工具讀這裡，只算不擋）

| 級別（從最重到最輕） | 動作 |
|---|---|
| 免驗收 | 套件倉庫沒有畫面、部署或要重啟的程式：合併後不需擁有者驗收；改動在同步進使用專案那一支照該專案的分級驗收 |

| 路徑家族（正規式） | 級別 |
|---|---|
| \^ | 免驗收 |

沒列到的路徑一律當：免驗收

## 九、風險分級（規矩 D4；合併前算，跟第八節合併後的驗收是兩張不同的表）

| 路徑家族（正規式） | 風險級別 |
|---|---|
| \^README\\\.md\$ | 低 |
| \^AGENTS\\\.md\$ | 低 |
| \^BACKLOG\\\.md\$ | 低 |
| \^cases\/ | 低 |
| \^\(rules\\\.json\|RULES\\\.md\|GLOSSARY\\\.md\|MACHINES\\\.md\)\$ | 高 |
| \^\(tools\|tests\|templates\|manual\|docs\)\/ | 高 |
| \^kit\-only\/ | 高 |
| \^\(settings\\\.json\|PROJECT\-SETTINGS\\\.md\)\$ | 高 |
| \^\(\\\.github\/\|package\(\-lock\)\?\\\.json\$\|\\\.node\-version\$\|\\\.gitignore\$\) | 高 |

沒列到的路徑算高（規矩 D4：判不出＝高）。

升級條件（內容碰到任一條，整支就算高）：

- 改到「金額」、「資料存取」、「機密」、「判準」、「禁區」或「閘」的做法（只是提到這些字不算）
- 刪掉或放寬「既有考題」的行為檢查

## 十、複審與掃描分級（規矩 F2、G1；複審者的模型與推理見第十一節、掃描者的見第四節）

| 風險級別 | 全審 | 只核差異 | 通過後照 F6 回頭改的那一輪 | 掃描 |
|---|---|---|---|---|
| 高 | 每一輪 | 不適用 | 全審 | 掃 |
| 中 | 第 1〜7 輪 | 第 8 輪起 | 只核差異 | 掃 |
| 低 | 第 1〜3 輪 | 第 4 輪起 | 只核差異 | 不掃 |

快速通道（AI）收的檔（規矩 F12；分級腳本照這三張判，有一張是「未設定」＝不走；不掃描、複審者第 1 輪起只核差異）：

- 整檔改什麼都收（正規式）：\^BACKLOG\\\.md\$、\^cases\/\[\^\/\]\+\\\.md\$
- 只改註解才收（正規式；只認 // 開頭的整行註解，不收帶 @ 或工具指示的）：\^tools\/\.\+\\\.js\$、\^tests\/\.\+\\\.js\$
- 一律不收（正規式；先比這一張）：\^tools\/\(forbidden\-tools\|guard\-copy\|canary\-server\|claude\-pin\)\\\.js\$、\^tests\/\(forbidden\-tools\|forbidden\-defaults\|guard\-copy\|guard\-copy\-claude\|canary\-server\|claude\-pin\|placement\)\\\.test\\\.js\$、\^tests\/helpers\/guard\-rig\\\.js\$

## 十一、複審者的模型與怎麼起（規矩 F1、F11；每個 AI 一列，換新模型改這裡——有釘值題的專案連釘值題一起改，套件倉庫自己的是 kit-only/settings-pin.test.js）

| 複審者 | 最強模型 | 次強模型（額度用完才用） | 最高推理 | 不開的自動模式 |
|---|---|---|---|---|
| Claude | claude\-opus\-5\-5\-high | claude\-sonnet\-5\-5\-high | high | auto |
| Codex | gpt\-6\-astra | gpt\-6\.1\-sol | max | ultra（這一檔會自動派助手） |
| Grok | grok\-4\.7 | 未設定 | xhigh | 自動選模 |
| Gemini | gemini\-4\-argon\-high | gemini\-3\.8\-flash\-high | high | auto |
| Antigravity | gemini\-4\-neon\-xhigh | gemini\-4\-neon\-high | xhigh | 不啟用（agentMode 設 Default，動作逐條允許） |

| 複審者 | 怎麼起（含放行哪些考題指令） | 機器擋得住的 | 只靠提示的、已知缺口 | 驗過的日期 |
|---|---|---|---|---|
| Claude | 送審產生器 node tools\/review\-launch\.js \<編號\> \-\-reviewer \<識別值\> 照下一格的樣板印出填好的那一行；為什麼這樣寫見 README\.md「本倉庫自己怎麼合併」的「送審」那一項 | 先 cd \{reviewTree\} 固定進入審查樹，透過本機已登入之 Antigravity CLI（agy \-p）指定 \-\-model \{model\} 與 \-\-effort \{effort\}，以 \-\-add\-dir \{mutationCopy\} 納入突變副本並以 \-\-output\-format json 輸出結構化 JSON 封包（外殼 unwrapScanOutput 核驗 status \=\=\= \"SUCCESS\" 後只解出最終 response 正文，不含工具過程雜訊）；審完由外殼 \-\-post 先核對審查樹與突變副本乾淨、HEAD 沒變、標頭與小標合規，才代貼結論 | \-\-dangerously\-skip\-permissions 於非互動模式下放行工具呼叫以執行考題與副本突變測試，因此審查樹唯讀與不直接跑平台變更指令靠提示與事後 \-\-post／\-\-close 的樹乾淨核對；若改用獨立 claude CLI 則須另配 \-\-permission\-mode dontAsk 與 allowedTools／disallowedTools 清單 | 2026\-10\-03 玩具資料夾；2026\-11\-02 本機 agy CLI（claude\-opus\-5\-5\-high／high）透過 tools\/preflight\.js \-\-probe Claude 點火與 prepareVerdict 收件核驗實測通過 |
| Codex | 送審產生器 node tools\/review\-launch\.js \<編號\> \-\-reviewer \<識別值\> 照下一格的樣板印出填好的那一行；為什麼這樣寫見 README\.md「本倉庫自己怎麼合併」的「送審」那一項 | 樣板帶 approval\_policy＝never，申請提權一律不准（不帶就照本機設定檔自動核准）；\-o \{outFile\} 只把最後結論寫入 \{outFile\}（不含命令列工具進度雜訊），審完由外殼 \-\-post 先核對審查樹與突變副本乾淨、HEAD 沒變、標頭與小標合規，才代貼結論 | 審查樹與系統暫存區在執行期間可寫，唯讀靠提示與審後 \-\-post／\-\-close 的樹乾淨核對；設定檔預設推理是 low，指令漏帶就靜默降級；唯讀沙箱配 \-\-add\-dir 突變副本（2026\-10\-07 實測）連副本、暫存區、網路都被擋，不能拿來讓審查樹唯讀 | 2026\-10\-03 本倉庫 \#30 兩輪；2026\-10\-07 \#49 r1 用產生器印的指令（帶 approval\_policy＝never）跑一輪；2026\-10\-19 \#112、\#113 實跑通過 |
| Grok | 送審產生器 node tools\/review\-launch\.js \<編號\> \-\-reviewer \<識別值\> 照下一格的樣板印出填好的那一行；審完由外殼 \-\-post 核對樹乾淨與標頭後代貼結論；詳見 README\.md「本倉庫自己怎麼合併」 | 經 tools\/review\-launch\.js \-\-grok\-exec 以預設拒絕（\(version 1\)\(deny default\)\(import \"system\.sb\"\)）之 macOS Seatbelt 規則與本機受控認證轉送通道執行：啟動前先跑隔離預檢（確認可讀盒內目錄、可寫 tmp 且核心攔截寫入 worktree／mutation\/\.git／prompt\.md，並確認讀不到宿主 auth\.json、\$HOME、\/private\/tmp、\/Users\/Shared、\/opt\/homebrew\/var、\/Library\/Application Support、\/usr\/local 且攔截非轉送器本機連接埠；預檢失敗即拒絕啟動）；盒內獨立 Git 副本僅抓取受審 HEAD、基底與提示 diff 提及的提交（不帶其他本機分支物件）；真實 auth\.json 維持在沙盒程序與子程序之外，盒內僅寫入白名單 6 欄與當場隨機假權杖 DUMMY\-SCAN\-TOKEN\-\*，對外網路僅准連線本機轉送器單一連接埠並驗端點白名單後代換真實權杖轉送 cli\-chat\-proxy\.grok\.com；執行後以純檔案系統快照（lstat＋SHA\-256，不在宿主執行 git）核對盒內 worktree 與 mutation\/\.git 未變動，且無未授權請求與憑證或認證私密欄位外流（DLP），再由外殼 \-\-post／\-\-scan\-post 代貼 | file\-read\-metadata 放行供 node／git 解析路徑（可 stat 得知路徑存在與否但核心禁止讀內容與列目錄）；轉送器容許拒絕 GET \/、GET \/v1\/bundle\/archive、GET \/v1\/subagents\/bundle（皆回 403 不外送）；審查樹與突變副本最終乾淨再由 \-\-post／\-\-close 二次核對；輸出零不代表通過或已貼文 | 2026\-10\-20 本機 grok 1\.0\.62 搭配 tools\/review\-launch\.js \-\-grok\-exec（deny\-default Seatbelt ＋ 本機受控認證通道 ＋ 啟動前預檢 ＋ DLP）實測通過 |
| Gemini | 送審產生器 node tools\/review\-launch\.js \<編號\> \-\-reviewer \<識別值\> 照下一格的樣板印出填好的那一行；審完由外殼 \-\-post 核對樹乾淨與標頭後代貼結論；詳見 README\.md「本倉庫自己怎麼合併」 | 先 cd \{reviewTree\} 固定進入審查樹，透過本機已登入之 Antigravity CLI（agy \-p）指定 \-\-model \{model\} 與 \-\-effort \{effort\}，以 \-\-add\-dir \{mutationCopy\} 納入突變副本並以 \-\-output\-format json 輸出結構化 JSON 封包（外殼 unwrapScanOutput 核驗 status \=\=\= \"SUCCESS\" 後只解出最終 response 正文，不含工具過程雜訊）；審完由外殼 \-\-post 先核對審查樹與突變副本乾淨、HEAD 沒變、標頭與小標合規，才代貼結論 | \-\-dangerously\-skip\-permissions 於非互動模式下放行工具呼叫以執行考題與副本突變測試（若改用獨立 gemini CLI 的 \-\-approval\-mode plan，非互動模式下模型呼叫 exit\_plan\_mode 退出規劃模式亦會自動轉為 YOLO），因此審查樹唯讀靠提示與事後 \-\-post／\-\-close 核樹 | 2026\-10\-20 本機 gemini CLI 旗標、cwd 切換與唯讀模式核對；2026\-11\-02 本機 agy CLI（gemini\-4\-argon\-high／high）透過 tools\/preflight\.js \-\-probe Gemini 點火與 prepareVerdict 收件核驗實測通過 |
| Antigravity | 只做複審後掃，是本倉庫的預設掃描者（擁有者 2026\-12\-09 指示）。實際的掃描指令在 scanner\.command，這一列只登記模型、拒絕複審的樣板與守不到的範圍。當版第一次有效正式通過後，由掃描發射者跑 node tools\/review\-launch\.js \-\-scan \<編號\> \-\-run（整份輸出導進檔案，不接會截斷的管線）；\-\-run 在 agy 跑完後接著代貼 🔍 掃描留言再收樹，中途哪一步失敗就停在那一步、留下掃描樹，照它印的訊息補跑 \-\-scan\-post 或 \-\-scan\-close。有發現時依 G3 在 PR 貼對帳留言。正式複審樣板刻意只印拒絕訊息並退 2；不要用 \-\-reviewer Antigravity（產生器會先開審查樹，跑到樣板才退 2）。 | agy 自己的權限引擎（單次 \-\-settings，不存檔；agentMode 設 Default）：讀檔只允許本場的掃描樹與旁邊的相依套件複本（\{scanTree\}\/\.\.\/deps；同一個掃描資料夾裡的 scan\.json、提示與輸出檔不放行；本機整機殘留的允許規則另外放行的路徑不在此限，見 promptOnly）；終端只允許登記的指令（cat、grep、git diff／log／show 等），會執行程式的 node（含 node \-\-test）與 git grep 不放行，另把常見的改檔、執行任意程式、連網與讀憑證指令（python、sed、find、curl、gh、env 等）逐條列為拒絕；串接或管線裡有一段被拒、或把輸出導向檔案，整條都不執行；寫檔工具 write\_file 一律拒（write\_file\(\/\)）；連接器一律拒（mcp\(\*\)）；本機整機殘留的允許規則中會改樹的幾條（git worktree、git switch、git \-C）由拒絕規則蓋掉。被拒絕清單擋下時回錯誤、掃描繼續；碰到兩張清單都沒列的動作，print 模式整輪結束、回覆為空，由 \-\-scan\-post 的標頭檢查擋下；所以掃描指令先讀提示檔（讀不到或是空的就不啟動 agy），再在提示後面接一段座位說明：列出終端准用的指令、要求讀檔寫成 cat 檔案 \| 指令、提醒讀檔工具只能讀掃描樹、git 子指令前面不加選項（只降低機率，模型不照做時仍會整輪結束）。 | 網路搜尋（search\_web）在 2026\-12\-07 實測的版本不經權限檢查、關不掉，送出的對象和模型同屬 Google。允許的指令可以讀掃描樹以外的路徑，git diff／log／show 的 \-\-output 選項可以寫檔；拒絕清單只列 write\_file 一種寫檔工具，edit\_file 這類其他寫檔工具有沒有、放不放行沒量。本機整機殘留的其他允許規則仍生效（擁有者 2026\-12\-07 在理財決定留著）。\-\-output\-format text 不回報實跑模型。不改檔、不讀真實資料或憑證靠提示與 \-\-scan\-post 的樹乾淨檢查。連接器只靠這份設定的 mcp\(\*\) 拒絕（套件倉庫沒接攔截器）；agy 新增任何連接器或外掛，照 RULES B3 先停手通報擁有者。 | 這份指令與權限設定是理財（personal\-finance\-webapp）2026\-12\-07〜08 本機實測後的定稿，量測細節記在該專案 settings\.json 的 Antigravity 列 verified 欄與 docs\/project\-collaboration\.md「Antigravity 掃描（本專案）」。2026\-12\-09 搬進套件時在本機核：agy 1\.5\.25；agy models 的 Neon 只有 low、medium、high、xhigh 四檔，最高是 gemini\-4\-neon\-xhigh；agy mcp list 回「No MCP servers configured\.」。套件掃描樹裡的第一次正式掃描以本支自己那一場為準。 |

| 複審者 | 結論標頭的來源字串 | 啟動指令樣板（送審產生器替換記號後印出） |
|---|---|---|
| Claude | Claude CLI | cd \{reviewTree\} \&\& agy \-p \"\$\(cat \{promptFile\}\)\" \-\-model \{model\} \-\-effort \{effort\} \-\-dangerously\-skip\-permissions \-\-add\-dir \{mutationCopy\} \-\-output\-format json \< \/dev\/null \> \{outFile\} |
| Codex | codex CLI | codex exec \-m \{model\} \-c model\_reasoning\_effort\=\'\"\{effort\}\"\' \-c approval\_policy\=\'\"never\"\' \-s workspace\-write \-c sandbox\_workspace\_write\.network\_access\=true \-C \{reviewTree\} \-o \{outFile\} \- \< \{promptFile\} |
| Grok | Grok CLI | node tools\/review\-launch\.js \-\-grok\-exec \-\-mode review \-\-cwd \{reviewTree\} \-\-mutation\-copy \{mutationCopy\} \-\-model \{model\} \-\-reasoning\-effort \{effort\} \-\-prompt\-file \{promptFile\} \-\-out \{outFile\} |
| Gemini | Gemini CLI | cd \{reviewTree\} \&\& agy \-p \"\$\(cat \{promptFile\}\)\" \-\-model \{model\} \-\-effort \{effort\} \-\-dangerously\-skip\-permissions \-\-add\-dir \{mutationCopy\} \-\-output\-format json \< \/dev\/null \> \{outFile\} |
| Antigravity | Antigravity CLI | node \-e \"process\.stderr\.write\(\'Antigravity 在本倉庫只登記為掃描者（擁有者 2026\-12\-09 指示），沒有正式複審授權；這一行不啟動任何 AI。（\{model\} \{effort\} \{reviewTree\}）\\n\'\)\;process\.exit\(2\)\" |

送審產生器另外要的：PR 網址樣板 https\:\/\/github\.com\/\{project\}\/pull\/\{change\}；留言網址樣板 https\:\/\/github\.com\/\{project\}\/pull\/\{change\}\#issuecomment\-\{comment\}；複審者貼結論的指令 gh pr comment \{change\} \-R \{project\} \-\-body\-file \<你寫好的結論檔\>；在突變副本裡跑考題 npm \-\-prefix \{mutationCopy\} test \-\- \<考題檔\>

## 十二、忽略清單登記（規矩 B4、E7；考題比對每一份的生效樣式）

- \.gitignore：node\_modules、\.DS\_Store、\.env、\.env\.local

## 十三、合併步驟登記（規矩 H1；合併指令照這個順序跑，任一道紅就停）

| 順序 | 閘 | 規矩 | 指令 | 狀態 |
|---|---|---|---|---|
| 1 | 待裁（本支貼的 ❓ 都配到 ⚖️ 或 🚫） | A5 | node tools\/gates\/check\-pending\-rulings\.js | 已啟用 |
| 2 | 複審結論聯集（有沒有未撤銷的阻擋、有沒有對目前版本的通過） | A2、F4、F5 | node tools\/gates\/check\-review\-verdicts\.js | 已啟用 |
| 3 | 協作欄位（四欄齊全、實作者不等於複審者） | A2、E1 | node tools\/gates\/check\-collab\-fields\.js | 已啟用 |
| 4 | 堆疊（底是主幹、上面沒有疊別支） | H2 | node tools\/gates\/check\-stacked\.js | 已啟用 |
| 5 | 真考卷（必要檢查最新場次真的跑過且成功） | H3 | node tools\/gates\/check\-checks\-really\-ran\.js | 已啟用 |
| 6 | 跨PR試合併（與每支以主幹為底的開著PR真合起來跑三關） | H4 | node tools\/gates\/check\-cross\-merge\.js | 已啟用 |

全綠之後執行的合併指令：gh pr merge \{change\} \-R \{project\} \-\-squash \-\-delete\-branch \-\-match\-head\-commit \{sha\} \-\-body \"Reviewed\-By\: \{reviewer\}\\nMerged\-By\: \{merger\}\"

合併指令認得的記號：{change}（PR編號）、{sha}（按鍵前核過的版本）、{project}（platform.project）、{reviewer}（PR說明「複審者」欄那一位）、{merger}（跑 node tools/merge.js <編號> --merger <識別值> 自報的那一位）。帶上 {reviewer}／{merger} 合併紀錄才留得下誰複審、誰按合併鍵（H5）；帶上 {sha} 平台才會替你擋最後一刻被推上來的新版本。認不得的記號＝不放行。

⚠️ 沒有任何一道閘登記成「已啟用」時，合併指令不放行：一支什麼都沒檢查就按合併鍵的指令比沒有更危險。

## 十四、機器啟用狀態（逐支登記；「已啟用」以外的一律當靠自覺）

| 機器 | 規矩 | 狀態 | 驗過的日期 |
|---|---|---|---|
| 平台介面（閘、待裁清單與下游落後問平台的十二個動作，答案形狀不合就不放行） | E5、H1 | 已啟用 | 2026\-09\-13 |
| 合併指令（依序跑完登記的閘，任一道紅就停） | H1 | 已啟用 | 2026\-09\-12 |
| 協作欄位閘（四欄齊全、實作者不等於複審者） | A2、D3、E1 | 已啟用 | 2026\-09\-27 |
| 結論聯集閘（阻擋只有同一位能解除、放行只認指定那一位對目前版本的通過） | F4、F5、F7 | 已啟用 | 2026\-09\-27 |
| 禁區攔截器（判斷一份，接上鉤子的每一家 AI 都呼叫它；沒接的那一家＝靠自覺） | B1 | 已安裝未啟用 |  |
| 忽略清單一致考題（登記的每一份忽略檔跟生效的樣式一字不差） | B4、E7 | 已啟用 | 2026\-09\-13 |
| 推送前鉤子範本＋三關執行器（讀設定的三關、前後驗工作資料夾（樹）） | E2 | 已安裝未啟用 |  |
| 雲端三關與協作欄位閘的範本 | E3 | 已啟用 | 2026\-09\-27 |
| 清版本控制環境變數的共用實作（GIT\_ 前綴整族清） | E4 | 已啟用 | 2026\-09\-13 |
| 閘的退出路徑與進入點行為題（每一道閘的考題各有「真的跑一遍指令」與「問不到＝退 2」） | E5 | 已啟用 | 2026\-09\-13 |
| 檔名考題（已追蹤路徑只用可見 ASCII；例外名單寫死、只出不進） | E6 | 已啟用 | 2026\-09\-13 |
| 合併閘登記對帳題（磁碟上的閘 vs 設定登記的閘） | H1 | 已啟用 | 2026\-09\-13 |
| 堆疊閘（底必須是主幹、不可以有別支疊在上面） | H2 | 已啟用 | 2026\-09\-27 |
| 真考卷閘（必過檢查在那顆版本上真的跑過且成功） | H3 | 已啟用 | 2026\-09\-27 |
| 跨PR試合併閘（與每支以主幹為底的開著PR真合起來跑三關） | H4 | 已啟用 | 2026\-09\-27 |
| 驗收分級工具（路徑家族表住設定；只算不擋） | H6 | 已啟用 | 2026\-10\-08 |
| 本文長度考題 | K2 | 已啟用 | 2026\-09\-12 |
| 案例簿考題＋索引產生器 | K1、K2 | 已啟用 | 2026\-09\-12 |
| 共用檔清單（釘住套件版本；套件的檔只在套件改，同步前先查專案有沒有自己改過） | D5、K1 | 未移植 |  |
| 專案設定產生器 | K1 | 已啟用 | 2026\-09\-12 |
| 範本存在與固定小標考題 | E1、G3 | 已啟用 | 2026\-09\-13 |
| 路標考題（帶記號的引號路標要指得到） | K3 | 已啟用 | 2026\-09\-13 |
| 待裁清單工具（掃整個專案的留言；只列不擋） | D1、I3 | 已啟用 | 2026\-09\-27 |
| 待裁閘（本支貼的 ❓ 還沒配到 ⚖️ 或 🚫 就不放行；判斷用待裁清單工具那一份） | A5 | 已啟用 | 2026\-10\-07 |
| 風險分級工具（合併前依檔案算風險級別、印出複審與掃描分級表那一列，只算不擋） | D4 | 已啟用 | 2026\-10\-04 |
| 舊文字掃描（列出這支刪掉或改掉的字串還出現在哪，只列不擋） | K5 | 已啟用 | 2026\-10\-04 |
| 開工印待辦（列出待辦清單裡提到這支改到的檔的那幾條，只列不擋） | F6 | 已啟用 | 2026\-10\-07 |
| 進度摘要檢查（摘要每則的形狀、兩個時間、沒動的線、大小、附件條號、已合併對不對得上平台，只列不擋） | J5 | 已啟用 | 2026\-10\-07 |
| 本週成果產生器（最近七天合併進主幹的 PR 照日期列成摘要那一節，\-\-write 才換掉那一節） | J5 | 已啟用 | 2026\-10\-09 |
| 下游落後（套件這一邊印出登記的使用專案落後幾支、哪些共用檔不同、設定少哪些欄位與機器列，只列不擋） | K1 | 已啟用 | 2026\-10\-08 |
| 整理清單（列出可以收的分支、工作樹、暫存資料夾的舊審查樹、stash，只列不刪） | D2 | 已啟用 | 2026\-10\-10 |
