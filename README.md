# 006　數理插圖工作室 / Diagram Studio

**2027-01-06　07:00　香港時間 / Hong Kong time**　·　[教師備課 / Teach](http://localhost:3651/?prepare=20#E20B) · [自行練習 / Explore](http://localhost:3651/#E20B)

「006」是公開日序。網址、儲存庫及舊作品沿用原有識別碼。調整日期時，只改 [日序資料](lesson/release.json)，並更新檢查和說明。正式時間由入口網站管理。

Day 006 is the public number. Keep the registered URL, repository and file identity stable. Edit the [release data](lesson/release.json), documentation and test together when rescheduling. Only the portal controls when the app opens.

拖動幾何和物理模型，並排比較兩種情況，分開匯出題圖及講解圖。

Manipulate maths and physics diagrams, compare two cases and export separate question and solution illustrations.

## 使用方法

使用 Node.js 24 及 pnpm 10.33.0。獨立模式毋須登入，課堂操作在瀏覽器內完成。離開前請另存所需作品，或在「檔案」選「在這部裝置保留」。請先以合成資料試用。

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm start
```

本機試用 <http://localhost:3651/#F01>。開發時可使用 `pnpm dev`。修改 `lesson/` 後執行 `pnpm lesson` 並重新載入。`public/work` 是建置結果。

## 365 入口

建置和執行時設定同一個 `PORTAL_URL`。入口路徑是 `/diagram-studio`，健康檢查是 `/diagram-studio/api/health`。每次請求由入口簽發身分憑證。請勿把憑證、密鑰或學生資料放入前端。

```sh
PORTAL_URL=https://example.invalid pnpm build
PORTAL_URL=https://example.invalid pnpm start
```

本專案的 [GitHub 原始碼](https://github.com/evoke-AI-lab/365-app-007-diagram-studio) 與 `365.json` 的 `repoUrl` 相同。私人儲存庫只供獲授權成員使用。正式上架前須另行核對公開存取、素材授權、試教結果及入口設定。登記後保留原有 slug。詳見 [原始範本說明](TEMPLATE.md)。

## Development

Use Node.js 24 and pnpm 10.33.0. The first command block builds a standalone app with no login. Open the localhost link above. The second builds a portal app. Replace the example host at both build and run time. The portal signs each request. Identity credentials never belong in the browser. Health checks are on the app path followed by `/api/health`.

The language of the portal navigation follows the signed-in user or browser. The classroom activities use written Traditional Chinese and retain their original language examples. Use synthetic data for testing. Save work explicitly before closing the tab.

The learning activities are source modules, mounted directly on this Next.js page. Edit the entries below, run `pnpm lesson` and reload during development. Do not edit `public/work`. Keep the registered slug fixed. Check public access to `repoUrl` before portal registration. Clear media separately before redistribution.

- `main` → `lesson/room/main-boot.mjs` → `lesson/week-one/entry.js`

## Source

[https://github.com/evoke-AI-lab/365-app-template](https://github.com/evoke-AI-lab/365-app-template/tree/1ac2d7291f291a170032b360b342a7d3626c49c7) · 1ac2d7291f291a170032b360b342a7d3626c49c7

MIT 適用於程式碼。第三方程式、標誌、示例錄音、圖像和教材各有授權範圍。 / Code is MIT. Separate rights apply to third-party code, logos, sample recordings, artwork and classroom materials.

## 操作教學

按工具列的「操作教學」，便可在目前畫面跟著提示操作。按「定位」移至提示所指的控制項，可用「上一步」和「下一步」翻閱，也可隨時收起或退出。實際操作會照常更改作品。翻閱提示本身不會切換範本或儲存檔案。

## Guided tutorial

Choose Tutorial on the toolbar for a walkthrough of the current activity. Locate brings the indicated control into view. Use Back and Next or the left and right arrows while the guide has focus. Collapse it for more room or press Escape to exit. Actions you take on the activity still count as edits. Moving through hints never changes a template or saves a file.

## 在課堂試用

<img src="lesson/resources/app-icon.svg" width="48" height="48" alt="">  [課堂畫面 / Activity preview](catalogue/preview.webp)

1. 把直線移到與圓相切的位置。從作品名稱的「作品資料」開啟「教案與示範」，選擇時間及提問，投影一條問題。結束投影後檢查剛才的操作是否保留。
2. 每人用自己的裝置選擇活動和嘗試。教學視窗和投影都在同一部電腦運作，各部裝置的進度互相獨立。
3. 在「檔案」儲存作品，確認取得最新檔案後才離開。若取消下載，請重新儲存。
4. 在自己的裝置上，可以在「檔案」選「在這部裝置保留」。插圖冊和練習答案會留在這個瀏覽器，下次由同一用戶開啟時自動出現。重新整理、關閉瀏覽器或登出都不會刪除。清除瀏覽器的網站資料、使用無痕視窗，或改用其他瀏覽器和裝置，便不會看到。課堂共用的電腦請只用作品檔。

「量出圓弧的圓規」是本作圖示。`lesson/mark.svg` 用於分頁，`catalogue/icon.png` 供目錄裁切。合併並公開後才可測試 `365.json` 的圖片網址。已登記作品須在入口另行核對圖示設定。修改提問請編輯 `lib/i18n.ts`，學科按鈕對應見 `lesson/room/routes.mjs`。

## Classroom check

1. Move a line away from the centre. Keep three positions, hide the answers and rank the chords. Open the activity title, choose Lesson plan and demonstration, pick a duration and project a prompt. Return to the activity and check that the last change is still there.
2. Everyone chooses and explores on their own device. The lesson plan and projection windows run on the presenter's computer. Each device keeps its own progress.
3. Save the project under Files and find the latest file before leaving. If you cancel the download, save again.
4. On your own device, choose Files, then Keep on this device. The diagram book and the practice stay in this browser and are there when the same user opens the app again. Reloading, closing the browser or signing out does not delete them. They are not there after the browser's site data is cleared, in a private window, or in another browser or device. On a computer that a class shares, use files only.

The compact tab icon is `lesson/mark.svg`. The directory crops `catalogue/icon.png`. Check the image URLs in `365.json` after the reviewed branch is merged and public. For existing listings, verify the portal's own image fields too. Edit prompts in `lib/i18n.ts` and subject bindings in `lesson/room/routes.mjs`. The language control applies to the shared tools and supported lesson screens.

## 保留作品 · Keep work

在「檔案」可選擇保留作品，預設關閉。一併保留插圖冊和練習答案。裝置副本只適用於同一瀏覽器。若管理員已為本程式開啟 365 帳戶儲存，使用者可另行確認保留帳戶副本，供同一帳戶跨裝置取回。請勿輸入私人資料。在共用電腦只用作品檔，並保留最新的下載檔案作備份。刪除副本後，已開啟的作品仍在本頁。

In Files, keeping work is off by default. Keeps the diagram book and practice answers together. A device copy stays in this browser. Where a portal administrator has enabled storage for this app, the user can confirm an account copy for use on another device. Use project files on shared computers. Keep personal details out of the work and download a backup. Removing a copy leaves the current page open.
