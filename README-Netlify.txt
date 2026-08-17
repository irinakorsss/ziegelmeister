Гибкий кирpich — тестовая копия для Netlify
==========================================

Эта папка собирается скриптом scripts/build-netlify.py:
  • оптимизированные изображения (меньший вес, быстрее загрузка)
  • исправленные пути к файлам для Linux-сервера (Netlify)
  • папка «Полный каталог» для catalog.html

Что НЕ включено (намеренно):
  • brand/, brand2/
  • Гибкие материалы.pdf (~40 МБ) — кнопки скачивания оставлены
  • .docx и служебные файлы

Пересборка из основного проекта:
  python3 scripts/build-netlify.py

КАК ЗАГРУЗИТЬ НА NETLIFY
------------------------

1. https://app.netlify.com → проект ziegelmeister-test
2. Deploys → перетащите всю эту папку
3. Дождитесь Published
4. Site configuration → General → Project visibility → Public

Проверьте:
  • главная — блок «Варианты», каталог, галерея
  • /catalog — 28 цветов
  • скорость загрузки картинок

Ссылка: https://ziegelmeister-test.netlify.app/
