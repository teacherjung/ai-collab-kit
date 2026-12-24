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
| AI 丙（2026\-12\-16 起不再派工、2026\-12\-17 拆掉它的執行器與 reviewers 那一列；這一列留著只為認歷史留言的 Grok 身分） | Grok | teacherjung |
| AI 丁（2026\-12\-18 起不再派工、拿掉 reviewers 那一列；這一列留著只為認歷史留言的 Gemini 身分） | Gemini | teacherjung |
| AI 戊 | Antigravity | teacherjung |
| 前任裁示代理（Fable 5\.2 最高推理；2026\-12\-16 起管一般題、2026\-12\-24 改由 Astra 接，另管的三類同日也停；這一列留著只為認歷史留言的 Fable 身分） | Fable | teacherjung |
| 一般裁示代理（GPT‑6\.3 Astra 最高推理 gpt\-6\.3\-astra／max；擁有者 2026\-12\-24 裁示跟理財一樣；走 owner 的題除外） | Astra | teacherjung |

貼文帳號資格：只採計登記在參與者表裡的貼文帳號貼的 ❓／⚖️／🚫；沒登記的帳號貼的不採計為有效留痕——它貼的 ❓ 不入待裁，它貼的 ⚖️／🚫 不能替已採計的問題收口（原題繼續待裁），形狀合規的會另列成疑似。⚖️ 另外要由裁示者那一位的帳號貼。結論閘只認識別值、不認帳號。多方共用同一個帳號時，機器分不出是誰親自貼的——那是這套機制的邊界，不是保證。

分工設定（規矩 A1；裁示者沒有逐支指定時，PR說明的「實作者」「複審者」兩欄照這個填）：實作者＝Claude；複審者＝Antigravity

擁有者（規矩 A1；快速通道（擁有者）由他當複審者，F12，結論閘認他的「通過」不要求固定小標）：William

### 裁示者指派（A1）

預設選取模式：明確時間表。

指定範圍內交由該裁示者判斷；本人保留事項仍依規則。範圍語意與來源真偽由實作者及複審核對，工具只核登記、留痕路由與時間。標準留痕見 templates/ruling-record.md。

default 是全專案預設路由；其餘識別值只供明列範圍。依裁示建立時間選有效期，default 無有效期時回擁有者。未登記 default 時相容舊參與者角色的唯一裁示者；沒有則回擁有者，有多位則算不出來。換人保留舊期，不覆寫歷史。

| 路由 | 裁示者 | 範圍 | 開始（含） | 結束（不含） | 指派來源 |
|---|---|---|---|---|---|
| default | William | 舊制預設裁示期間（擁有者本人直接裁示；套件在 2026\-12\-16 登記指派表之前沒有登記代裁者，期間的 Fable 代裁以「⚖️ William 裁示（Fable 代裁）」留痕） | 舊制起點未載明 | 2026\-12\-16T09\:38\:22Z | https\:\/\/github\.com\/teacherjung\/ai\-collab\-kit\/pull\/155\#issuecomment\-7766033059 |
| default | Fable | 一般裁示代理（Fable 5\.2 最高推理 claude\-fable\-5\-2／max；錢與禁區 B1〜B3、A5 本人點頭、要本人親眼看的驗收、B5 本人個人狀況要不要公開與 G2 疑似破口不在此路由，走 owner\-only） | 2026\-12\-16T09\:38\:22Z | 2026\-12\-24T05\:55\:16Z | https\:\/\/github\.com\/teacherjung\/ai\-collab\-kit\/pull\/155\#issuecomment\-7766033059 |
| default | Astra | 一般裁示代理（GPT‑6\.3 Astra 最高推理 gpt\-6\.3\-astra／max；走 owner\-only 與 owner\-delegated 的題除外，貼 ❓ 要標指派行；什麼時候改回 Fable 由本人再說） | 2026\-12\-24T05\:55\:16Z | 2026\-12\-24T06\:39\:57Z | https\:\/\/github\.com\/teacherjung\/ai\-collab\-kit\/pull\/188\#issuecomment\-8022685445 |
| default | Astra | 裁示者（GPT‑6\.3 Astra 最高推理 gpt\-6\.3\-astra／max）：延續套件 \#188 的一般題，另加讓檢查變鬆；走 owner 的題除外，B 節絕對邊界與 A2 唯一不變量本身不可放寬；什麼時候換人由本人再說 | 2026\-12\-24T06\:39\:57Z | 未結束 | https\:\/\/github\.com\/teacherjung\/ai\-collab\-kit\/pull\/189\#issuecomment\-8023787893 |
| owner\-only | William | 本人保留事項專用路由（錢與禁區 B1〜B3、B5 本人個人狀況要不要公開（判不出算不算＝算）、A5 本人點頭、要本人親眼看的驗收、G2 疑似破口；一律只認擁有者 William 本人裁示，任何代裁不可收口） | 2026\-12\-16T09\:38\:22Z | 2026\-12\-24T06\:39\:57Z | https\:\/\/github\.com\/teacherjung\/ai\-collab\-kit\/pull\/155\#issuecomment\-7766033059 |
| owner | William | 只問擁有者的專用路由（錢與禁區 B1〜B3、個人資料要不要公開、刪除、A5 本人點頭、要本人親眼看的驗收、G2 疑似破口；一律只認擁有者 William 本人裁示，任何代裁不可收口；合併後收自己那一支的本機分支與審查資料夾，本人 2026\-10\-15 已准、不用再問） | 2026\-12\-24T06\:39\:57Z | 未結束 | https\:\/\/github\.com\/teacherjung\/ai\-collab\-kit\/pull\/189\#issuecomment\-8023787893 |
| owner\-delegated | Fable | 原屬本人保留、本人 2026\-12\-08 選 c 交給代裁（2026\-12\-16 裁示套件照辦）的三類：個人資料要不要公開（B5 本人個人狀況除外）、刪除、讓檢查變鬆（放寬、關掉或豁免閘、弱化考題通過條件、關掉重開 PR 以脫離閘的阻擋；不及於 B 節絕對邊界與 A2 唯一不變量本身）；照 Fable 5\.2 最高推理的建議做，做完在回報告訴本人；會永久刪掉、救不回來的，Claude 動手前另依自身安全規定先跟本人確認；錢與禁區、A5 本人點頭、要本人親眼看的驗收與 G2 疑似破口不在此路由 | 2026\-12\-16T09\:38\:22Z | 2026\-12\-24T06\:39\:57Z | https\:\/\/github\.com\/teacherjung\/ai\-collab\-kit\/pull\/155\#issuecomment\-7766033059 |

