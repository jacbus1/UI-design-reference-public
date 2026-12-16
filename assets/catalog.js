const studies = [
  ['glacier','Glacier','Liquid Glass','Portfolio','投資組合','light glass',['#152F50','#225BD2','#B5D6EF','#EAF5FC'],'Keep the landscape visible between panels. A milky backing under the balance and chart protects the numbers from changes in the background.','讓山景從面板之間透出。金額和折線下方加一層乳白色底，避免背景明暗干擾讀數。'],
  ['eclipse','Eclipse','Night mode','Asset flows','資產流向','dark',['#101018','#AB97FF','#DFFB82','#37344C'],'Reserve the brightest colour for the destination under review. Use curve width and amounts together so readers can compare flows.','把最亮的顏色留給正在檢視的目的地，同時用線寬和金額比較資產流向。'],
  ['folio','Folio','Editorial','Risk review','風險覆核','light',['#F8F5EA','#164C3C','#CE6437','#D3D2C1'],'Give the most important number a headline and the supporting details a narrow column. Thin rules keep the reading order clear.','把關鍵數字當成報刊標題，補充資料放在窄欄。以細線引導閱讀順序。'],
  ['tempo','Tempo','Bento','Activity','運動紀錄','light',['#211D29','#F8B1CD','#C2AFFD','#D7F591'],'Each coloured block answers one question. Put units beside values and pair circular progress with a numeric target.','每個色塊回答一個問題。數值旁標示單位，進度環同時顯示數字目標。'],
  ['meridian','Meridian','Liquid Glass','Air operations','航班營運','dark glass',['#041F37','#0D4D74','#75ECFC','#F5D494'],'Float flight details above the route diagram. Keep the lines visible around the panel and repeat the selected route in text.','航班資料浮在航線圖上方，線條從面板周圍延伸，並用文字重述所選航線。'],
  ['relay','Relay','Swiss grid','Infrastructure','基礎設施','light',['#F5F5F3','#121313','#FF5621','#C7CCC8'],'Align labels and tabular numbers on a strict grid. Use one signal colour for delays and keep the rest of the history quiet.','標籤與等寬數字沿格線排列。只用一種醒目顏色標示延遲，保持歷史資料簡潔。']
].map(([id,name,style,area,zh,tags,colors,note,cn],i)=>({id,name,style,area,zh,tags,colors,note,cn,num:'0'+(i+1)}));
const refs=[
["Apple · Materials","https://developer.apple.com/design/human-interface-guidelines/materials","Surfaces","Separate navigation from content"],
["Apple · Meet Liquid Glass","https://developer.apple.com/videos/play/wwdc2025/219/","Surfaces","Study reflection, depth and motion"],
["Apple · Charts","https://developer.apple.com/design/human-interface-guidelines/charts","Charts","Choose labels and axes"],
["W3C · Text contrast","https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html","Accessibility","Check text on translucent surfaces"],
["W3C · Non-text contrast","https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html","Accessibility","Test chart marks and focus indicators"],
["Observable · Lines","https://observablehq.com/plot/marks/line","Charts","Compare time series"],
["Observable · Areas","https://observablehq.com/plot/marks/area","Charts","Show cumulative change"],
["Observable · Cells","https://observablehq.com/plot/marks/cell","Charts","Build a compact heat map"],
["shadcn/ui · Charts","https://ui.shadcn.com/charts","Components","Explore chart layouts"],
["Radix · Colors","https://www.radix-ui.com/colors","Surfaces","Pick usable colour ramps"],
["Highcharts · Dashboards","https://www.highcharts.com/demo/dashboards","Dashboards","Compare panel layouts"],
["Tremor · Components","https://github.com/tremorlabs/tremor","Components","Study reusable analytics components"],
["Ant Design · Charts","https://github.com/ant-design/ant-design-charts","Charts","Explore chart types"],
["Grafana · Dashboards","https://grafana.com/grafana/dashboards/","Dashboards","Study dense operations screens"]
];
refs.push(
 ['Apple · Liquid Glass showcase','https://developer.apple.com/videos/play/meet-with-apple/208/','Surfaces','See how apps adapt glass to different content'],
 ['Apple · Landmarks','https://developer.apple.com/documentation/swiftui/landmarks-building-an-app-with-liquid-glass','Surfaces','Explore a native SwiftUI implementation'],
 ['Linear · Dashboards','https://linear.app/docs/dashboards','Dashboards','Study a shared team dashboard'],
 ['Linear · Insights','https://linear.app/insights','Dashboards','Compare filters and grouping in context'],
 ['Token Monitor · Javis603','https://github.com/Javis603/token-monitor','Dashboards','Compare AI token usage, costs, limits and session details']
);
const resourceZh=['區分導覽與內容層次','觀察反射、深度與動態','選擇座標軸與標籤','檢查透明背景上的文字','檢查圖表標記與焦點提示','比較多組時間序列','呈現累積變化','建立緊湊的熱力圖','探索圖表排版','選擇易讀的色階','比較不同面板佈局','研究可重用的分析元件','探索不同圖表類型','觀察高密度營運監測介面','比較不同應用程式的玻璃設計','查看 SwiftUI 原生實作','研究團隊共享儀表板','比較篩選和資料分組','比較不同 AI 工具的用量、費用、額度與工作階段明細'];
