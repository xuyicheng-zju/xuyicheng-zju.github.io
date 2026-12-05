# xuyicheng-zju.github.io

Personal academic homepage for **Yicheng Xu**, Ph.D. student at the APRIL Lab, Zhejiang University.

## Deploy to GitHub Pages

1. Create a public repository named `xuyicheng-zju.github.io` under `https://github.com/xuyicheng-zju`.
2. Push this directory to `main`:

```bash
git init -b main
git add .
git commit -m "Initial personal academic homepage"
git remote add origin git@github.com:xuyicheng-zju/xuyicheng-zju.github.io.git
git push -u origin main
```

3. In GitHub repository settings → **Pages**, select **Deploy from a branch** → `main` / `/ (root)`. Your site will be live at `https://xuyicheng-zju.github.io/`.

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```