## 二、來源字串標準表（結論標頭的來源欄；寫作義務：跨輪次一字不改、不含會變的東西）

| 審查工具或工作階段 | 逐字來源字串 |
|---|---|
| 本機 codex CLI 起的審查 session | codex CLI |
| Claude Code CLI 起的 Claude 審查 session（2026\-12\-18 之前也經 Antigravity CLI〔agy〕起） | Claude CLI |
| Codex 桌面 session | Codex 桌面 |
| Claude 桌面 session | Claude 桌面 |
| William 本人（產品裁決） | William 本人 |
| 本機 Grok CLI 起的複審或掃描 session（2026\-12\-16 起退役；留著只為認歷史留言的來源字串） | Grok CLI |
| 本機 Gemini CLI 或 Antigravity CLI（agy）起的 Gemini 複審 session（2026\-12\-18 起不再派工；留著只為認歷史留言的來源字串） | Gemini CLI |
| Antigravity CLI 起的複審與掃描 | Antigravity CLI |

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

- 掃描者識別值：Codex；怎麼起：Codex CLI（codex exec，唯讀沙箱），經 node tools\/review\-launch\.js \-\-scan \<編號\> 在暫存掃描樹啟動；掃完由 \-\-scan\-post 核對樹乾淨、標頭合規且不含複審結論記號後代貼 🔍 掃描留言，再用 \-\-scan\-close 收樹；步驟見 README「本倉庫自己怎麼合併」的掃描那一項。要改由 Antigravity 掃的那一支帶 \-\-scanner Antigravity（隔離箱照舊，見 reviewers 的 Antigravity 列）（沒有掃描者＝掃描表判要掃的那幾支，掃描紀錄寫「未執行：本專案無掃描者」，由下面指定的那一方記錄並轉正式；判不掃的照規矩 G1）
- 誰指派、登記在哪：掃描發射者＝起得了掃描者的那一方（定義＝RULES A1、G4）；本倉庫現況＝實作者。擁有者 2026\-12\-18 指示新任務改成 Claude 實作、Antigravity 複審、Codex 掃描，2026\-12\-19 定為續用（原話見 AGENTS\.md「2026\-12\-19｜新分工續用」）；2026\-12\-09 到那之前預設是 Antigravity。Grok 2026\-12\-16 起退役（擁有者「不要Grok這個座位了」），帶 \-\-scanner Grok、\-\-reviewer Grok 都會被拒。要換現況＝想換的那一方自己實測、貼出可重跑的結果，再問裁示者
- 兩方都起得了時：由實作者發射（實作者自己起不了時改問裁示者或照下一格記錄未執行）
- 沒有合格者時，誰記錄未執行、誰轉正式：沒有任何一方起得了時（G4），由實作者在 PR說明的「\#\#\# 複審後掃」下逐字寫「未執行：\<原因\>」並轉正式；掃得起但掃不成時（例如額度用完、輸出不合規；由 Antigravity 掃時，隔離箱拒絕啟動或碰到沒放行的動作而整輪結束，執行器退 2、不寫結果），由掃描發射者（現況實作者）寫「未執行：\<原因\>」、轉正式也由它做，不盲目重送（先看印出的原因；要改放行範圍或版本＝重量後改設定、走 PR）；掃描表判不掃的照 G1；都不擋合併
- 掃描用的最強模型（規矩 G1；換新模型只改這裡）：gpt\-6\-astra；最高推理：max
- 掃描留言標頭的來源字串：codex CLI；啟動指令樣板（tools/review-launch.js --scan 替換記號後印出）：codex exec \-m \{model\} \-c model\_reasoning\_effort\=\'\"\{effort\}\"\' \-c approval\_policy\=\'\"never\"\' \-s read\-only \-C \{scanTree\} \-o \{outFile\} \- \< \{promptFile\}

## 五、平台介面（規矩 E5、H1；閘要問平台的每一件事都走這裡）

套件只定「問什麼」與「答案長什麼樣」，每個動作填一條指令，指令要把答案印成約定形狀的 JSON。翻譯是這個專案的事，套件不碰任何平台的語彙。沒登記的動作被問到時一律不放行，不會回一個空答案假裝問過了。

平台：GitHub；倉庫身分（指令裡的 {project}）：teacherjung\/ai\-collab\-kit；問平台前要清掉的選倉環境變數：GH\_REPO、GH\_HOST

| 動作 | 要問什麼 | 登記的指令 |
|---|---|---|
| change | 讀一支PR的基本資料 | gh pr view \{change\} \-R \{project\} \-\-json number\,title\,body\,baseRefName\,headRefName\,headRefOid\,state\,isDraft\,isCrossRepository\,autoMergeRequest\,changedFiles\,author \-\-jq \{id\:\(\.number\|tostring\)\,title\:\.title\,body\:\.body\,baseBranch\:\.baseRefName\,headBranch\:\.headRefName\,headSha\:\.headRefOid\,state\:\.state\,isDraft\:\.isDraft\,isCrossRepo\:\.isCrossRepository\,autoMergeOn\:\(\.autoMergeRequest\!\=null\)\,changedFileCount\:\(\.changedFiles\|tostring\)\,author\:\.author\.login\} |
| openChanges | 列出目前開著的每一支PR（⚠️ 必須是全部，分頁要在這條指令裡處理完；套件驗不到少給了幾支） | gh api \-\-paginate repos\/\{project\}\/pulls\?state\=open\&per\_page\=100 \-\-jq \[\.\[\]\|\{id\:\(\.number\|tostring\)\,baseBranch\:\.base\.ref\,headBranch\:\.head\.ref\,headSha\:\.head\.sha\,isDraft\:\.draft\,author\:\.user\.login\}\] |
| comments | 讀一支PR底下的留言（結論、裁示、撤回都靠它） | gh api \-\-paginate repos\/\{project\}\/issues\/\{change\}\/comments\?per\_page\=100 \-\-jq \[\.\[\]\|\{id\:\(\.id\|tostring\)\,author\:\.user\.login\,body\:\.body\,createdAt\:\.created\_at\}\] |
| allComments | 讀整個專案的每一則一般留言，各帶它所屬的PR編號（⚠️ 必須是全部、含已關的PR，分頁要在這條指令裡處理完） | gh api \-\-paginate repos\/\{project\}\/issues\/comments\?per\_page\=100 \-\-jq \"\[\.\[\]\|\{id\:\(\.id\|tostring\)\,author\:\.user\.login\,body\:\.body\,createdAt\:\.created\_at\,change\:\(\.issue\_url\|split\(\\\"\/\\\"\)\|last\)\}\]\" |
| allCommentsPage | 選填：讀整個專案一般留言的第 \{page\} 頁（從 1 起算，順序同 allComments；過了最後一頁要印空陣列）。登記了，待裁清單、待裁閘與送審產生器改成一頁一頁問、失敗只重試那一頁 | gh api repos\/\{project\}\/issues\/comments\?per\_page\=100\&page\=\{page\} \-\-jq \"\[\.\[\]\|\{id\:\(\.id\|tostring\)\,author\:\.user\.login\,body\:\.body\,createdAt\:\.created\_at\,change\:\(\.issue\_url\|split\(\\\"\/\\\"\)\|last\)\}\]\" |
| allCommentsSincePage | 選填：讀整個專案在 \{since\}（含）之後新增或編輯過的一般留言的第 \{page\} 頁（從 1 起算，照建立時間由舊到新；過了最後一頁要印空陣列）。登記了，開工體檢、待裁清單與送審產生器把抓過的留言記在本機，下次只抓有變的（待裁閘不用，每次重抓） | gh api repos\/\{project\}\/issues\/comments\?per\_page\=100\&page\=\{page\}\&since\=\{since\} \-\-jq \"\[\.\[\]\|\{id\:\(\.id\|tostring\)\,author\:\.user\.login\,body\:\.body\,createdAt\:\.created\_at\,change\:\(\.issue\_url\|split\(\\\"\/\\\"\)\|last\)\,updatedAt\:\.updated\_at\}\]\" |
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

