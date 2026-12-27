# hk-public-housing 專案交接

## 專案定位與地區標記
- **產品名稱**：HK PRH & HOS Eligibility（香港公屋與居屋入息資產自檢）
- **Slug / Repo**：`hk-public-housing` / `peterkuo/hk-public-housing`（待建倉）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`HK`**（公開清單 `webApps` 投遞時標記 `data-region="HK"`）。
- **語系政策**：產品內文 UI 支援 `zh-TW`（含 `zh-HK`、`zh-MO`、`zh-Hant`）＋ `en`，其餘不支援首選語系依規範自動回退 `en`；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並標註香港（HK）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 已執行 `node tools/icons.mjs` 產生 PNG 圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）精確白名單外部連結，內嵌完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs hk-public-housing --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs hk-public-housing
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **狀態**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 Phase 2 GH 單線解耦規範，本對話僅完成本機 `main` 提交與 Local 清單登記）。
- **預計儲存庫**：`https://github.com/peterkuo/hk-public-housing`（Public，主分支 `main`，Pages 來源 `main` `/` 根目錄）
- **預計正式網址**：`https://peterkuo.github.io/hk-public-housing/`
- **Local 測試清單**：已透過 `catalog.mjs --add hk-public-housing "HK PRH & HOS Eligibility"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` PRH/HOS 1–10+ 人限額、MPF 5% 上限與 $7,100 下限、全長者 60+ 雙倍資產、2025/26 與 2026/27 年度切換、`[zh-TW, en]` 語系回退、18 語 `directory-names.json`、`#moreApps` 與 `#feedback` 離線白名單及 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs hk-public-housing --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs hk-public-housing`：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`zh-TW`/`en`、`file://offline.html`、`6+→10+`、長者雙倍、MPF 切換、Reset+Undo、`?` 彈窗 `#share` / `#moreApps` / 2026-27 年度切換）：PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 官方常數來源：香港房屋委員會（HKHA）資助房屋小組委員會 2025/26 年度（2025 年 4 月 1 日生效）公屋入息及總資產淨值限額（1–10+ 人）、居屋白表（HOS White Form）入息及資產限額（1 人 HK$30,000 / HK$615,000；2 人或以上 HK$60,000 / HK$1,230,000），另於「？」提供 2026/27 年度（2026 年 4 月 1 日生效）切換對照。
- 扣減與寬免規則：僱員法定強積金 5%（月入 ≥ HK$7,100，每人每月上限 HK$1,500）、全長者家庭（全部成員 60 歲或以上）公屋資產限額雙倍寬免（居屋白表維持原限額）。

## 已知限制與下一步
- 綠表（Green Form）一般不設入息及資產上限，本工具聚焦公屋申請及居屋白表。
- 待「GH 發布員」單線建倉、推送 `main`、啟用 Pages 並投遞 `directory-queue`（附 `data-region="HK"` 與 `Beta` 標籤）。
- 轉正（移除 `Beta`）前須補齊全 18 語系 UI 與通過 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T20:58:21.395Z
- **GitHub 儲存庫**：https://github.com/peterkuo/hk-public-housing（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/hk-public-housing/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs hk-public-housing --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
