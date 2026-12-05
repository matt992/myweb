# S-Class — 校園共享行事曆與課程報名平台

Apple 風格極簡設計的單頁網站，以 React（函式元件 + Hooks）撰寫，全部樣式使用 Tailwind CSS utility classes，無自訂 CSS 檔案。

## 技術棧

- React 19 + Vite 6
- Tailwind CSS 4（`@tailwindcss/vite` 插件）
- Google Fonts：Fraunces + Noto Serif TC（標題）／ Manrope（內文）
- 色彩：奶油 `#F6F1EA` · 赤陶 `#C96F4A` · 墨色 `#2E2A26` · 酒紅 `#4A201A`／`#5E2A22`（設計參考 Avelae Wellness 風格）

## 執行

```bash
npm install
npm run dev      # 開發伺服器
npm run build    # 產製 dist/
npm run preview  # 預覽正式版
```

## 部署（GitHub Pages）

網址：**https://matt992.github.io/myweb/**，每次 push 到 `main` 自動部署。

設定（Settings → Pages → Build and deployment → Source）必須選 **「GitHub Actions」**——
選「Deploy from a branch」會發布原始碼根目錄，導致空白頁。

手動重新部署：**Actions → Deploy to GitHub Pages → Run workflow → Run**，
完成後開啟網址；若看到舊畫面請 ⌘⇧R 強制刷新（快取最長 10 分鐘）。

## 檔案結構

```
index.html               # SEO meta、Open Graph、JSON-LD、字型
src/
  App.jsx                # 版面編排 + 跳轉連結
  components/
    Navbar.jsx           # 固定導覽列、手機選單（aria-expanded / Esc 關閉）
    Hero.jsx             # 主視覺 + Google Calendar 風格行事曆模擬（月／週／日切換）
    CalendarMock.jsx     # 可互動行事曆：今天、前後導覽、月／週／日檢視
    Stats.jsx            # 捨入動畫計數器（IntersectionObserver）
    Services.jsx         # 服務卡片網格
    HowItWorks.jsx       # 三步驟 + 使用者證言
    CtaBand.jsx          # 頁中深色 CTA 區塊
    Contact.jsx          # 報名表單（原生驗證 + 成功狀態）
    Footer.jsx           # 頁尾 CTA、導覽、聯絡資訊
    Reveal.jsx           # 捲動進場動畫（尊重 prefers-reduced-motion）
    SectionHeading.jsx   # 區塊標題
    PrimaryButton.jsx    # CTA 按鈕（accent / ink / light 變體）
public/robots.txt
```

## 無障礙與品質

- 語意化標籤、單一 `h1`、完整的標題層級與 aria 標註
- 鍵盤可操作：skip link、`focus-visible` 外框、選單 Escape 關閉
- 對比度通過 WCAG AA（Lighthouse Accessibility 96+）
- 測試寬度：375 / 768 / 1280 px 無水平溢出