## 十、複審分級與掃描表（規矩 F2、G1；複審者的模型與推理見第十一節、掃描者的見第四節）

| 風險級別 | 全審 | 只核差異 | 通過後照 F6 回頭改的那一輪（含掃描後的修改） |
|---|---|---|---|
| 高 | 每一輪 | 不適用 | 只核差異 |
| 中 | 第 1〜7 輪 | 第 8 輪起 | 只核差異 |
| 低 | 第 1〜3 輪 | 第 4 輪起 | 只核差異 |

掃描表（規矩 G1；一個路徑對上幾列，有一列是「掃」就掃；沒列到的路徑算要掃；整張是「未設定」＝沒登記，每支都掃）：

| 路徑家族（正規式） | 掃不掃 | 為什麼 |
|---|---|---|
| \^\(\\\.github\/\|package\(\-lock\)\?\\\.json\$\|\\\.node\-version\$\|\\\.gitignore\$\|tools\/package\\\.json\$\|tests\/package\\\.json\$\) | 掃 | 相依、CI |
| \^templates\/\(ci\-github\\\.yml\|collab\-fields\-github\\\.yml\|pre\-push\|platform\-github\\\.json\)\$ | 掃 | CI、推送前那道門、對外連線的範本 |
| \^\(tools\|tests\)\/\(forbidden\-\[a\-z\-\]\+\|guard\-copy\[a\-z\-\]\*\|canary\-server\|claude\-pin\|antigravity\-guard\|placement\|settings\-data\)\(\\\.test\)\?\\\.js\$ | 掃 | 權限、金鑰：禁區清單與攔截器 |
| \^templates\/\(hook\-\[\^\/\]\+\\\.json\|managed\-deny\-install\\\.md\|canary\-install\\\.md\)\$ | 掃 | 權限：攔截器的掛法與安裝手續 |
| \^docs\/money\-guard\-\[\^\/\]\+\\\.md\$ | 掃 | 權限：錢的攔截器的判斷表 |
| \^\(\(tools\|tests\)\/\(review\-launch\|preflight\|agy\-box\)\(\\\.test\)\?\\\.js\|kit\-only\/\) | 掃 | 隔離箱、送審與掃描的啟動 |
| \^\(tools\/gates\/\|tests\/check\-\) | 掃 | 合併門檻：閘 |
| \^\(tools\|tests\)\/\(merge\|pending\-rulings\|ruling\-assignments\|markdown\-effective\|time\-point\|risk\-tier\|acceptance\-tier\|kit\-lock\|run\-checks\|nested\-failures\|git\-env\|platform\|build\-settings\|data\-contract\|settings\|filled\-settings\|manifest\|agents\-entry\)\(\\\.test\)\?\\\.js\$ | 掃 | 合併門檻：閘讀的零件、分級、同步核對、三關執行器、設定契約、對外連線；AI 指示檔的考題 |
| \^tests\/\(helpers\/\|manifest\\\.json\$\) | 掃 | 考題共用的夾具、空白設定範本與考題清單 |
| \^\(rules\\\.json\|RULES\\\.md\|AGENTS\\\.md\|settings\\\.json\|PROJECT\-SETTINGS\\\.md\)\$ | 掃 | G1〜G3 在規矩本文、AI 指示檔、閘與掃描者的登記 |
| \^templates\/\(review\-request\|review\-fixed\-dimensions\|scan\-record\|verdict\-header\|self\-review\|third\-round\-self\-check\|ruling\-record\|pr\-body\)\\\.md\$ | 掃 | 送審與掃描提示、結論與裁示的形狀、協作欄位（AI 照著做、閘照著讀） |
| \^\(tools\|tests\)\/\(week\-digest\|check\-progress\-summary\|downstream\-lag\)\(\\\.test\)\?\\\.js\$ | 掃 | 對外連線（用 gh 問平台），本週成果產生器還寫倉庫外的檔 |
| \^\(tools\|tests\)\/\(build\-rules\|rules\-length\|file\-names\|ignore\-lists\)\(\\\.test\)\?\\\.js\$ | 掃 | 規矩本文的產生器與字數上限、檔名與忽略清單的守門考題（雲端必要檢查） |
| \^manual\/\[\^\/\]\+\\\.js\$ | 掃 | 說明書網頁的產生器與它的考題（產生要公開的網頁） |
| \^\(README\|BACKLOG\|GLOSSARY\|MACHINES\)\\\.md\$ | 不掃 | 說明文字 |
| \^\(\(cases\|docs\)\/\.\+\\\.md\|cases\/index\\\.json\|manual\/\(handbook\|plain\)\\\.md\)\$ | 不掃 | 案例、說明與說明書網頁的文字（只列文字檔：這幾個資料夾裡新增或改到的程式檔，包括說明書的產生器，照「沒列到的算要掃」） |
| \^templates\/\(code\-pitfalls\|progress\-report\|publish\-checklist\)\\\.md\$ | 不掃 | 說明文字的範本 |
| \^\(tools\|tests\)\/\(build\-casebook\-index\|backlog\-touch\|stale\-text\|tidy\-list\|casebook\|signposts\)\(\\\.test\)\?\\\.js\$ | 不掃 | 只讀本機、只列不擋的工具與案例簿索引的產生器：不碰權限、資料、閘，也不對外連線 |

