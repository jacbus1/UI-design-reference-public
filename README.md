# UI design reference

[繁體中文](README.zh-Hant.md) · [Download ZIP](https://github.com/jacbus1/UI-design-reference-public/archive/refs/heads/main.zip)

**Vol. 01 · Dashboard studies** · Six interactive layouts · 19 design references · No dependencies

Compare translucent panels, editorial type, colour blocks and dense grids using simulated data. Download the ZIP, extract it and open [index.html](index.html) in a browser. The demos work offline. Select a preview below to see it at full size.

| **01 · Glacier · Portfolio** | **02 · Eclipse · Asset flows** |
|:---|:---|
| [![Glacier · Portfolio](previews/glacier.png)](previews/glacier.png) | [![Eclipse · Asset flows](previews/eclipse.png)](previews/eclipse.png) |
| Keep the landscape visible between panels. A milky backing under the balance and chart protects the numbers from changes in the background. | Reserve the brightest colour for the destination under review. Use curve width and amounts together so readers can compare flows. |
| **03 · Folio · Risk review** | **04 · Tempo · Activity** |
| [![Folio · Risk review](previews/folio.png)](previews/folio.png) | [![Tempo · Activity](previews/tempo.png)](previews/tempo.png) |
| Give the most important number a headline and the supporting details a narrow column. Thin rules keep the reading order clear. | Each coloured block answers one question. Put units beside values and pair circular progress with a numeric target. |
| **05 · Meridian · Air operations** | **06 · Relay · Infrastructure** |
| [![Meridian · Air operations](previews/meridian.png)](previews/meridian.png) | [![Relay · Infrastructure](previews/relay.png)](previews/relay.png) |
| Float flight details above the route diagram. Keep the lines visible around the panel and repeat the selected route in text. | Align labels and tabular numbers on a strict grid. Use one signal colour for delays and keep the rest of the history quiet. |

## Explore the collection

- Filter by Liquid Glass, light or dark. The heart saves a study in your current browser.
- Open a study to change the time range or route. Try **Reduce transparency** in Glacier and Meridian to compare the same numbers against an opaque background.
- Select a swatch to copy its colour, or copy the whole palette as CSS variables.
- To show one study by itself, open `index.html#demo/glacier`. Substitute `eclipse`, `folio`, `tempo`, `meridian` or `relay` for the other layouts.
- Select **繁中** for Traditional Chinese navigation and design notes. The dashboards keep their English labels so that the typography stays consistent.

## Reuse the designs

[Glass panel CSS](recipes/glass.css) · [Six palettes in JSON](recipes/palettes.json) · [Dashboard styles](assets/studies.css) · [SVG scenes and charts](assets/studies.js) · [Catalogue](assets/catalog.js)

```html
<link rel="stylesheet" href="recipes/glass.css">
<section class="glass night">
  <h2>Portfolio value</h2>
  <strong>$148,260</strong>
</section>
```

Remove `night` for the light variant. Add `solid` for an opaque background.

## Design references

### Surfaces

- [Apple · Materials](https://developer.apple.com/design/human-interface-guidelines/materials) · Separate navigation from content
- [Apple · Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/) · Study reflection, depth and motion
- [Radix · Colors](https://www.radix-ui.com/colors) · Pick usable colour ramps
- [Apple · Liquid Glass showcase](https://developer.apple.com/videos/play/meet-with-apple/208/) · See how apps adapt glass to different content
- [Apple · Landmarks](https://developer.apple.com/documentation/swiftui/landmarks-building-an-app-with-liquid-glass) · Explore a native SwiftUI implementation

### Dashboards

- [Highcharts · Dashboards](https://www.highcharts.com/demo/dashboards) · Compare panel layouts
- [Grafana · Dashboards](https://grafana.com/grafana/dashboards/) · Study dense operations screens
- [Linear · Dashboards](https://linear.app/docs/dashboards) · Study a shared team dashboard
- [Linear · Insights](https://linear.app/insights) · Compare filters and grouping in context
- [Token Monitor · Javis603](https://github.com/Javis603/token-monitor) · Compare AI token usage, costs, limits and session details

### Charts

- [Apple · Charts](https://developer.apple.com/design/human-interface-guidelines/charts) · Choose labels and axes
- [Observable · Lines](https://observablehq.com/plot/marks/line) · Compare time series
- [Observable · Areas](https://observablehq.com/plot/marks/area) · Show cumulative change
- [Observable · Cells](https://observablehq.com/plot/marks/cell) · Build a compact heat map
- [Ant Design · Charts](https://github.com/ant-design/ant-design-charts) · Explore chart types

### Components

- [shadcn/ui · Charts](https://ui.shadcn.com/charts) · Explore chart layouts
- [Tremor · Components](https://github.com/tremorlabs/tremor) · Study reusable analytics components

### Accessibility

- [W3C · Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · Check text on translucent surfaces
- [W3C · Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · Test chart marks and focus indicators

## License

The original code, documentation, demos and previews are available under the [MIT License](LICENSE). Keep the copyright and permission notice when reusing them. Linked materials and third-party trademarks are outside this license.
