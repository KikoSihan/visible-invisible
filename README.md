# Visible / Invisible

**Queer Lives on the Margins of Chinese and American Cinema**

这是 Wix 原站的静态迁移版。仓库根目录是首页，影片页位于 `films/`，Explore 地图位于 `about/`。页面、图片、字体和预告片均随项目提供，日常浏览无需 Wix 服务。影片详情页中的访谈和延伸阅读链接仍指向原出版方。

## 部署到 GitHub Pages

1. 解压缩，将压缩包**内的文件与文件夹**上传到 GitHub 仓库的 `main` 分支根目录。确认 `index.html` 和隐藏文件 `.nojekyll` 都在根目录。
2. 在仓库打开 **Settings → Pages**。在 **Build and deployment → Source** 选 **Deploy from a branch**。
3. 选择 **main** 和 **/(root)**，点击 **Save**。部署完成后，打开 Pages 设置页显示的网址。

所有站内路径都使用相对地址，支持 GitHub Pages 的仓库子路径。网站可直接部署，无需安装依赖或运行构建命令。

## 在电脑上预览

在项目根目录运行 `python3 -m http.server 8000`，然后打开 [http://localhost:8000](http://localhost:8000)。

## 修改内容

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页、策展陈述、精选影片和预告片 |
| `films/index.html` | 五部影片的详情、原有影片锚点及延伸阅读 |
| `about/index.html` | Explore 地图、旗帜和七个地点弹窗 |
| `assets/site.css` | 移动端菜单、弹窗、媒体与焦点样式 |
| `assets/site.js` | 移动端菜单和地图弹窗交互 |
| `assets/base.css`、`assets/index.css`、`assets/films.css`、`assets/about.css` | 从公开原站保留的页面布局与排版 |
| `assets/media/` | 图片和网站预告片 |
