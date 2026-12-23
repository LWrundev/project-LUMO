# LUMO

> 以星際元素為主題，結合性格分類的配對交友 APP 前端作品。著重 UI 切版、元件化開發與互動實作。

**[線上 DEMO](https://lwrundev.github.io/project-LUMO/)**｜手機版 SPA｜React｜TypeScript｜Tailwind CSS

**專案亮點**

- **切版與元件化**：依設計稿實作 13 個頁面，將按鈕、表單、卡片、滑桿等重複使用的 UI 拆分為共用元件，提升程式碼重用性與維護性。
- **互動實作**：多步驟測驗、隨機滑卡配對、聊天室對話模擬、頁面轉場與 Loading 動畫。
- **無障礙**：Lighthouse Accessibility 全頁 100 分。
- **效能**：路由層級懶載入，多數頁面 Performance 達 89 分以上。

## 開發說明

- **角色**：個人專案，前端由我獨立開發，UI 依設計稿實作。開發時間約 5 週。
- **專案定位**：以 UI 切版及元件互動為主，資料為靜態假資料，未串接 API 與後端。
- **AI 輔助**：開發過程中，使用 AI 工具輔助查找技術資料與除錯。功能規劃、元件架構和最終程式碼皆由我自行決定並審閱。

## 功能介紹

| 流程       | 功能                                                                                                                 |
| ---------- | -------------------------------------------------------------------------------------------------------------------- |
| 性格測驗   | 多步驟測驗與轉場動畫，取得專屬星球，並可查看契合與反差的星球、瀏覽所有星球介紹                                       |
| 配對       | 快速配對：顯示對象的星球、地區與性別，選擇是否進入聊天<br>滑卡配對：查看對象的基本資料、興趣與自我介紹，可換人或配對 |
| 聊天       | 聊天室列表與訊息紀錄；Demo 聊天室為對話模擬，按下送出鈕會依序送出預設訊息，隨訊息數增加好感度                        |
| 設定與註冊 | 手機號碼註冊表單（含驗證與導向）；配對條件設定介面（性別、年齡、距離，僅介面互動）                                   |
| 體驗細節   | 頁面轉場動畫、自訂 Loading 動畫                                                                                      |

|                            性格測驗                            |                               滑卡配對                               |                              聊天室                              |
| :------------------------------------------------------------: | :------------------------------------------------------------------: | :--------------------------------------------------------------: |
| <img src="./docs/quiz.gif" width="240" alt="性格測驗操作示範"> | <img src="./docs/swipematch.gif" width="240" alt="滑卡配對操作示範"> | <img src="./docs/demochat.gif" width="240" alt="聊天室操作示範"> |

## 技術實作

### 路由層級懶載入

- 使用 `React.lazy()` 與 `Suspense` 延遲載入非首頁頁面，並用自訂 Loading 動畫作為載入中的回饋。

### 元件化與型別設計

- **目標**：降低重複 UI 程式碼，讓相同元件能在不同頁面重複使用。
- **作法**：將按鈕、Slider、表單、卡片等 UI 拆分為共用元件，透過 Props 控制元件內容與互動行為。
  **型別設計**：以 TypeScript 定義 Props 與使用者資料型別，並設定資料的預設值，避免畫面出現 `undefined` 或空白。

### 不重複的隨機抽選（滑卡配對）

- **問題**：：若每次換卡都直接從完整名單隨機抽選，可能出現重複對象，影響瀏覽體驗。
- **目標**：同一輪瀏覽中不出現重複對象；換下一輪時，第一位不能與上一輪最後一位相同。
- **作法**：以「抽籤不放回」的概念設計。用狀態 `remainingMatches` 紀錄尚未出現的對象，每次隨機抽一位並移出名單。
- **換輪**：名單抽完後，所有對象重新回到名單。新一輪的第一位，從「排除了上一輪最後一位」的名單中選出。

## 頁面轉場與無障礙動畫處理

- **問題**：動畫可能影響部分使用者的瀏覽體驗，也可能干擾自動化頁面測試。
- **目標**：在保留頁面轉場與 Loading 動畫的同時，兼顧不同使用者的動態效果偏好。
- **作法**：配合 prefers-reduced-motion 媒體偏好設定，調整動畫的呈現方式，讓使用者可依系統設定減少非必要動態效果。

- **檢測**：透過 Lighthouse 與 reduced motion 設定進行測試，確認動畫與頁面操作的相容性。

### 漸層邊框卡片（CSS Mask）

- **目標**：製作漸層色的 `border`，並保留圓角與透明背景。
- **作法**：用偽元素建立漸層背景，再用 `mask` 挖內容區塊。使用 `pointer-events: none` 避免偽元素阻擋點擊。

## Lighthouse 檢測

測試環境：Chrome DevTools Lighthouse Mobile 模式，正式建置版本。

- **Accessibility**：13 頁皆100分。
- **Performance**：最高 100 分，最低 94分。

<details>
<summary>各頁 Lighthouse Performance 分數</summary>

<table>
<thead>
    <tr>
    <th>頁面</th>
    <th>Performance</th>
    <th>報告截圖</th>
    </tr>
</thead>
<tbody>
    <tr>
    <td>首頁 - 個人檔案</td>
    <td>98</td>
    <td><img src="./docs/1-profile-test.jpg" width="180" alt="首頁 Lighthouse 報告：Performance 98、Accessibility 100"></td>
    </tr>
    <tr>
    <td>星球介紹</td>
    <td>98</td>
    <td><img src="./docs/2-info-test.jpg" width="180" alt="星球介紹頁 Lighthouse 報告：Performance 98、Accessibility 100"></td>
    </tr>
    <tr>
    <td>快速配對</td>
    <td>97</td>
    <td><img src="./docs/3-quickm-test.jpg" width="180" alt="快速配對頁 Lighthouse 報告：Performance 97、Accessibility 100"></td>
    </tr>
    <tr>
    <td>配對結果</td>
    <td>98</td>
    <td><img src="./docs/4-quickmresult-test.jpg" width="180" alt="配對結果頁 Lighthouse 報告：Performance 98、Accessibility 100"></td>
    </tr>
    <tr>
    <td>滑卡</td>
    <td>98</td>
    <td><img src="./docs/5-swipe-test.jpg" width="180" alt="滑卡頁 Lighthouse 報告：Performance 98、Accessibility 100"></td>
    </tr>
    <tr>
    <tr>
    <td>滑卡結果</td>
    <td>-</td>
    <td>該頁透過 <code>React Router - useLocation()</code> 取得前頁傳遞的資料。
    <br>Lighthouse 獨立執行頁面測試時，無法取得預期的導向狀態，導致測試結果發生錯誤，因此未納入 Performance 分數統計。 </td>
    </tr>
    <tr>
    <td>聊天列表</td>
    <td>94</td>
    <td><img src="./docs/6-chat-test.jpg" width="180" alt="聊天列表頁 Lighthouse 報告：Performance 94、Accessibility 100"></td>
    </tr>
    <tr>
    <td>聊天室</td>
    <td>97</td>
    <td><img src="./docs/7-chatroom-test.jpg" width="180" alt="聊天室頁 Lighthouse 報告：Performance 97、Accessibility 100"></td>
    </tr>
    <tr>
    <td>設定</td>
    <td>100</td>
    <td><img src="./docs/8-setting-test.jpg" width="180" alt="設定頁 Lighthouse 報告：Performance 100、Accessibility 100"></td>
    </tr>
    <tr>
    <td>個性測驗</td>
    <td>97</td>
    <td><img src="./docs/9-quiz-test.jpg" width="180" alt="個性測驗頁 Lighthouse 報告：Performance 97、Accessibility 100"></td>
    </tr>
    <tr>
    <td>測驗結果</td>
    <td>98</td>
    <td><img src="./docs/10-quizresult-test.jpg" width="180" alt="測驗結果頁 Lighthouse 報告：Performance 98、Accessibility 100"></td>
    </tr>
    <tr>
    <td>歡迎頁</td>
    <td>95</td>
    <td><img src="./docs/11-welcome-test.jpg" width="180" alt="歡迎頁 Lighthouse 報告：Performance 95、Accessibility 100"></td>
    </tr>
    <tr>
    <td>註冊頁</td>
    <td>96</td>
    <td><img src="./docs/12-signin-test.jpg" width="180" alt="註冊頁 Lighthouse 報告：Performance 96、Accessibility 100"></td>
    </tr>
</tbody>
</table>

</details>

## 技術架構

| 類別           | 技術                                 |
| -------------- | ------------------------------------ |
| 前端框架       | React 19、TypeScript 6               |
| 建置工具       | Vite 8                               |
| 樣式           | Tailwind CSS v4                      |
| 動畫           | Motion                               |
| 路由           | React Router v7                      |
| UI 元件        | shadcn/ui（base UI）、Phosphor Icons |
| 效能與品質檢測 | Chrome DevTools Lighthouse           |
| 設計稿來源     | AAPD 學員合作專案                    |

## 安裝與執行

```bash
git clone https://github.com/LWrundev/project-LUMO.git
                    # 下載專案
npm install         # 安裝依賴套件
npm run dev         # 啟動本地開發環境
npm run build       # 建置正式版本
npm run preview     # 預覽正式建置結果
```