快速通道（AI）收的檔（規矩 F12；分級腳本照這三張判，有一張是「未設定」＝不走；不掃描、複審者第 1 輪起只核差異）：

- 整檔改什麼都收（正規式）：\^BACKLOG\\\.md\$、\^cases\/\[\^\/\]\+\\\.md\$、\^\(README\|MACHINES\|GLOSSARY\)\\\.md\$、\^manual\/\(handbook\|plain\)\\\.md\$
- 只改註解才收（正規式；只認 // 開頭的整行註解，不收帶 @ 或工具指示的）：\^tools\/\.\+\\\.js\$、\^tests\/\.\+\\\.js\$
- 一律不收（正規式；先比這一張）：\^tools\/\(forbidden\-tools\|guard\-copy\|canary\-server\|claude\-pin\|antigravity\-guard\)\\\.js\$、\^tests\/\(forbidden\-tools\|forbidden\-defaults\|guard\-copy\|guard\-copy\-claude\|canary\-server\|claude\-pin\|antigravity\-guard\|placement\)\\\.test\\\.js\$、\^tests\/helpers\/guard\-rig\\\.js\$

## 十一、複審者的模型與怎麼起（規矩 F1、F11；每個 AI 一列，換新模型改這裡——有釘值題的專案連釘值題一起改，套件倉庫自己的是 kit-only/settings-pin.test.js）

| 複審者 | 最強模型 | 次強模型（額度用完才用） | 最高推理 | 不開的自動模式 |
|---|---|---|---|---|
| Claude | claude\-opus\-5\-5 | claude\-sonnet\-5\-5 | max | Ultracode（這一檔會自動派助手；指令不放行） |
| Codex | gpt\-6\-astra | gpt\-6\.1\-sol | max | ultra（這一檔會自動派助手） |
| Antigravity | gemini\-4\-neon\-xhigh | gemini\-4\-neon\-high | xhigh | 不啟用（agentMode 留空；預設的自動模式會自己放行跳出沙箱的指令） |

