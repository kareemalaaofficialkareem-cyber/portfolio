Kareem Alaa portfolio — structure

Public files (these are what go into the GitHub repo):
  index.html      markup, Arabic is the default language
  style.css       colours in :root, palette A is data-theme="a" on <html>
  app.js          rendering logic; reads the JSON files in content/
  content/        ALL editable content, one file per section:
                    hero.json, film.json, works.json, about.json, services.json, contact.json
  .pages.yml      editor configuration for Pages CMS (hidden file - it must reach the repo root)
  assets/         posters, videos, about photo

Editing: app.pagescms.org -> sign in with GitHub -> pick the repo -> edit forms -> Save.
Every save is a commit; GitHub Pages republishes automatically (up to ~10 minutes).

Local preview: python3 -m http.server 8000 then open http://localhost:8000
(file:// will not work: the page loads its content with fetch)

Categories: cat is one of edit (مونتاج), motion (موشن), ai (AI).
Videos: mp4, keep each under 45 MB.

ملاحظة عن .pages.yml: الملف مخفي لأن اسمه بيبدأ بنقطة. لو مش ظاهر بعد الرفع،
شوفه من GitHub نفسه في جذر المستودع. من الماك: Cmd+Shift+.   من ويندوز: View > Hidden items.
