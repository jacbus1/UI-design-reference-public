# 儀表板設計參考集

[English](README.md) · [下載 ZIP](https://github.com/jacbus1/UI-design-reference-public/archive/refs/heads/main.zip)

**第一輯　/　儀表板設計**　·　6 款互動設計　·　19 個設計參考　·　零套件依賴

以兩種 Liquid Glass 風格為起點，比較玻璃、編輯式排版、色塊與高密度格線如何呈現資料。點圖片可查看原尺寸。要操作範例，下載儲存庫的 ZIP，解壓後以瀏覽器打開 [index.html](index.html)。

| 01　Glacier　·　淺色玻璃與投資組合 | 02　Eclipse　·　暗色資產流向 |
|:---|:---|
| [![Glacier · 投資組合](previews/glacier.png)](previews/glacier.png) | [![Eclipse · 資產流向](previews/eclipse.png)](previews/eclipse.png) |
| 比較山景下的半透明面板和實色面板。 | 觀察資產來源、路徑與目的地的視覺順序。 |
| **03　Folio　·　風險覆核簡報** | **04　Tempo　·　運動紀錄** |
| [![Folio · 風險覆核](previews/folio.png)](previews/folio.png) | [![Tempo · 運動紀錄](previews/tempo.png)](previews/tempo.png) |
| 用報刊式大字、細線和窄欄排列案件優先次序。 | 用不同大小的色塊、進度環和柱狀圖組織目標。 |
| **05　Meridian　·　深色玻璃與航班營運** | **06　Relay　·　系統監測** |
| [![Meridian · 航班營運](previews/meridian.png)](previews/meridian.png) | [![Relay · 基礎設施](previews/relay.png)](previews/relay.png) |
| 切換航點，檢查深色玻璃下的航線和數值對比。 | 用等寬數字和單一警示色標示延遲區間。 |

## 如何使用

- 透過 **Liquid Glass、淺色、深色** 篩選風格。按愛心儲存喜愛的版面，收藏只存在目前的瀏覽器。
- 開啟設計，切換時段或航點。按色碼複製單色，或複製整套 CSS 變數。兩款玻璃設計可切換降低透明度。
- 需要單獨展示時，將網址結尾改成 `#demo/glacier`。其他範例代號為 `eclipse`、`folio`、`tempo`、`meridian`、`relay`。
- 收藏介面和設計筆記提供繁體中文及英文。範例保留英文標籤，便於比較排版。所有圖表、數值及航線皆為示意。

## 直接取用

[獨立玻璃面板 CSS](recipes/glass.css) · [六組色票 JSON](recipes/palettes.json) · [儀表板樣式](assets/studies.css) · [原創圖表與場景](assets/studies.js) · [設計索引](assets/catalog.js)

```html
<link rel="stylesheet" href="recipes/glass.css">
<section class="glass night">
  <h2>Portfolio value</h2>
  <strong>$148,260</strong>
</section>
```

移除 `night` 即可使用淺色版，加上 `solid` 則使用實色底。這是以 CSS 與 SVG 實作的網頁視覺研究。製作原生 Apple 介面時，可從下方的 SwiftUI 範例開始。第三方參考只提供連結，原始素材與授權由各來源管理。

## 設計參考

### 材質與表面

- [Apple · Materials](https://developer.apple.com/design/human-interface-guidelines/materials)　區分導覽與內容層次
- [Apple · Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/)　觀察反射、深度與動態
- [Radix · Colors](https://www.radix-ui.com/colors)　選擇易讀的色階
- [Apple · Liquid Glass showcase](https://developer.apple.com/videos/play/meet-with-apple/208/)　比較不同應用程式的玻璃設計
- [Apple · Landmarks](https://developer.apple.com/documentation/swiftui/landmarks-building-an-app-with-liquid-glass)　查看 SwiftUI 原生實作

### 儀表板

**本期選讀　[Token Monitor · Javis603](https://github.com/Javis603/token-monitor)**　｜　[繁體中文介紹及動態示範](https://github.com/Javis603/token-monitor/blob/HEAD/README.zh-TW.md)

比較多個 AI 工具時，先看整體 Token 用量與成本，再查看單一工具的額度與工作階段明細。留意數字、單位和時間範圍在不同畫面如何對應。這是外部開源專案，原作及授權請見上方連結。

- [Highcharts · Dashboards](https://www.highcharts.com/demo/dashboards)　比較不同面板佈局
- [Grafana · Dashboards](https://grafana.com/grafana/dashboards/)　觀察高密度營運監測介面
- [Linear · Dashboards](https://linear.app/docs/dashboards)　研究團隊共享儀表板
- [Linear · Insights](https://linear.app/insights)　比較篩選和資料分組

### 圖表

- [Apple · Charts](https://developer.apple.com/design/human-interface-guidelines/charts)　選擇座標軸與標籤
- [Observable · Lines](https://observablehq.com/plot/marks/line)　比較多組時間序列
- [Observable · Areas](https://observablehq.com/plot/marks/area)　呈現累積變化
- [Observable · Cells](https://observablehq.com/plot/marks/cell)　建立緊湊的熱力圖
- [Ant Design · Charts](https://github.com/ant-design/ant-design-charts)　探索不同圖表類型

### 元件

- [shadcn/ui · Charts](https://ui.shadcn.com/charts)　探索圖表排版
- [Tremor · Components](https://github.com/tremorlabs/tremor)　研究可重用的分析元件

### 無障礙設計

- [W3C · Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)　檢查透明背景上的文字
- [W3C · Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)　檢查圖表標記與焦點提示

## 授權

本庫的原創程式、說明、示範與預覽圖採用 [MIT 授權](LICENSE)。重用時請保留版權與授權聲明。外部連結的內容及第三方商標不在授權範圍內。
