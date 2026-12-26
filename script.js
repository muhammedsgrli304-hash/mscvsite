// Файл лаунчера должен называться MCSV-Launcher.exe и лежать в папке file.
// Ссылка Discord и репозиторий лаунчера уже добавлены в index.html.
const downloadLink = document.getElementById("download-link");
downloadLink.addEventListener("click", (event) => {
  // Если файл ещё не загружен в папку file, браузер покажет ошибку 404.
  // После добавления MCSV-Launcher.exe скачивание заработает автоматически.
});