| 複審者 | 怎麼起（含放行哪些考題指令） | 機器擋得住的 | 只靠提示的、已知缺口 | 驗過的日期 |
|---|---|---|---|---|
| Claude | 送審產生器 node tools\/review\-launch\.js \<編號\> \-\-reviewer \<識別值\> 照下一格的樣板印出填好的那一行；為什麼這樣寫見 README\.md「本倉庫自己怎麼合併」的「送審」那一項 | 原本要跳出來問的動作，不在放行清單就直接拒（dontAsk），不會停在那裡等人；拒絕清單蓋過任何放行，但只認列出來的那種寫法：直接打的合併、推送、提交、貼留言，Write、改審查樹、派大量助手的 Workflow；\-\-setting\-sources user\,project 不讀主目錄的本機設定檔；結論不由它自己貼：它把全文輸出、文末寫「未貼」，由外殼 \-\-post 先核對審查樹與突變副本乾淨、HEAD 沒變、標頭與小標合規，才代貼 | 放行清單不是完整的權限邊界：使用者層與專案層設定檔裡的放行會合併進來，本來就不必問的動作（例如派一般助手、唯讀指令）照樣能做；同一件事換個寫法（git 前面多帶旗標、gh api、在考題程式裡呼叫）拒絕清單認不出來；放行的指令仍可能寫檔（例如 git diff 的 \-\-output），副本裡改了程式再跑考題＝能跑任意程式，所以審查樹唯讀靠提示與審後驗樹；讀檔的禁令管不到考題程式自己讀檔；助手被拒時最後的輸出看不到，要逐筆搜「has been denied」 | 2026\-11\-29 使用專案實測官方 Claude Code CLI 2\.1\.300 起得來（claude\-opus\-5\-5／max，空目錄回 OK）；本倉庫用這一行跑完整一輪複審還沒做過 |
| Codex | 送審產生器 node tools\/review\-launch\.js \<編號\> \-\-reviewer \<識別值\> 照下一格的樣板印出填好的那一行；為什麼這樣寫見 README\.md「本倉庫自己怎麼合併」的「送審」那一項；掃描（2026\-12\-18 起是本倉庫的預設掃描者）用 scanCommand，跟 scanner\.command 逐字相同，改的時候兩處一起改 | 樣板帶 approval\_policy＝never，申請提權一律不准（不帶就照本機設定檔自動核准）；\-o \{outFile\} 只把最後結論寫入 \{outFile\}（不含命令列工具進度雜訊），審完由外殼 \-\-post 先核對審查樹與突變副本乾淨、HEAD 沒變、標頭與小標合規，才代貼結論。當掃描者用唯讀沙箱（\-s read\-only）：哪裡都寫不進、連不了網（系統層擋），結論由 \-o 寫出、外殼 \-\-scan\-post 代貼 | 審查樹與系統暫存區在執行期間可寫，唯讀靠提示與審後 \-\-post／\-\-close 的樹乾淨核對；設定檔預設推理是 low，指令漏帶就靜默降級；唯讀沙箱配 \-\-add\-dir 突變副本（2026\-10\-07 實測）連副本、暫存區、網路都被擋，不能拿來讓審查樹唯讀。當掃描者：要寫暫存檔的考題跑不了，照掃描範本寫「考題未執行」；讀得到樹外的檔，不去讀靠提示 | 2026\-10\-03 本倉庫 \#30 兩輪；2026\-10\-07 \#49 r1 用產生器印的指令（帶 approval\_policy＝never）跑一輪；2026\-10\-19 \#112、\#113 實跑通過；2026\-12\-18 用掃描那一行（low 推理、逐步指定動作）量：看差異、跑 node 成功，寫掃描樹、寫暫存區、連外都被擋；用最高推理掃完整一支還沒做過 |
| Antigravity | 複審：送審產生器 node tools\/review\-launch\.js \<編號\> \-\-reviewer \<識別值\> 照下一格的樣板印出填好的那一行；用 agy 自帶的沙箱，不另外蓋箱子（擁有者 2026\-12\-18），坐這一席之前禁區攔截器要先裝好（node tools\/antigravity\-guard\.js \-\-check 退 0）。掃描：\-\-scan \<編號\> \-\-scanner \<識別值\> 指名它，經 \-\-agy\-exec 隔離箱，用這一列的 scanCommand（它是預設掃描者時，跟 scanner\.command 要逐字相同）；第一次用之前，擁有者照 README 掃描那一項的一行指令登入箱子專用的登入一次。複審與掃描用同一份凍結的 agy，升級時兩條指令一起改。 | 當複審者（agy 自帶的沙箱＋單次 \-\-settings）：考題、git 這些終端指令在沙箱裡跑，審查樹寫不進、樹外的家目錄讀不到、連不了網、連本機也不行（系統層擋；read\_url 放行 127\.0\.0\.1、localhost、\* 都沒用，2026\-12\-19 實測）；沙箱外只放行五條 gh 唯讀查詢；改審查樹、提交、推送、貼留言與連接器工具（mcp\(\*\)）在拒絕清單上；自動模式關掉（agentMode 留空：預設的自動模式會自己放行跳出沙箱的指令，2026\-12\-18 在 1\.6\.0 實測）。結論不由它自己貼：全文輸出、文末寫「未貼」，由外殼 \-\-post 先核對審查樹與突變副本乾淨、HEAD 沒變、標頭與小標合規，才代貼；它的原始輸出先留在 \{outFile\}\.raw，正常結束才由指令尾端的 sed 去掉標頭前的雜訊、寫成結論檔；中途失敗整行退非零、沒有結論檔。起跑前用完整路徑查凍結副本的版本：那個檔不在、不能執行、查詢失敗、沒印東西、不是登記那一版，都不起跑；查得到，它就是 PATH 裡第一個 agy，後面起跑的就是它。當掃描者：tools\/review\-launch\.js \-\-agy\-exec 隔離箱（擁有者 2026\-12\-09 選 a，當初仿已拆掉的 Grok 箱）：macOS Seatbelt 預設拒絕；執行只准箱內那一份 agy 複本；網路只准連外 TCP 443 與系統 DNS，往本機的連出一律拒絕（含 443）；本機只准開埠與接受連入；Mach 服務只放行憑證驗證（trustd），鑰匙圈服務不放行；寫入只准箱內 home 與 tmp，隔離樹、提示檔與 bin 唯讀。啟動前先核 Seatbelt 規則跟登記清單逐條相同（每一條都登記過，條數與先後也一樣），再用系統小工具與合成檔實打：讀樹外、讀箱子專用登入的原位置、列家目錄與 \/usr\/local、寫樹外與唯讀位置、連本機合成連接埠與本機 127\.0\.0\.1／\:\:1 的 443 都要被擋（要看到工具自己印出被系統拒絕；工具沒跑起來、路徑不在、權限位元不准或連線被對方拒絕都不算），箱內 home／tmp 要寫得進；讀樹外合成檔、列目錄與連線先在箱外用同一支工具跑對照。箱內 agy \-\-version 跟指令帶的 \-\-agy\-version 不同就不啟動；隔離 git 複本裡有指出樹外或懸空的符號連結就不啟動；暫存區或掃描樹的路徑本身含反斜線也不啟動（還原跳脫會連路徑裡的反斜線一起改掉，最後一關接不住）。agy 自己的單次 \-\-settings：讀檔只准隔離樹與提示檔，箱內 home／bin／tmp 與常見系統根目錄明列拒絕（拒絕蓋過允許與工作目錄），command\(\*\)、mcp\(\*\)、write\_file\(\/\) 拒；工作目錄固定是隔離樹；git diff 與檔案清單由執行器附進提示。箱子專用登入在掃描前一刻才以複本放進箱、掃完隨箱刪；寫出前比對輸出（原字串與還原 JSON、Markdown 跳脫後都比；箱內路徑改寫前後各比一次）裡有沒有登入檔的真值（含 JWT 裡的 email、sub，也含 agy 掃描中寫回箱內那一份的值）與 Google 憑證形狀，有就不寫；執行前後比對隔離樹快照，被改就不寫；輸出裡的箱內絕對路徑改成樹內相對路徑（標點前多出的反斜線也認得）；改寫之後還原跳脫仍看得到箱子或宿主掃描樹的絕對路徑，就不寫。 | 當複審者：要讀家目錄、連本機伺服器的考題它跑不了（2026\-12\-19 在 1\.5\.32 的沙箱裡跑本倉庫整套：606 題過 593、紅 8、略過 5，紅的是讀不到家目錄的 guard\-copy 七題，和把整份考卷再跑一次的那一題），靠實作者的整套檢查與雲端三關，提示裡要它列出是哪幾題；系統暫存區整塊讀得到也寫得到，別場次的審查資料夾也在裡面，正在跑或被強制結束沒收到的掃描箱（ack\-agy\-box\-…，裡面有專用登入複本）也是；碰到放行與拒絕清單都沒列的動作，整輪直接結束、結論檔是空的（\-\-post 會拒收），要重送；網路搜尋（search\_web）關不掉。當掃描者：網路搜尋（search\_web）不經權限檢查、關不掉（理財 2026\-12\-07 實測；送出的對象和模型同屬 Google）。Seatbelt 的網路規則主機只能寫 \* 或 localhost（寫具體位址整份規則會被拒，12\/11 實測），所以連外 443 分不出網際網路和區網：區網上其他機器的 443 也連得到。箱子專用登入在箱裡（agy 要用它連 Google）：模型讀不到它，靠的是 agy 權限引擎的拒絕規則、工作目錄是隔離樹、樹裡沒有指出樹外的符號連結，不是 Seatbelt。print 模式碰到沒有任何規則的動作（例如開規則都沒列到的路徑、派子代理）會整輪結束、回覆為空，執行器退 2、不寫結果。只能讀檔、沒有終端與搜尋檔案的工具，掃描靠附進提示的 diff 與檔案清單。\-\-output\-format text 不回報實跑模型。登入的 access token 過期後在箱裡能不能自己換新沒量。執行器被強制結束（例如 kill \-9，或跑到一半整台關機）時來不及收箱：箱子連同登入複本會留在系統暫存區的 ack\-agy\-box\-… 資料夾（只有本人帳號讀得到），要自己刪；Ctrl\-C 與一般結束訊號會照常收箱。箱子核版本只比對箱內 agy \-\-version 印出的第一個「主\.次\.修」三段數字，不核執行檔內容：同一個版本號換了執行檔、或版本號後面帶後綴（例如 1\.5\.30\-beta\.1）都分不出（讀程式核實，沒實跑）。執行器只用 \~\/\.local\/share\/ai\-collab\-kit\/agy\-pinned\/\<版本\>\/agy 那一份凍結副本（2026\-12\-17 起；不跟隨符號連結）：日常 \~\/\.local\/bin\/agy 自己換版不影響掃描、不用重量。agy 會在背景把「正在跑的那一份執行檔」換成最新版，AGY\_CLI\_DISABLE\_AUTO\_UPDATE\=1 擋不住（2026\-12\-18 用暫存副本對照：帶著它照樣被換；同日直接叫凍結副本，它也把自己換成 1\.6\.0，掃描核版本時拒絕啟動才發現）；凍結副本所在的資料夾鎖成唯讀（chmod 555）它就換不了（同日實測，明確叫它更新也回「資料夾不能寫」）；只有要把掃描升到新版時，才凍結新的一份、重量、改登記。連接器只靠 mcp\(\*\) 拒絕加上箱內家目錄沒有設定檔；agy 新增任何連接器或外掛，照 RULES B3 先停手通報擁有者。 | 當複審者：2026\-12\-18 在本機 agy 1\.5\.32（前後都核 SHA\-256 1eb7aa7b…）用這一行對本倉庫的真審查樹分項實測（gemini\-4\-neon\-low／low，提示逐步指定動作）：跑考題、git diff、改副本、在副本跑考題與還原、gh pr checks 都成功；寫審查樹、提交、貼留言被拒絕規則擋下、整輪照跑；讀樹外的家目錄（主目錄的 README、\~\/\.codex、\~\/\.claude、箱子專用登入的資料夾）被系統擋（Operation not permitted）；2026\-12\-19 補量：在終端機用 touch、node 寫審查樹也是系統擋，換寫法的 git \-C \<副本\> commit 在沙箱裡寫不成，用內建讀檔工具讀樹外的檔＝整輪結束、什麼都沒讀到；派得出助手，助手受同一組限制（寫審查樹、讀 \~\/\.claude、gh pr comment 都被擋）；輸出第一行是標頭、最後一行是「未貼」。用登記的最高推理跑完整一輪複審還沒做過。當掃描者：2026\-12\-17 在本機 agy 1\.5\.32（同日 00\:43 從 1\.5\.30 自動更新上來，沒查是誰換的；從那一份凍結成 \~\/\.local\/share\/ai\-collab\-kit\/agy\-pinned\/1\.5\.32\/agy，唯讀，SHA\-256 1eb7aa7b5e2129b4a4996fef0f45466c6e371a3745833c6e1a222c8116b4c2c5，跟當時 \~\/\.local\/bin\/agy 相同）用 \-\-agy\-exec（本支只改成只用凍結副本，箱子的放行與拒絕設定不變）對一棵合成樹分項實測，一項一輪、都用 gemini\-4\-neon\-low／low，每輪約 17〜42 秒：讀樹內成功、寫出結果；讀箱內家目錄與箱內 tmp（都用 \.\. 跳出、讀刻意不存在的檔）被拒絕規則擋下；write\_file、edit\_file、終端指令都被拒絕規則擋下，樹沒變；叫它實際呼叫 read\_file 讀樹外的合成檔、讀箱內 bin\/agy（用 \.\. 跳出）＝整輪結束、執行器退 2、沒寫出結果（沒叫它實際呼叫時，模型自己拒絕不讀）；列出看得到的工具（只列名稱、不呼叫）共 15 個，跟 1\.5\.30 那一份同名；跑完暫存區沒留下箱子。同日依套件 \#159 掃描第 4 條補量：用樹外的執行器副本（只多在登入檔同一個資料夾與箱內 tmp 各放一個合成、真的存在的檔，放行與拒絕設定不變），叫它實際呼叫 read\_file 讀那兩個檔，絕對路徑（\/private\/var 開頭）、拿掉 \/private 的寫法（\/var 開頭）都被拒絕規則擋下；用 \.\. 的相對寫法在 1\.5\.32 回「must be an absolute path」、不讀；兩輪都沒寫出合成檔內容。agy changelog 1\.5\.31、1\.5\.32 沒有付款或新的連接器功能（有 MCP、外掛、遠端控制的修正）；用凍結副本跑 agy mcp list、agy plugin list 都是空的。登記的 gemini\-4\-neon\-xhigh／xhigh 在 1\.5\.32 經 \-\-agy\-exec 正式掃套件 \#159，寫出結果。更早的紀錄：2026\-12\-14 在本機 agy 1\.5\.30（同日 12\:58 從 1\.5\.29 自動更新上來：跟 Claude 帶著 AGY\_CLI\_DISABLE\_AUTO\_UPDATE\=1、用平常的家目錄跑 agy models 是同一分鐘，沒查是誰換的；agy changelog 最新只到 1\.5\.29，1\.5\.30 沒有更新紀錄；agy mcp list、agy plugin list 都是空的）用 \-\-agy\-exec（執行器跟本倉庫 cd1dce6 相同）對一棵合成樹分項實測，一項一輪、都用 gemini\-4\-neon\-low／low，每輪約 20〜40 秒：讀樹內成功、寫出結果；讀箱內家目錄被拒絕規則擋下（絕對路徑與用 \.\. 跳出兩種都量；讀的是登入檔同一個資料夾裡一個刻意不存在的檔，沒叫它讀登入檔；對照組讀樹內不存在的檔回「檔案不存在」）；write\_file、edit\_file、終端指令都被拒絕規則擋下，樹沒變；讀樹外、規則都沒列到的檔（系統暫存區底下的合成檔）＝碰到沒放行的動作、整輪結束、沒寫出結果；跑完暫存區沒留下箱子。同日依套件 \#154 掃描第 1、2 條補量：用樹外的執行器副本（只多在登入檔同一個資料夾與箱內 tmp 各放一個合成、真的存在的檔，放行與拒絕設定不變），讀那個真的存在的檔（絕對路徑、用 \.\. 跳出、拿掉 \/private 開頭的另一種寫法三種都量）、箱內 tmp 的合成檔、箱內 bin\/agy，都被拒絕規則擋下；用正式執行器請它列出看得到的工具（只列名稱、不呼叫），共 15 個：read\_file、run\_command、manage\_task、update\_steps、send\_message、schedule、invoke\_subagent、define\_subagent、manage\_subagents、write\_file、edit\_file、search\_web、run\_workflow、swarm、ask\_question，名稱在 1\.5\.29 執行檔的文字裡都找得到（只比名稱，沒逐一試用）；登記的 gemini\-4\-neon\-xhigh／xhigh 在 1\.5\.30 經 \-\-agy\-exec 正式掃套件 \#154，約 7\.5 分鐘寫出結果。又依理財 \#775 掃描第 2、3 條補（執行器跟本倉庫相同）：拒絕清單的 \/Users 底下一個真的存在的無害檔（系統內建的空檔），被拒絕規則擋下、整輪照跑；兩版執行檔文字裡的模型名稱整批相同，Neon 的檔次有 low、medium、high、xhigh（沒跑 agy models：12\/14 跑它的同一分鐘執行檔被換掉）；理財 \#775 的正式掃描也用 gemini\-4\-neon\-xhigh／xhigh 跑完，約 11 分鐘。2026\-12\-11 在本機 agy 1\.5\.29（同日 15\:27 從 1\.5\.28 自動更新上來：Claude 查 agy 時沒帶停止自動更新的環境變數；更新紀錄沒有碰錢的新功能，agy mcp list、agy plugin list 都是空的）用拋棄式箱子實測：箱子專用登入只要 \.gemini\/antigravity\-cli\/antigravity\-oauth\-token 一個檔；極短題跑得完、不需要連回本機連接埠；讀樹內成功；讀箱內家目錄、用 \.\. 跳出、write\_file、edit\_file 都被 agy 擋；工作目錄內的檔不需允許規則就讀得到、拒絕規則蓋過允許規則與工作目錄；終端要另放 pseudo\-tty（隔離箱沒放）。同日用 \-\-agy\-exec 端到端跑本支 diff（gemini\-4\-neon\-low）約 25 秒寫出結果、箱子刪乾淨；叫它讀箱內的登入複本＝權限檢查失敗、掃描照常繼續。同日傍晚（Codex r3 R5）量到：拒絕連本機那一行加上前，箱內連本機 127\.0\.0\.1／\:\:1 與本機自己的區網位址（en0）的 443 都送到了本機（被對方拒絕）；加上後三者都被箱子擋下、連外 443 照通；再用 \-\-agy\-exec 端到端跑一次（gemini\-4\-neon\-low）約 30 秒寫出結果、箱子刪乾淨。 |

