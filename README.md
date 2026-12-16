# Tianlei Zhang 个人主页

[访问网站](https://tianleizhang.wuhanuniversity.cn)。网站使用 Jekyll 和 GitHub Pages，主题基于 Academic Pages / Minimal Mistakes。

## 常用编辑入口

| 想改什么 | 打开哪个文件 |
| --- | --- |
| 网站配置、姓名和作者资料 | [docs/_config.yml](docs/_config.yml) |
| 首页简介、研究兴趣和教育经历 | [docs/_pages/about.md](docs/_pages/about.md) |
| 顶部导航栏 | [docs/_data/navigation.yml](docs/_data/navigation.yml) |
| Research 论文列表 | [docs/_pages/publications.md](docs/_pages/publications.md) |
| 页面布局 | [docs/_layouts/academic.html](docs/_layouts/academic.html) |
| 简历主文件、参考文献、已发布 PDF | [CV_Tianlei.tex](docs/ztlcv/CV_Tianlei.tex) · [ref.bib](docs/ztlcv/ref.bib) · [CV_Tianlei.pdf](docs/ztlcv/CV_Tianlei.pdf) |
| Econ Search、CNKI Search 和嵌入的中图法 | [Econ Search](docs/_pages/econ-search.md) · [CNKI Search](docs/_pages/cnki-search.md) · [中图法](docs/_includes/clc-search.html) |
| Packages 栏目和下载文件 | [栏目页面](docs/_pages/packages.md) · [安装包](docs/files/packages/) |

## 目录结构

- [`docs/`](docs/) 是网站的发布源码。Jekyll 的模板、样式和内容目录都在这里。网页静态资源及搜索索引在 [`docs/assets/`](docs/assets/)，公开下载资料在 [`docs/files/`](docs/files/)，图片在 [`docs/images/`](docs/images/)。CV 的 PDF 与 LaTeX 文件一起放在 [`docs/ztlcv/`](docs/ztlcv/)，对应的网址仍以 `/ztlcv/` 开头。
- [`data/`](data/) 存放本地原始数据和原始照片，[`scripts/`](scripts/) 存放数据和照片的生成脚本。
- [`archive/`](archive/) 存放旧资料、草稿和停用的 Portfolio 内容。
- `local/` 用于本站的预览构建和本地临时文件，已在 Git 中忽略。

## 本地预览

从仓库根目录运行以下命令，在浏览器打开 [http://127.0.0.1:4000/](http://127.0.0.1:4000/)。

```bash
cd docs
bundle install
bundle exec jekyll serve --destination ../local/site
```

只生成构建文件时，在 `docs/` 中运行 `bundle exec jekyll build --destination ../local/site`。修改 `docs/_config.yml` 后需要重启本地预览。

## 更新搜索数据

搜索网页读取 `docs/assets/` 中预生成的 JSON。从仓库根目录运行对应的命令。

| 搜索工具 | 输入 | 命令 | 生成文件 |
| --- | --- | --- | --- |
| CNKI Search | [docs/files/cnki_list.csv](docs/files/cnki_list.csv) | `python3 scripts/build_cnki_search_static_data.py` | [docs/assets/cnki-search/](docs/assets/cnki-search/) |
| Econ Search | `data/source/RePEc_list.csv` | `python3 scripts/build_econ_search_static_data.py` | [docs/assets/econ-search/](docs/assets/econ-search/) |
| 中图法 | 下载的 `clc.json` | `python3 scripts/build_clc_search_data.py /path/to/clc.json` | [docs/assets/clc-search/](docs/assets/clc-search/) |

更新索引时提交相应的生成文件。Econ Search 默认选择第 1–3 档期刊，第 4–5 档可在网页上手动选择。原始照片及网页用图的维护步骤见[摄影文档](scripts/PHOTOGRAPHY.md)。

## GitHub Pages 发布

推送包含 `docs/` 的版本后，在 [Settings → Pages](https://github.com/ynbsztl/ynbsztl.github.io/settings/pages) 选择 **Deploy from a branch**，分支选 `master`，目录选 `/docs`。自定义域名配置在 [docs/CNAME](docs/CNAME)，页面和资源的网址从域名根目录开始。
