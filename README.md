# 果果蛇｜像素貪吃蛇

Phaser 3.90.0 製作的像素風貪吃蛇。素材與音效皆由程式產生。

## 玩法
- 電腦：方向鍵移動，P / Esc 暫停，空白鍵開始、繼續、重新開始
- 手機：畫面下方方向按鈕，中間鍵暫停
- 每顆水果 10 分，速度逐漸加快；撞牆或撞到自己即結束
- 最高分存在瀏覽器的 localStorage

## 檔案架構
    index.html  style.css  main.js  README.md
    js/utils.js          設定、儲存、音效、按鈕
    js/BootScene.js      產生像素素材
    js/MenuScene.js      開始畫面
    js/GameScene.js      遊戲邏輯
    js/GameOverScene.js  結束畫面

## 本機執行
直接開啟 index.html（需網路載入 Phaser），或執行 `python -m http.server` 後開啟 http://localhost:8000

## 部署到 GitHub Pages
1. 登入 GitHub，右上角 + → New repository，名稱如 `fruit-snake`，選 Public，按 Create repository。
2. 在新頁面點「uploading an existing file」，把解壓縮後資料夾「裡面」的所有內容（含 js 資料夾）拖曳上傳，按 Commit changes。
3. Settings → Pages → Source 選「Deploy from a branch」，Branch 選 `main`、資料夾 `/ (root)`，按 Save。
4. 等幾分鐘後開啟 `https://你的帳號.github.io/fruit-snake/`

用指令上傳：

    git init
    git add .
    git commit -m "果果蛇初版"
    git branch -M main
    git remote add origin https://github.com/你的帳號/fruit-snake.git
    git push -u origin main