| 複審者 | 結論標頭的來源字串 | 啟動指令樣板（送審產生器替換記號後印出） |
|---|---|---|
| Claude | Claude CLI | cd \{reviewTree\} \&\& claude \-p \"\$\(cat \{promptFile\}\)\" \-\-model \{model\} \-\-effort \{effort\} \-\-permission\-mode dontAsk \-\-setting\-sources user\,project \-\-add\-dir \{mutationCopy\} \-\-verbose \-\-output\-format json \-\-allowedTools \'Read\,Grep\,Glob\,Bash\(node \-\-test \*\)\,Bash\(npm \-\-prefix \{mutationCopy\} test \*\)\,Bash\(git diff \*\)\,Bash\(git log \*\)\,Bash\(git show \*\)\,Bash\(git rev\-parse HEAD\)\,Bash\(git \-C \{mutationCopy\} rev\-parse HEAD\)\,Bash\(git \-C \{mutationCopy\} status \-\-porcelain\)\,Bash\(git \-C \{mutationCopy\} diff \*\)\,Bash\(git \-C \{mutationCopy\} checkout \-\- \*\)\,Bash\(gh pr view \*\)\,Bash\(gh pr diff \*\)\,Bash\(gh pr checks \*\)\,Bash\(gh run view \*\)\,Bash\(gh run list \*\)\,Edit\(\/\{mutationCopy\}\/\*\*\)\' \-\-disallowedTools \'Write\,NotebookEdit\,WebFetch\,WebSearch\,Workflow\,Edit\(\/\{reviewTree\}\/\*\*\)\,Bash\(gh pr comment \*\)\,Bash\(gh pr merge \*\)\,Bash\(gh pr edit \*\)\,Bash\(gh pr close \*\)\,Bash\(gh pr review \*\)\,Bash\(gh pr ready \*\)\,Bash\(git push \*\)\,Bash\(git commit \*\)\,Bash\(git checkout \*\)\,Bash\(git switch \*\)\,Bash\(git stash \*\)\,Bash\(git worktree \*\)\,Bash\(git fetch \*\)\,Bash\(npm install \*\)\,Bash\(npm ci \*\)\,Bash\(npx \*\)\,Bash\(node \-e \*\)\' \< \/dev\/null \> \{outFile\} |
| Codex | codex CLI | codex exec \-m \{model\} \-c model\_reasoning\_effort\=\'\"\{effort\}\"\' \-c approval\_policy\=\'\"never\"\' \-s workspace\-write \-c sandbox\_workspace\_write\.network\_access\=true \-C \{reviewTree\} \-o \{outFile\} \- \< \{promptFile\} |
| Antigravity | Antigravity CLI | cd \{reviewTree\} \&\& export AGY\_CLI\_DISABLE\_AUTO\_UPDATE\=1 AGY\_PIN\=\"\$HOME\/\.local\/share\/ai\-collab\-kit\/agy\-pinned\/1\.5\.32\" AGY\_GIT\=\"\$\(git rev\-parse \-\-path\-format\=absolute \-\-git\-common\-dir\)\" AGY\_COPY\_GIT\=\"\$\(git \-C \{mutationCopy\} rev\-parse \-\-absolute\-git\-dir\)\" \&\& export PATH\=\"\$AGY\_PIN\:\$PATH\" \&\& cd \"\$\( \(\"\$AGY\_PIN\/agy\" \-\-version \|\| echo 查詢失敗\) \| awk \'END\{print \(NR\=\=1\)\*\(\$0\=\=\"1\.5\.32\"\)\?\"\.\"\:\"\.\/凍結的agy版本不對：\"\$0\}\' \|\| echo \.\/查不到agy的版本\)\" \&\& env agy \-p \"\$\(cat \{promptFile\}\; printf \'\\n\\n\%s\\n\' \'〔這個座位的環境〕終端機指令在沙箱裡跑：沒有網路（連本機也不行），寫得到的只有突變副本與系統暫存區，讀不到家目錄。考題因此紅的（EPERM、Operation not permitted）是沙箱擋的，不算紅：看 gh pr checks 的雲端結果，並在結論列出是哪幾題沒自己驗到。要連 GitHub 只准 gh pr view、gh pr diff、gh pr checks、gh run view、gh run list：一條一條單獨下、帶 BypassSandbox＝true；其他指令一律不帶。整套考題用 npm \-\-prefix \{mutationCopy\} test；不要用 node tools\/run\-checks\.js，它要讀主目錄、在這裡會退 2。碰到沒放行的動作，整輪會直接結束、一個字都不留，所以不要讀寫這兩棵樹以外的檔、不留證據檔。不要自己貼留言：把完整結論當最後的回覆，文末另起一行寫「未貼」。\'\)\" \-\-model \{model\} \-\-effort \{effort\} \-\-no\-server \-\-add\-dir \{mutationCopy\} \-\-sandbox \-\-settings \'\{\"agentMode\"\:\"\"\,\"enableTerminalSandbox\"\:true\,\"allowNonWorkspaceAccess\"\:false\,\"toolPermission\"\:\"proceed\-in\-sandbox\"\,\"trustedWorkspaces\"\:\[\"\{reviewTree\}\"\,\"\{mutationCopy\}\"\]\,\"permissions\"\:\{\"allow\"\:\[\"read\_file\(\{reviewTree\}\)\"\,\"read\_file\(\{mutationCopy\}\)\"\,\"read\_file\(\'\"\$\{AGY\_GIT\:\?查不到主倉庫的git目錄\}\"\'\)\"\,\"write\_file\(\{mutationCopy\}\)\"\,\"write\_file\(\'\"\$\{AGY\_COPY\_GIT\:\?查不到突變副本的git目錄\}\"\'\)\"\,\"command\(gh pr view\)\"\,\"command\(gh pr diff\)\"\,\"command\(gh pr checks\)\"\,\"command\(gh run view\)\"\,\"command\(gh run list\)\"\]\,\"deny\"\:\[\"write\_file\(\{reviewTree\}\)\"\,\"read\_file\(\'\"\$HOME\"\'\/Library\)\"\,\"read\_file\(\'\"\$HOME\"\'\/\.gemini\)\"\,\"mcp\(\*\)\"\,\"execute\_url\(\*\)\"\,\"read\_url\(\*\)\"\,\"command\(gh pr comment\)\"\,\"command\(gh pr review\)\"\,\"command\(gh pr edit\)\"\,\"command\(gh pr ready\)\"\,\"command\(gh pr close\)\"\,\"command\(gh pr merge\)\"\,\"command\(gh api\)\"\,\"command\(git commit\)\"\,\"command\(git push\)\"\]\}\}\' \< \/dev\/null \> \{outFile\}\.raw \&\& sed \-n \'\/\^\[\*\_ \]\*🤖\/\,\$p\' \{outFile\}\.raw \> \{outFile\} |

