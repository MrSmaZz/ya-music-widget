# Я.Сердечко / Ya.Heart — Yandex Music PiP Like Widget

![Preview](assets/preview.jpg)

**[RU]**
### Зачем это нужно?
Когда играет «Моя волна» в Яндекс Музыке, во время игры или работы **не видно, стоит ли уже лайк на текущем треке**, и приходится сворачивать игру или переключаться на вкладку браузера.

**Я.Сердечко** решает эту проблему: расширение открывает компактное плавающее окно поверх всех окон (на базе **Document Picture-in-Picture API**), где сразу видно:
- **Стоит ли уже лайк (❤️ / 🤍)** — и позволяет поставить лайк или дизлайк в один клик, не сворачивая игру.
- **Исполнителя и название трека**, а также кнопки **«Пауза / Воспроизведение»** и **«Следующий трек»**.
- **Автоматическая тёмная и светлая тема** — виджет сам подстраивается под системную тему оформления Windows / браузера.


### Лайфхак для игр с Microsoft PowerToys
С помощью утилиты **Grab And Move** в **Microsoft PowerToys** (удерживая клавишу `Win` + левая кнопка мыши) можно сдвинуть верхнюю часть виджета с текстом за верхний край монитора — поверх игры останется только аккуратная полоска из 4 кнопок (`👎 ⏸ ⏭ ❤️`).

### Установка (Chrome / Edge / Яндекс Браузер / Brave)
1. Скачайте репозиторий (`Code` → `Download ZIP`) и распакуйте архив в любую папку.
2. Откройте в браузере страницу расширений: `chrome://extensions/` (или `browser://extensions/`).
3. Включите **«Режим разработчика»** (переключатель в правом верхнем углу).
4. Нажмите **«Загрузить распакованное расширение»** и выберите папку **`extension`** внутри распакованного архива.
5. Откройте [Яндекс Музыку]https://music.yandex.ru/) и нажмите кнопку **«📌 Мини-виджет»** в верхней панели:

   <img src="assets/button.jpg" width="159" alt="Кнопка Мини-виджет">

---

**[EN]**
### What problem does it solve?
When listening to Yandex Music ("My Vibe") while gaming or working, **you can't tell whether the current track is already liked** without alt-tabbing back to the browser.

**Ya.Heart** solves this by creating an always-on-top mini-player via the **Document Picture-in-Picture API**:
- **Instant Like status (❤️ / 🤍)** — see right away if a song is already liked, or hit **Like / Dislike** in one click without leaving your game.
- **Artist & track title**, plus **Play / Pause** and **Next track** controls.
- **Automatic Dark & Light theme** — the widget seamlessly adapts to your Windows / browser system theme settings.


### Gaming Tip with Microsoft PowerToys
With **Grab And Move** enabled in **Microsoft PowerToys** (hold `Win` + Left Mouse Button), you can slide the upper text area just past the top edge of your monitor — leaving only a sleek 4-button control bar (`👎 ⏸ ⏭ ❤️`) floating over your game.

### Installation (Chrome / Edge / Yandex Browser / Brave)
1. Download this repository (`Code` → `Download ZIP`) and extract it to any folder.
2. Open your browser's extensions page: `chrome://extensions/` (or `browser://extensions/`).
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the **`extension`** folder inside the extracted archive.
5. Open [Yandex Music](https://music.yandex.com/) and click **«📌 Мини-виджет»** in the top bar.


|              Свернутая тёмная тема / Dark Theme              |                  Светлая тема / Light Theme                   |
| :----------------------------------------------------------: | :-----------------------------------------------------------: |
| <img src="assets/preview2.jpg" width="320" alt="Dark Theme"> | <img src="assets/wpreview.jpg" width="320" alt="Light Theme"> |
## License

MIT License — free to use and modify.
