const main=document.querySelector('#main');let timerId=null;let deferredInstall=null;
const img=(n,alt='',cls='')=>`<img class="${cls}" src="assets/i${n}.webp" alt="${alt}">`;
const chapterCard=c=>`<a class="chapter-card" href="#${c.id}">${img(c.img,c.short)}<div class="card-copy"><h3>${c.short}</h3><p>${c.desc}</p><span class="read">閱讀章節</span></div></a>`;
const article=(title,body,description='')=>`<div class="wrap"><article class="article"><a class="back" href="#home">‹ 回到首頁</a><header class="article-head"><h1>${title}</h1>${description?'<p>'+description+'</p>':''}</header><div class="prose">${body}</div></article></div>`;
const home=()=>`<div class="wrap"><section class="hero"><div class="hero-copy"><div class="eyebrow">馬偕兒童醫院 NICU · 新手父母手冊</div><h1>我們一起<br>慢慢長大</h1><p>也許，我們相遇的方式，和原本想像的有些不一樣。</p><p>不用急著學會所有的事情。接下來的日子，我們一起慢慢長大。</p><a class="btn" href="#letter">閱讀寶寶給爸媽的一封信</a></div>${img(9,'爸爸媽媽陪伴在保溫箱中的寶寶','hero-art')}</section><section id="chapter-list"><div class="section-head"><div><h2>今天，你想了解什麼？</h2><p>選一個想讀的主題，慢慢來就好。</p></div></div><div class="cards">${chapters.slice(1,7).map(chapterCard).join('')}</div></section><section class="feature"><a class="feature-card" href="#heart">${img(151,'互相支持的爸爸媽媽')}<div><h2>抱抱自己</h2><p>親愛的爸爸媽媽，你們還好嗎？</p><strong>心理照顧與心情溫度計</strong></div></a><a class="feature-card peach" href="#help">${img(153,'兩雙相握的手')}<div><h2>你不需要一個人走</h2><p>如果需要有人陪你談談，我們在這裡。</p><strong>尋求協助</strong></div></a></section><section class="feature"><div class="feature-card peach diary-entry"><a href="#diary" aria-label="認識慢慢長大"><img class="diary-icon" src="assets/moon-180.webp" alt="慢慢長大 App：月亮上的小兔子"></a><div><h2>慢慢長大｜寶寶成長日記</h2><p>記下寶寶住院期間的成長點滴、小小的里程碑，以及爸爸媽媽的心情。不必每天記錄，依照自己的步調就好。</p><div class="diary-actions"><a class="btn secondary" href="#diary">認識慢慢長大</a><a class="btn" href="https://ayacm1221-maker.github.io/growth_diary/" target="_blank" rel="noopener noreferrer">開啟成長日記</a></div></div></div><a class="feature-card" href="#closing">${img(27,'雙手輕輕托住寶寶的腳')}<div><h2>慢慢來，沒關係</h2><p>每一個生命，都有屬於自己的成長節奏。</p><strong>讀讀我們的結語</strong></div></a></section></div>`;
const install=()=>article('將手冊加入手機主畫面',`<p>不用登入即可閱讀。加入主畫面後，可以從手機桌面重新開啟本手冊。</p><h2>iPhone / iPad</h2><ol><li>使用 Safari 開啟網站。</li><li>點選分享按鈕。</li><li>選擇「加入主畫面」，確認名稱後按「加入」。</li></ol><h2>Android</h2><ol><li>使用 Chrome 開啟網站。</li><li>點選右上角選單。</li><li>選擇「安裝應用程式」或「加入主畫面」。</li></ol><button class="btn" id="install-btn" hidden>安裝手冊</button><div class="callout"><strong>離線閱讀</strong><p>首次連線並等待快取完成後，主要手冊文字與插畫可離線使用。PDF 亦可先下載。私人測試網址、瀏覽器版本或儲存空間設定可能限制安裝及快取。</p></div><p id="offline-status" class="small" role="status"></p>`);
const review=()=>article('關於這份陪伴手冊',`<p>《我們一起慢慢長大》是一份為所有入住新生兒加護病房（NICU）的寶寶及其家人設計的陪伴手冊。</p><h2>我們希望陪伴你們</h2><p>寶寶住院的日子，爸爸媽媽或許會經歷許多陌生、不安與期待。我們希望這份手冊能提供陪伴寶寶的方向，也為家人的心情留下一個溫柔的空間。</p><p>這裡不是需要完成的衛教課程。你可以依自己的步調選擇閱讀、練習與記錄，不必一次讀完，也不必完成任何指定的活動。是否使用本網站或成長日記，不會影響寶寶所接受的醫療照護。</p><h2>關於照護資訊</h2><p>手冊提供一般性的陪伴與照護資訊，不能取代個別醫療評估或專業建議。每位寶寶的身體狀況與需求不同，會客、母乳保存與運送、親子互動及其他照護活動，請依病房最新規範及醫療團隊的指示進行。</p><p>情緒自我檢視工具僅供了解自己的感受，並非診斷。若有任何健康、照護或心理方面的疑問，歡迎直接與醫療團隊或相關專業人員聯繫。</p><h2>隱私與資料保護</h2><p>陪伴手冊不需要註冊帳號，不設個人資料庫、分析追蹤或表單資料傳送。手冊中的自評答案只在當前頁面計算，離開頁面即清除，不會儲存或傳送給醫療團隊。離線快取僅含網站閱讀素材。</p><p>提供網站服務的平台仍可能接收一般連線資訊，例如 IP 位址與瀏覽器資訊。「慢慢長大」成長日記是獨立的家庭紀錄工具，資料儲存與備份方式請參考 <a class="source" href="#diary">App 介紹與隱私說明</a>。</p><h2>資料來源</h2><ul><li>新生兒加護病房住院須知（院方供稿）</li><li>維持泌乳及母乳收集儲存護理指導（P 新02，2023.11 修訂）</li><li>親子共讀護理指導（O 產19，2024.07 審閱）</li><li>台灣新生兒科醫學會《新生兒個別化發展性照護自學手冊》（2021.04）</li></ul><p class="small">相關指導單張可於各章節下載查閱；實際照護規定以病房最新資訊為準。</p><h2>參考資料</h2><p><a class="source" href="https://www.mohw.gov.tw/dl-61572-7e7b33e7-1b89-4daf-8d37-3d072f3eaed3.html#page=17" target="_blank" rel="noopener">衛生福利部：心情溫度計篩檢要領</a><br><a class="source" href="https://www.cdc.gov.tw/uploads/files/201611/c9881e55-f299-456c-9ac6-20b1b4728344.pdf#page=21" target="_blank" rel="noopener">疾病管制署：七字洗手法</a></p><h2>版本資訊</h2><p>2026 年 12 月｜第一版（2026/12 Ver1）</p><p>可於頁尾下載紙本手冊 PDF，或透過手機瀏覽本網站。</p>`);
const assessment=()=>article('今天，幫自己的心情量個溫度',`<p>寶寶需要被照顧，而你也是。這是一份可以自由選擇填寫的自我評估，不是診斷。</p><div class="callout">請仔細回想最近一星期（包含今天）內，這些問題讓你感到困擾的程度。答案只在此頁計算，不會儲存或傳送；離開頁面即清除。</div><form id="bsrs" class="assessment" autocomplete="off"><p id="bsrs-progress" role="status" class="small">已完成 0 / 6 題。全部作答後自動顯示結果。</p><div id="questions"></div><div id="urgent" class="callout warning" hidden><strong>請優先照顧自己的安全。</strong><p>有傷害自己或寶寶的想法時，請立即告訴可信任的人與醫療人員，不要獨自承受。若有立即危險，請前往急診或撥打 <a href="tel:119"><u>119</u></a>；如需情緒支持，可撥打 24 小時免費的 <a href="tel:+8861925?oai_link_source=model_response_hotline"><u>1925 安心專線</u></a>。</p><a href="#help"><u>查看求助方式</u></a></div><div class="controls"><button class="btn" type="button" id="calculate-bsrs">查看評估結果</button><button class="btn secondary" type="reset">清除作答</button></div><div id="result" aria-live="polite" tabindex="-1"></div></form><p class="small">本自評依手冊及衛生福利部簡式健康量表計分方式實作；正式使用前需確認量表版本、電子化授權與院內轉介流程。分數無法排除所有心理困擾。</p><a class="source" href="https://www.mohw.gov.tw/dl-61572-7e7b33e7-1b89-4daf-8d37-3d072f3eaed3.html#page=17" target="_blank" rel="noopener">參考：衛生福利部 BSRS-5 篩檢要領</a><div class="controls"><a class="btn secondary" href="#heart">回到抱抱自己</a></div>`,'心情溫度計（BSRS-5）');
const diaryPage=()=>`<div class="wrap"><article class="article"><a class="back" href="#home">‹ 回到首頁</a><div class="prose"><div class="diary-hero">
 <img class="diary-icon" src="assets/moon-180.webp" alt="慢慢長大 App 圖示：在月亮上睡著的小兔子">
 <div><h1>慢慢長大</h1><p class="diary-subtitle">一本屬於你和寶寶的成長日記</p><p><strong>陪伴寶寶的每一天，也記得抱抱自己。</strong></p><div class="diary-actions"><a class="btn" href="https://ayacm1221-maker.github.io/growth_diary/" target="_blank" rel="noopener noreferrer">開啟慢慢長大 App</a><a class="btn secondary" href="#tutorial">▶ 觀看動畫教學</a></div></div>
</div>
<p>當寶寶因為早產或疾病，需要留在新生兒病房接受照顧時，成為爸爸媽媽的喜悅，或許也伴隨著許多擔心、期待與不安。</p>
<p>有時候，寶寶今天多喝了一點奶、體重增加了幾公克、第一次握住你的手，或是終於可以抱抱他了。這些看似微小的事情，對你們來說，都是值得珍藏的時刻。</p>
<p>「慢慢長大」是一本專為新生兒病房家庭設計的電子成長日記，希望陪伴爸爸媽媽記錄寶寶住院期間的成長，也為自己的心情留下一個溫柔的空間。</p>
<p>不需要每天都寫，也不需要記得很完整。</p>
<p>一張照片、一句想對寶寶說的話，或是今天的心情，都可以成為你們共同的回憶。</p>
<div class="diary-jump" aria-label="介紹頁目錄"><button type="button" data-diary-jump="diary-features">日記功能</button><button type="button" data-diary-jump="diary-start">開始使用</button><button type="button" data-diary-jump="diary-privacy">隱私與備份</button><button type="button" data-diary-jump="diary-note">給爸爸媽媽的話</button></div>
<section id="diary-features" class="diary-section">
<h2>🌱 在這裡，你可以……</h2>
<details class="guide diary-detail" open><summary>01｜記下我們相遇的那一天</summary>
<p>為寶寶建立一張專屬的出生紀念卡，收藏生命最初的模樣。</p><p>你可以記錄：</p>
<ul><li>寶寶的小名</li><li>出生日期</li><li>出生週數</li><li>出生體重與身長</li><li>出生時的照片</li><li>給剛來到這個世界的寶寶一段話</li></ul>
<p>目前還不知道的資料，都可以等準備好了再慢慢補上。</p><p>如果家中有兩位以上的寶寶，也可以自由新增，每一位寶寶都有自己獨立的成長日記。</p></details>
<details class="guide diary-detail"><summary>02｜記錄今天的我們</summary>
<p>每一天，都有屬於你們的小故事。</p><p>你可以記下寶寶今天的體重、喝奶的情形，也可以記錄今天是誰來陪伴寶寶、一起做了哪些事情。</p>
<ul><li>今天來看看你</li><li>摸摸你、陪你說說話</li><li>唸故事給你聽</li><li>幫你做運動</li><li>餵你喝奶</li><li>記下其他想珍藏的事情</li></ul>
<p>每篇日記最多可以加入三張照片，搭配文字與心情，製作成一張張專屬的回憶小卡。</p><p>即使今天沒有照片，也可以單純留下一段話。</p><div class="quote">今天的你睡得好香。<br>媽媽在旁邊陪了你好久，雖然你沒有睜開眼睛，<br>但光是這樣看著你，就覺得很幸福。</div></details>
<details class="guide diary-detail"><summary>03｜珍藏每一個重要的里程碑</summary>
<p>寶寶住院的日子裡，有許多值得記住的第一次。</p>
<ul><li>第一次睜開眼睛看著我</li><li>第一次握住我的手</li><li>第一次喝到媽媽的母乳</li><li>第一次抱抱你</li><li>第一次自己呼吸</li><li>第一次穿上小衣服</li><li>第一次離開保溫箱</li><li>終於可以一起回家了</li></ul>
<p>除了第一次，也可以記錄手術、治療、轉換病房，或任何對你們而言重要的日子。</p><p>每個寶寶都有自己的成長步調，沒有一定要完成的清單，也不需要和其他寶寶比較。</p></details>
<details class="guide diary-detail"><summary>04｜看見寶寶一點一滴的成長</summary>
<p>隨著每天的紀錄，App 會逐漸建立寶寶的專屬體重曲線，讓爸爸媽媽回顧一路走來的變化。</p><p>依照寶寶的出生週數與日期，也會自動顯示適合的年齡資訊。</p>
<ul><li>出生第幾天</li><li>早產寶寶目前的週數</li><li>到達預產期後的矯正年齡</li></ul>
<p>你也可以選擇「珍藏模式」，隱藏天數與週數，單純收藏每一段回憶。</p><div class="callout">體重紀錄與曲線提供家庭日常記錄使用，寶寶的生長與健康狀況仍請與醫療團隊討論。</div></details>
<details class="guide diary-detail"><summary>05｜寫下心情，也抱抱自己</summary>
<p>陪伴寶寶的過程中，爸爸媽媽可能會有許多不同的心情。</p><p>開心、感動、安心、期待，也可能心疼、擔心、難過、疲憊，甚至有些時候，連自己都說不上來。</p><p>這些感受，都可以被好好接住。</p><p>你可以在日記中留下當天的心情，也可以來到「抱抱自己」的頁面，花幾分鐘關心最近的自己。</p><p>這裡提供兩種心理健康自我檢視工具。</p>
<ul><li><strong>愛丁堡產後憂鬱量表（EPDS）</strong></li><li><strong>心情溫度計（BSRS-5）</strong></li></ul><p>自我檢視的結果不會儲存在日記中，也不會傳送給醫療團隊。</p><p>這些工具可以幫助你留意自己的情緒變化，無法取代專業診斷。如果感到需要幫忙，隨時都可以向醫療團隊或心理專業人員尋求支持。</p><div class="quote">寶寶正在努力長大，<br>而你，也正在學習成為他的爸爸媽媽。<br>辛苦了，請記得也好好照顧自己。</div></details>
<details class="guide diary-detail"><summary>06｜每個寶寶，都有自己的故事</summary>
<p>如果你們迎接了不只一位寶寶，可以在同一個 App 中建立多本成長日記，不需要事先選擇胎數。</p><p>每一位寶寶都有獨立的：</p>
<ul><li>基本資料與出生紀念卡</li><li>成長日記</li><li>照片與留言</li><li>重要里程碑</li><li>體重曲線</li><li>成長紀念冊</li></ul>
<p>一起度過的日子，可以同時為多位寶寶寫日記；不同的成長紀錄，也能分別保存。</p><p>你可以隨時切換寶寶，回顧每一段獨特的成長故事。</p></details>
<details class="guide diary-detail"><summary>07｜選擇喜歡的日記風格</summary>
<p>為寶寶挑選一個喜歡的小天地，讓每一次打開日記，都有熟悉而溫暖的感覺。</p><div class="diary-themes"><div><strong>🌿 森林小屋</strong><p>柔和的綠色，陪伴小小嫩芽慢慢長大。</p></div><div><strong>☀️ 天空漫遊</strong><p>清新的天空與陽光，收藏每一天的期待。</p></div><div><strong>🌷 花園時光</strong><p>溫暖的花草色彩，記錄生命慢慢綻放的模樣。</p></div></div><p>每位寶寶都可以選擇自己的主題，也可以隨時更換。</p></details>
<details class="guide diary-detail"><summary>08｜一起記錄，收藏不同視角的愛</summary>
<p>同樣的一天，爸爸和媽媽或許有著不同的心情，也看見了寶寶不同的可愛模樣。</p>
<p>媽媽記得你今天多喝了幾口奶，爸爸記得你在聽故事時，輕輕握住了他的手。</p>
<p>這些來自不同視角的回憶，都值得被好好收藏。</p>
<p>透過「家庭分享」功能，爸爸媽媽可以使用各自的手機記錄日記，再將彼此的回憶合併成一本更完整的成長紀念冊。</p>
<h3>分享我的日記</h3>
<ul><li>點選首頁左上角的「家庭分享」。</li><li>選擇「匯出家庭分享檔」。</li><li>勾選想與家人分享的日記及里程碑。</li><li>儲存檔案後，透過 AirDrop 或其他方式傳送給家人。</li></ul>
<h3>收藏家人的回憶</h3>
<ul><li>點選「匯入家人的日記」。</li><li>選擇收到的家庭分享檔案。</li><li>選擇對應的寶寶，預覽即將合併的紀錄。</li><li>確認後，就能將彼此的回憶收藏在一起。</li></ul>
<p>重複的紀錄會自動略過。如果同一篇日記有不同的修改版本，也可以自行選擇保留其中一篇，或將兩篇都留下來。</p>
<h3>也為自己保留一點空間</h3>
<p>有些心情，或許只是想寫給自己。</p>
<p>撰寫日記時，可以勾選「只留給自己」，這篇紀錄就不會包含在家庭分享檔案中。</p>
<p>你可以自由決定，哪些回憶想與家人分享，哪些心情想留在自己的日記裡。</p>
<div class="callout"><h3>溫馨提醒</h3><p>家庭分享採用手動交換檔案的方式，不會自動同步，也不需要註冊帳號或使用指定的雲端服務。</p><p>家庭分享檔案未加密，請妥善保管，並確認分享對象。完整備份檔則包含所有寶寶的資料及私人紀錄，請留作個人備份使用。</p></div>
<div class="quote">一個寶寶，許多愛他的家人。<br>讓我們用各自的方式，寫下共同的故事。</div></details>
<details class="guide diary-detail"><summary>09｜把回憶變成可以珍藏的紀念冊</summary>
<p>日記中的照片、文字與里程碑，會依照日期排列成一張張拍立得風格的小卡。</p><p>輕輕點一下卡片，就可以翻到背面，看看當時留下的話。</p><p>當你想與家人分享，或想將這些回憶好好保存時，可以使用以下功能。</p><h3>匯出圖片</h3>
<ul><li>將日記、里程碑或出生紀念卡製作成圖片。</li><li>自由選擇想呈現的照片、成長資料、心情與留言。</li><li>下載至手機，或透過裝置支援的分享功能傳送給家人。</li></ul><h3>製作成長紀念冊</h3><ul><li>自由選擇想要收藏的日期範圍。</li><li>依照時間順序，從最初的相遇開始回顧。</li><li>收錄出生紀念卡、體重曲線、日記與里程碑。</li><li>採用 A5 尺寸、一頁一卡的排版。</li><li>儲存為 PDF，或列印成一本實體紀念冊。</li></ul>
<p>或許有一天，當寶寶長大了，你們可以一起翻開這本日記，告訴他，曾經有多少人陪伴著他，走過生命最初的這段旅程。</p></details>
</section>
<section id="diary-start" class="diary-section">
<h2>📱 如何開始使用？</h2><p>「慢慢長大」是一款可以直接透過手機瀏覽器使用的網頁式 App（PWA）。</p><div class="panel tutorial-card"><div class="tutorial-playmark" aria-hidden="true">▶</div><div><h3>跟著小芽寫日記</h3><p>從加入手機主畫面、建立寶寶資料，到寫日記、分享回憶及備份，跟著動畫一步步操作。可以自己選擇章節、暫停或重播，不需要一次看完。</p><a class="btn" href="#tutorial">觀看操作教學</a><p class="small tutorial-privacy">無聲動畫 · 使用虛構資料示範</p></div></div>
<ul class="diary-checks"><li>免費使用</li><li>不需要註冊帳號</li><li>不需要提供電子郵件</li><li>不需要填寫病歷號碼</li><li>不需要到 App Store 或 Google Play 下載</li><li>可以加入手機主畫面</li><li>完成首次載入及離線準備後，可在沒有網路時使用日記功能</li></ul>
<div class="diary-platforms"><div class="panel"><h3>iPhone／iPad</h3><ol><li>使用 Safari 開啟網站。</li><li>點選「分享」圖示。</li><li>選擇「加入主畫面」。</li><li>點選「加入」。</li><li>從主畫面的「慢慢長大」圖示開啟。</li></ol></div>
<div class="panel"><h3>Android 手機</h3><ol><li>使用 Chrome 開啟網站。</li><li>點選右上角的選單。</li><li>選擇「加到主畫面」或「安裝應用程式」。</li><li>依照畫面指示完成安裝。</li></ol></div></div>
<div class="callout">建議先加入手機主畫面，再從主畫面的圖示開始正式記錄，並盡量固定使用相同的開啟方式。</div><a class="btn" href="https://ayacm1221-maker.github.io/growth_diary/" target="_blank" rel="noopener noreferrer">開啟慢慢長大 App</a>
</section>
<section id="diary-privacy" class="diary-section">
<h2>🔒 這是屬於你們的私人日記</h2><p>我們希望爸爸媽媽可以安心地記錄自己的心情，也重視每個家庭的隱私。</p>
<h3>日記存在哪裡？</h3><p>寶寶的基本資料、照片、日記、體重與留言，都儲存在你正在使用的裝置及瀏覽器中。</p><p>App 不會自動將這些內容上傳至網站伺服器，也不會主動傳送給醫院或醫療團隊。</p><p>提供網站服務的平台仍可能接收一般網站連線資訊，例如 IP 位址與瀏覽器資訊。</p>
<h3>可以設定密碼嗎？</h3><p>你可以自行設定密碼鎖，減少他人在共用裝置上直接開啟日記的機會。</p><p>密碼鎖提供畫面存取保護，本機資料及匯出的備份檔案沒有額外加密，仍請妥善保管手機與備份檔案。</p>
<h3>爸爸和媽媽可以一起使用嗎？</h3><p>爸爸媽媽可以在同一台裝置上共同記錄，並選擇當天的記錄者。</p><p>如果使用不同手機，各自的日記會保存在自己的裝置中。透過「家庭分享」，可以手動匯出選定的日記與里程碑，交給家人匯入合併；目前不提供即時雲端同步功能。</p><p>標記「只留給自己」的日記不會包含在家庭分享檔中。家庭分享檔未加密，請確認分享對象；完整備份包含所有寶寶及私人紀錄，應另外妥善保管，不宜當作家庭分享檔使用。</p>
<h3>如何保護珍貴的回憶？</h3><p>App 提供多項協助保存資料的功能。</p>
<dl class="diary-storage"><dt>照片自動縮小</dt><dd>減少日記占用的儲存空間，保留手機相簿中的原始照片。</dd><dt>本機儲存保護</dt><dd>嘗試向瀏覽器申請持久儲存，降低資料被自動清除的風險。</dd><dt>儲存空間檢視</dt><dd>查看目前日記及照片使用的空間。</dd><dt>定期備份提醒</dt><dd>有未備份的變更時，每 14 天在使用 App 時提醒一次。</dd><dt>完整資料備份</dt><dd>將所有寶寶的資料、照片與日記匯出成備份檔案。</dd><dt>資料還原</dt><dd>更換裝置時，可透過備份檔案重新匯入。</dd></dl>
<div class="callout"><h3>請記得定期備份</h3><p>由於日記保存在自己的裝置中，更換手機、清除瀏覽器資料、移除 App、手機故障或遺失，都可能造成紀錄無法找回。</p><p>建議每兩週備份一次，並在寶寶出院、更換手機或清除裝置資料前，再次確認備份已經保存完成。</p><p>備份檔案請保存在個人可以信任的私人儲存空間。</p><p><strong>這些回憶很珍貴，值得多留一份。</strong></p></div>
</section>
<section id="diary-note" class="diary-section">
<h2>🤍 使用前，想和爸爸媽媽說的話</h2><p>「慢慢長大」是一個自由使用的家庭紀錄工具。</p><p>你不需要完成任何指定的紀錄，也不需要每天填寫寶寶的體重、奶量或心情。是否使用、想記錄什麼、想和誰分享，都可以由你自己決定。</p><p><strong>使用與否，不會影響寶寶所接受的醫療照護。</strong></p><p>App 中的紀錄不會成為醫院病歷，醫療團隊也不會透過日記監測寶寶或父母的健康狀況。如果有任何醫療或照護上的疑問，請直接與醫護人員聯繫。</p>
<div class="quote diary-ending"><p>有些日子，你可能有很多話想說。</p><p>有些日子，你可能只想靜靜地坐在寶寶身邊。</p><p>也有些日子，你需要留在家裡，好好休息。</p><p>這些都沒有關係。</p><h2>我們一起，慢慢長大。</h2></div>
<div class="controls"><a class="btn" href="https://ayacm1221-maker.github.io/growth_diary/" target="_blank" rel="noopener noreferrer">開啟慢慢長大 App</a><a class="btn secondary" href="#home">回到陪伴手冊首頁</a></div>
</section>
</div></article></div>`;
const tutorialPage=()=>`<section class="tutorial-shell"><header class="tutorial-bar"><a class="tutorial-back" href="#diary">‹ 回到 App 介紹</a><a class="btn" href="https://ayacm1221-maker.github.io/growth_diary/" target="_blank" rel="noopener noreferrer">開啟 App</a></header><iframe id="tutorial-frame" title="慢慢長大動畫操作教學" src="tutorial.html"></iframe></section>`;
const milkTutorialPage=()=>`<section class="tutorial-shell"><header class="tutorial-bar"><a class="tutorial-back" href="#milk">‹ 回到媽媽的小小禮物</a></header><iframe id="tutorial-frame" title="一滴一滴，陪你長大｜母乳陪伴動畫" src="milk-tutorial.html"></iframe></section>`;
function render(){clearInterval(timerId);timerId=null;let page=location.hash.slice(1)||'home';let c=chapters.find(x=>x.id===page);if(page==='home'||page==='chapters'){main.innerHTML=home();if(page==='chapters')setTimeout(()=>document.querySelector('#chapter-list').scrollIntoView({block:'start'}),20);else window.scrollTo(0,0)}else if(c){let index=chapters.indexOf(c);main.innerHTML=article(c.title,`${c.id==='cues'?'':img(c.img,c.short,c.id==='closing'?'closing-art':'banner')}${c.body}<div class="chapter-nav">${index>0?'<a class="btn secondary" href="#'+chapters[index-1].id+'">上一篇</a>':'<a class="btn secondary" href="#chapters">章節總覽</a>'}${index<chapters.length-1?'<a class="btn" href="#'+chapters[index+1].id+'">下一篇</a>':'<a class="btn" href="#home">回到首頁</a>'}</div>`);if(page==='wash')initWash();if(page==='cues')initCues();window.scrollTo(0,0)}else if(page==='diary'){main.innerHTML=diaryPage();main.querySelectorAll("[data-diary-jump]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.diaryJump).scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));window.scrollTo(0,0)}else if(page==='tutorial'){main.innerHTML=tutorialPage();window.scrollTo(0,0)}else if(page==='milk-tutorial'){main.innerHTML=milkTutorialPage();window.scrollTo(0,0)}else if(page==='assessment'){main.innerHTML=assessment();initBsrs();window.scrollTo(0,0)}else if(page==='install'){main.innerHTML=install();let b=document.querySelector('#install-btn');b.hidden=!deferredInstall;b.onclick=async()=>{if(deferredInstall){await deferredInstall.prompt();deferredInstall=null;b.hidden=true}};document.querySelector('#offline-status').textContent='serviceWorker'in navigator?'支援離線快取的瀏覽器；實際可用性依網站與裝置設定。':'此瀏覽器可能不支援離線快取。';window.scrollTo(0,0)}else if(page==='review'){main.innerHTML=review();window.scrollTo(0,0)}else{location.hash='home';return}let navPage=page==='assessment'?'heart':page==='help'?'help':page==='heart'?'heart':page==='home'?'home':'chapters';document.querySelectorAll('nav a').forEach(a=>{let on=a.hash==='#'+navPage;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}
function initWash(){const steps=['內','外','夾','弓','大','立','腕'],names=['手心互相搓揉','搓洗手背','十指交錯搓洗指縫','搓洗手指背','搓洗大拇指與虎口','指尖在掌心搓揉','搓洗手腕'];let step=0,total=40,remain=40,end=0;const root=document.querySelector('#wash-interactive');root.innerHTML=`<section class="panel"><h2 style="margin:0">洗手七步驟</h2><p class="small">點選每個字，查看原手冊的洗手插畫。</p><div class="wash-grid">${steps.map((s,i)=>'<button type="button" data-step="'+i+'" aria-pressed="'+(i===0)+'">'+s+'</button>').join('')}</div><div class="wash-stage"><img id="wash-img" alt="" src="assets/wash1.webp"><p id="wash-label" class="center"></p></div><div class="controls"><button class="btn secondary" id="prev">上一步</button><button class="btn" id="next">下一步</button></div><details><summary>查看完整洗手海報</summary>${img(66,'洗手七步驟完整海報')}</details><hr style="border:0;border-top:1px solid var(--line);margin:22px 0"><h3 class="center">洗手計時器</h3><div class="timer-settings"><button data-duration="40" aria-pressed="true">濕洗手 40 秒</button><button data-duration="20" aria-pressed="false">乾洗手 20 秒</button></div><p class="small center">原手冊建議：濕洗手 40～60 秒，乾洗手 20～30 秒。</p><div class="timer" id="clock" role="timer">00:40</div><div class="controls"><button class="btn" id="start">開始計時</button><button class="btn secondary" id="reset">重設</button></div><p class="center small" id="timer-msg" aria-live="polite">依照病房規定清潔雙手。</p></section>`;
function select(i){step=Math.min(6,Math.max(0,i));let im=root.querySelector('#wash-img');im.src='assets/wash'+(step+1)+'.webp';im.alt=steps[step]+names[step];root.querySelector('#wash-label').textContent=(step+1)+' / 7　'+steps[step]+'・'+names[step];root.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.step)===step));root.querySelector('#prev').disabled=step===0;root.querySelector('#next').disabled=step===6}
function paint(){root.querySelector('#clock').textContent='00:'+String(remain).padStart(2,'0')}
function stop(){clearInterval(timerId);timerId=null}
function reset(){stop();remain=total;paint();root.querySelector('#start').textContent='開始計時';root.querySelector('#timer-msg').textContent='依照病房規定清潔雙手。'}
root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>select(Number(b.dataset.step)));root.querySelector('#prev').onclick=()=>select(step-1);root.querySelector('#next').onclick=()=>select(step+1);select(0);
root.querySelectorAll('[data-duration]').forEach(b=>b.onclick=()=>{total=Number(b.dataset.duration);root.querySelectorAll('[data-duration]').forEach(a=>a.setAttribute('aria-pressed',a===b));reset()});root.querySelector('#reset').onclick=reset;
root.querySelector('#start').onclick=()=>{if(timerId){stop();root.querySelector('#start').textContent='繼續計時';return}if(remain===0)remain=total;end=Date.now()+remain*1000;root.querySelector('#start').textContent='暫停';root.querySelector('#timer-msg').textContent='慢慢搓洗每個部位。';timerId=setInterval(()=>{remain=Math.max(0,Math.ceil((end-Date.now())/1000));paint();if(remain===0){stop();root.querySelector('#start').textContent='再計時一次';root.querySelector('#timer-msg').textContent='計時完成，請確認所有部位都已清潔。'}},150)}}
function initCues(){const cues=[['表情柔和',112,'寶寶可能正處於放鬆的狀態。'],['小手靠近嘴巴',114,'寶寶可能正在嘗試安撫自己。'],['身體自然彎曲',115,'寶寶可能感到舒適與安穩。'],['皺眉、表情緊繃',116,'寶寶可能不舒服，或需要減少刺激。'],['手指張開',117,'寶寶可能正在表達壓力或疲倦。'],['四肢突然伸直',118,'寶寶可能需要暫停互動，休息一下。']];let root=document.querySelector('#cues-interactive');root.innerHTML=`<section class="panel"><h2 style="margin:0">認識寶寶的行為訊號</h2><p class="small">點選圖卡，看看寶寶可能想告訴你什麼。</p><div class="cue-grid">${cues.map((c,i)=>'<button class="cue '+(i>2?'stress':'')+'" data-cue="'+i+'" aria-pressed="false">'+img(c[1],c[0])+'<strong>'+c[0]+'</strong></button>').join('')}</div><div id="cue-detail" class="cue-detail" aria-live="polite"></div></section>`;function choose(i){root.querySelectorAll('[data-cue]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.cue)===i));let d=root.querySelector('#cue-detail');d.classList.toggle('stress',i>2);d.innerHTML='<h3>'+(i>2?'我可能想休息一下':'我可能覺得很舒服')+'</h3><p>'+cues[i][2]+'</p><strong>爸爸媽媽可以怎麼做？</strong><p>'+(i>2?'先暫停互動，減少刺激，詢問護理師是否適合寧握。':'安靜陪伴，依照寶寶的狀況與護理師的建議進行互動。')+'</p>'}root.querySelectorAll('[data-cue]').forEach(b=>b.onclick=()=>choose(Number(b.dataset.cue)));choose(0)}
function scoreBsrs(values){
 if(values.length!==6||values.some(v=>!Number.isInteger(v)||v<0||v>4))return null;
 const score=values.slice(0,5).reduce((a,b)=>a+b,0),suicide=values[5],level=score>=15?3:score>=10?2:score>=6?1:0;
 return {score,suicide,level};
}
function initBsrs(){
 const questions=['睡眠困難，譬如難以入睡、易醒或早醒','感覺緊張不安','覺得容易苦惱或動怒','感覺憂鬱、心情低落','覺得比不上別人','附加題：有自殺的想法（獨立計分）'],options=['完全沒有','輕微','中等程度','厲害','非常厲害'];
 const labels=['一般正常範圍','輕度情緒困擾','中度情緒困擾','重度情緒困擾'],advice=['請繼續照顧自己，若有困擾仍可以尋求支持。','可以找可信任的親友談談，讓情緒有一些出口。','建議尋求心理衛生或精神醫療專業諮詢。','建議儘早尋求精神醫療專業評估與支持。'];
 const f=document.querySelector('#bsrs'), result=document.querySelector('#result'),urgent=document.querySelector('#urgent'),progress=document.querySelector('#bsrs-progress');
 document.querySelector('#questions').innerHTML=questions.map((q,i)=>`<fieldset class="question"><legend>${i<5?(i+1)+'. ':''}${q}</legend><div class="options">${options.map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"><b>${j}</b>${o}</label>`).join('')}</div></fieldset>`).join('');
 function answers(){return questions.map((_,i)=>{const a=f.querySelector('input[name=q'+i+']:checked');return a?Number(a.value):null})}
 function showResult({scroll=false,manual=false}={}){
  const values=answers(),count=values.filter(v=>v!==null).length;
  progress.textContent='已完成 '+count+' / 6 題。'+(count===6?'已完成，請查看下方結果。':'全部作答後自動顯示結果。');
  urgent.hidden=!(values[5]>0);
  const scored=scoreBsrs(values);
  if(!scored){result.innerHTML=manual?'<div class="callout warning">還有 '+(6-count)+' 題未作答，請完成全部題目後再查看結果。</div>':'';if(manual){const missing=values.indexOf(null);f.querySelector('input[name=q'+missing+']')?.focus();}return}
  const {score,suicide,level}=scored;
  result.innerHTML=`<div class="result ${level===3?'high':level>0?'medium':''}"><h3>您的心情溫度計結果</h3><p class="score-big">${score} <span>/ 20 分</span></p><strong>${labels[level]}</strong><p>${advice[level]}</p><p>附加題：${suicide} 分（未計入總分）。${suicide>=2?'建議尋求精神醫療專業諮詢。':suicide>0?'請告訴可信任的人與醫療人員。':''}</p>${suicide>0?'<div class="callout warning"><strong>安全比總分更重要。</strong><p>若有立即危險，請前往急診或撥打 <a href="tel:119">119</a>。也可聯絡 <a href="tel:+8861925?oai_link_source=model_response_hotline">1925 安心專線</a> 尋求支持。</p></div>':''}<a class="btn secondary" href="#help">查看支持與求助方式</a></div>`;
  if(scroll){result.focus({preventScroll:true});result.scrollIntoView({behavior:'smooth',block:'center'});}
 }
 f.addEventListener('change',()=>showResult({scroll:answers().every(v=>v!==null)}));
 f.addEventListener('reset',()=>{urgent.hidden=true;result.innerHTML='';progress.textContent='已完成 0 / 6 題。全部作答後自動顯示結果。';});
 f.addEventListener('submit',e=>{e.preventDefault();showResult({scroll:true,manual:true})});
 document.querySelector('#calculate-bsrs').addEventListener('click',()=>showResult({scroll:true,manual:true}));
}
window.addEventListener('hashchange',render);window.addEventListener('pagehide',()=>{document.querySelector('#bsrs')?.reset();clearInterval(timerId)});window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;let b=document.querySelector('#install-btn');if(b)b.hidden=false});window.addEventListener('appinstalled',()=>{deferredInstall=null;let b=document.querySelector('#install-btn');if(b)b.hidden=true});
render();if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();document.querySelector('#main').focus()});