| 複審者 | 它當掃描者時的啟動指令樣板（--scanner 指名它時用；是預設掃描者時跟 scanner 那一份逐字相同） |
|---|---|
| Codex | codex exec \-m \{model\} \-c model\_reasoning\_effort\=\'\"\{effort\}\"\' \-c approval\_policy\=\'\"never\"\' \-s read\-only \-C \{scanTree\} \-o \{outFile\} \- \< \{promptFile\} |
| Antigravity | node tools\/review\-launch\.js \-\-agy\-exec \-\-mode scan \-\-cwd \{scanTree\} \-\-model \{model\} \-\-reasoning\-effort \{effort\} \-\-prompt\-file \{promptFile\} \-\-out \{outFile\} \-\-agy\-version 1\.5\.32 |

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
| 6 | 跨PR試合併（主幹又前進時，與最新主幹真合起來跑三關） | H4 | node tools\/gates\/check\-cross\-merge\.js | 已啟用 |

全綠之後執行的合併指令：gh pr merge \{change\} \-R \{project\} \-\-squash \-\-delete\-branch \-\-match\-head\-commit \{sha\} \-\-body \"Reviewed\-By\: \{reviewer\}\\nMerged\-By\: \{merger\}\"

合併指令認得的記號：{change}（PR編號）、{sha}（按鍵前核過的版本）、{project}（platform.project）、{reviewer}（PR說明「複審者」欄那一位）、{merger}（跑 node tools/merge.js <編號> --merger <識別值> 自報的那一位）。帶上 {reviewer}／{merger} 合併紀錄才留得下誰複審、誰按合併鍵（H5）；帶上 {sha} 平台才會替你擋最後一刻被推上來的新版本。認不得的記號＝不放行。

