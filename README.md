# Coffee 咖啡手帳 (PWA)

教沖咖啡、認識豆嘅來源同風味、記錄個人口味嘅 Progressive Web App。
Android、iOS 同 Web 都用到，可以安裝到主畫面，支援離線使用。

## 功能

- **沖煮教學**：手沖 V60、法壓壺、愛樂壓、摩卡壺、冷萃、意式濃縮，連粉水比計算器同逐步計時器
- **沖煮助手**：研磨度指南、水溫／粉水比換算、太酸／太苦互動診斷
- **豆與風味**：9 個產地風味／海拔／酸甜醇厚，按口味篩選，處理方法同烘焙度解說
- **我的口味手帳**：逐杯記錄豆名、產地、沖法、星級、酸甜苦醇、風味標籤，自動生成口味畫像
- **豆倉管理**：烘焙日期、剩餘份量、最佳飲用期／低存量提示、沖一杯自動扣豆（手動輸入，無標籤掃描）
- **口味探索**：按口味推薦、風味輪、每週挑戰、統計圖表

口味手帳同豆倉記錄只存喺裝置瀏覽器嘅 localStorage，唔會上傳，亦唔跨裝置同步。

## 安裝

- **Android (Chrome)**：開網址，撳頁面右上「安裝 App」，或者瀏覽器選單 →「安裝應用程式」。
- **iOS (Safari)**：開網址，撳「分享」→「加入主畫面」。
- **Web (Chrome / Edge)**：開網址，撳網址列右邊嘅安裝圖示，或者頁面右上「安裝 App」。

## 部署到 GitHub Pages

將呢個資料夾入面嘅檔案（`index.html`、`manifest.webmanifest`、`sw.js`、
`icon-192.png`、`icon-512.png`）放喺 repo 根目錄，啟用
Settings → Pages → Deploy from a branch → `main` / `(root)` 即可。
所有路徑都係相對路徑，喺子路徑（例如 `username.github.io/coffee-pwa/`）都正常運作。

## 檔案

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 單頁 app（CSS／JS 全部 inline，無外部依賴） |
| `manifest.webmanifest` | PWA manifest |
| `sw.js` | Service worker，離線快取 app shell |
| `icon-192.png` / `icon-512.png` | App 圖示 |
