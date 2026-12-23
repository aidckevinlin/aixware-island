# AIxWARE 智造探索島

一個可直接部署到 GitHub Pages 的純前端互動診斷遊戲。使用者依序回答 6 個製造現場痛點，系統會依選擇推薦最適合優先導入的 AI 應用島：AOI 瑕疵檢測、設備預知保養、智慧排程或能源最佳化。

## 本機預覽

直接開啟 `index.html` 即可；若瀏覽器限制本機行為，可在此資料夾執行：

```bash
python3 -m http.server 8080
```

然後開啟 `http://localhost:8080`。

## GitHub Pages

將此資料夾推送到 GitHub repository 後，在 **Settings → Pages** 選擇從 `main` branch 的根目錄部署即可。

## 可調整內容

在 `app.js` 的 `missions` 陣列修改六關的名稱、情境、題目與選項；每個選項第二個值（如 `aoi`）是對應的推薦類型。推薦文案與 PoC 建議集中在 `recommendations` 物件；視覺色彩則集中在 `style.css` 最上方的 CSS 變數。