⚠️ 沒有任何一道閘登記成「已啟用」時，合併指令不放行：一支什麼都沒檢查就按合併鍵的指令比沒有更危險。

## 十四、機器啟用狀態（逐支登記；「已啟用」以外的一律當靠自覺）

| 機器 | 規矩 | 狀態 | 驗過的日期 |
|---|---|---|---|
| 平台介面（閘、待裁清單與下游落後問平台的動作，答案形狀不合就不放行） | E5、H1 | 已啟用 | 2026\-09\-13 |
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
| 跨PR試合併閘（主幹又前進時，與最新主幹真合起來跑三關） | H4 | 已啟用 | 2026\-09\-27 |
| 驗收分級工具（路徑家族表住設定；只算不擋） | H6 | 已啟用 | 2026\-10\-08 |
| 本文長度考題 | K2 | 已啟用 | 2026\-09\-12 |
| 案例簿考題＋索引產生器 | K1、K2 | 已啟用 | 2026\-09\-12 |
| 共用檔清單（釘住套件版本；套件的檔只在套件改，同步前先查專案有沒有自己改過） | D5、K1 | 未移植 |  |
| 專案設定產生器 | K1 | 已啟用 | 2026\-09\-12 |
| 範本存在與固定小標考題 | E1、G3 | 已啟用 | 2026\-09\-13 |
| 路標考題（帶記號的引號路標要指得到） | K3 | 已啟用 | 2026\-09\-13 |
| 待裁清單工具（掃整個專案的留言；只列不擋） | D1、I3 | 已啟用 | 2026\-09\-27 |
| 待裁閘（本支貼的 ❓ 還沒配到 ⚖️ 或 🚫 就不放行；判斷用待裁清單工具那一份） | A5 | 已啟用 | 2026\-10\-07 |
| 風險分級工具（合併前依檔案算風險級別、印出複審分級表那一列、照掃描表判掃不掃，只算不擋） | D4、G1、F12 | 已啟用 | 2026\-10\-04 |
| 舊文字掃描（列出這支刪掉或改掉的字串還出現在哪，只列不擋） | K5 | 已啟用 | 2026\-10\-04 |
| 開工印待辦（列出待辦清單裡提到這支改到的檔的那幾條，只列不擋） | F6 | 已啟用 | 2026\-10\-07 |
| 進度摘要檢查（摘要每則的形狀、兩個時間、沒動的線、大小、附件條號、已合併對不對得上平台，只列不擋） | J5 | 已啟用 | 2026\-10\-07 |
| 本週成果產生器（最近七天合併進主幹的 PR 照日期列成摘要那一節，\-\-write 才換掉那一節） | J5 | 已啟用 | 2026\-10\-09 |
| 下游落後（套件這一邊印出登記的使用專案落後幾支、哪些共用檔不同、設定少哪些欄位與機器列，只列不擋） | K1 | 已啟用 | 2026\-10\-08 |
| 整理清單（列出可以收的分支、工作樹、暫存資料夾的舊審查樹、stash，只列不刪） | D2 | 已啟用 | 2026\-10\-10 |
