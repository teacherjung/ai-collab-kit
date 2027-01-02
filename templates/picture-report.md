# 圖片回報的樣子（本文 J1）

什麼時候用、每一段寫什麼、怎麼傳，以 `templates/progress-report.md` 講圖片回報的那一條為準。這裡只放畫圖用的底稿與拍法。

## 怎麼用

1. 把下面整塊抄到倉庫外的暫存資料夾，存成一個網頁檔，再改字；不要直接改這一份。
2. 一個 `<section>` 就是一張圖。放不下就多開一個 `<section>`，不縮小字，也不改間隔。
3. 截圖：刪掉 `.shot` 裡編的畫面，換成 `<img src="截圖檔">`。只裁要看的那一塊，不改截圖的顏色；左右兩張裁一樣的範圍。
4. 框用 `<i>`，四個數字是它在那張截圖裡的位置（從左、從上、寬、高，都用百分比）：`new` 是橘框（新的地方），`later` 是綠色虛線框（他看過圖之後才改的地方）。
5. 一張一張拍，網址最後的 `#p1`、`#p2` 是第幾張：

   ```text
   <Chrome 的執行檔> --headless=new --hide-scrollbars --window-size=1280,800 --force-device-scale-factor=2 --screenshot=1.png 'file:///<暫存資料夾>/report.html#p1'
   ```

6. 拍出來最上面有紅條＝字被切掉、放不下，或截圖沒讀到。照紅條寫的修好再拍，不要傳出去。紅條看不出內容寫錯，圖還是要自己打開看過。

## 底稿（內容是編的）

```html
<!doctype html>
<html lang="zh-Hant"><meta charset="utf-8"><title>圖片回報</title>
<style>
*,*::before{box-sizing:border-box;margin:0;padding:0}
body{background:#2b2b2b;color:#d6d6d6;font:28px/1.5 "PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif}
section{position:relative;width:1280px;height:800px;padding:30px 52px 0;overflow:hidden;background:#2b2b2b}
body:has(section:target) section:not(:target){display:none}
h2{font-size:28px;font-weight:600;margin:28px 0 8px -14px}
h2:first-child{margin-top:0}
p{position:relative;padding-left:32px;margin-top:10px}
h2+p{margin-top:0}
p::before{content:"";position:absolute;left:6px;top:17px;width:9px;height:9px;border-radius:50%;background:#d6d6d6}
p.sub{padding-left:68px;margin-top:8px}
p.sub::before{left:42px;top:16px;width:10px;height:10px;background:none;border:1.5px solid #d6d6d6}
p.ask{padding-left:0}
p.opt{padding-left:42px;margin-top:8px}
p.ask::before,p.opt::before{display:none}
.opt+p:not(.opt){margin-top:24px}
.pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;margin:16px 0 22px 32px}
figcaption{margin-bottom:4px}
figure+figure figcaption{font-weight:600}
.shot{position:relative;min-height:120px;border:1.5px solid #000;background:#f9f4e7;color:#1d1a17}
.shot img{display:block;width:100%}
.shot i{position:absolute;border-radius:10px}
.new{border:4px solid #e0561b}
.later{border:4px dashed #3f8a37}
footer{position:absolute;left:52px;right:52px;bottom:14px;display:flex;justify-content:space-between;color:#b4b4b4}
.bad::after{content:attr(data-bad);position:absolute;inset:0 0 auto;padding:8px 52px;background:#c00;color:#fff}
</style>

<section>
  <h2>【目標】</h2>
  <p>定存快到期時，網頁會提醒你。</p>
  <h2>【達成了沒有】</h2>
  <p>做好了，已合併。</p>
  <h2>【有什麼改變】</h2>
  <p>[第一處] 總覽多一張「30 天內到期的定存」小卡。</p>
  <p class="sub">打開總覽就看得到，不用點進清單。</p>
  <div class="pair">
    <figure><figcaption>現在</figcaption><div class="shot">（合併前的截圖）</div></figure>
    <figure><figcaption>改成</figcaption><div class="shot">（做好的截圖）<i class="new" style="left:60%;top:10%;width:36%;height:80%"></i></div></figure>
  </div>
</section>

<section>
  <h2>【有什麼改變】（續）</h2>
  <p>[第二處] 點開那一筆，上面多一句到期提醒。</p>
  <p class="sub">綠框是你看過之後才改的。</p>
  <div class="pair">
    <figure><figcaption>你上次看的</figcaption><div class="shot">（上次給他看的圖）</div></figure>
    <figure><figcaption>做好的</figcaption><div class="shot">（做好的截圖）<i class="later" style="left:4%;top:45%;width:92%;height:45%"></i></div></figure>
  </div>
  <p>[第三處] 提醒每天早上重算一次。</p>
</section>

<section>
  <h2>【要你注意的】</h2>
  <p>第二處的提醒，字跟你上次看的不一樣（圖上綠框）。</p>
  <h2>【要你動手的】</h2>
  <p>先重開網頁，再到總覽看有沒有那張小卡。</p>
  <h2>【要你裁示的】</h2>
  <p class="ask">① 到期前幾天開始提醒？</p>
  <p class="opt">a）30 天，照現在這樣（建議）</p>
  <p class="opt">b）改成 14 天</p>
  <p>量到的：30 天內到期的有 2 筆，14 天內的有 1 筆。</p>
  <p>推論的：30 天比較來得及先想好要不要續存。</p>
</section>

<script>
// 補每張的編號與頁尾；放不下或截圖沒讀到就在最上面印紅條
document.querySelectorAll("section").forEach((s, i, all) => {
  s.id = `p${i + 1}`;
  s.insertAdjacentHTML("beforeend", `<footer><span>畫面裡都是假資料</span><span>${i + 1} / ${all.length}</span></footer>`);
});
if (location.hash) location.replace(location.hash);
addEventListener("load", () => document.querySelectorAll("section").forEach((s) => {
  if (!s.offsetParent) return;
  const foot = s.querySelector("footer");
  const low = Math.max(...[...s.children].filter((e) => e !== foot).map((e) => e.getBoundingClientRect().bottom));
  const bad = [];
  if (low > foot.getBoundingClientRect().top) bad.push("放不下，多開一張");
  if ([...s.querySelectorAll("p,h2,figcaption,.shot")].some((e) => e.scrollWidth > e.clientWidth + 1)) bad.push("有字或截圖超出去");
  if ([...s.querySelectorAll("img")].some((e) => !e.naturalWidth)) bad.push("截圖沒讀到");
  if (bad.length) { s.classList.add("bad"); s.dataset.bad = bad.join("；"); }
}));
</script>
</html>
```
