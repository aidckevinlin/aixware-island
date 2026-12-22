# AIxWARE 智造探索島

一個可直接部署到 GitHub Pages 的純前端展場互動小遊戲。沒有框架、沒有後端，也不需要建置步驟。

## 本機預覽

直接開啟 `index.html` 即可；若瀏覽器限制本機行為，可在此資料夾執行：

```bash
python3 -m http.server 8080
```

然後開啟 `http://localhost:8080`。

## GitHub Pages

將此資料夾推送到 GitHub repository 後，在 **Settings → Pages** 選擇從 `main` branch 的根目錄部署即可。

## 可調整內容

在 `app.js` 的 `missions` 物件修改三座島的名稱、情境、題目與選項；視覺色彩則集中在 `style.css` 最上方的 CSS 變數。
