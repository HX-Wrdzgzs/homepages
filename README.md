# HX-Wrdzgzs · mizuki.top

个人网站，使用原生 HTML、CSS 与 JavaScript，托管在 Cloudflare Pages。

## 部署

- 生产分支：`main`
- 构建命令：留空
- 输出目录：`/`

## 页面

- `index.html`：个人介绍、部分作品、相册预览、相关站点与友链
- `projects.html`、`projects.js`：项目目录；支持搜索、分类、分页与快速了解
- `projects/*.html`：项目详情与源代码入口
- `photos.html`：相册
- `journal.html`：旧照片页面的兼容跳转
- `about.html`：个人介绍与兴趣
- `notices.html`：服务公告及原始历史记录
- `site-v2.css`、`site-v2.js`：统一站点界面、响应式导航及北京时间
- `404.html`：找不到页面时的返回入口

原有样式和脚本保留在仓库中供历史版本兼容，新页面仅使用新版公共资源。修改静态资源时同步更新页面引用版本参数。

## 许可

[MITNC-1.0](LICENSE)。本许可仅覆盖 HX-Wrdzgzs 持有版权的原创站点代码和文档。不授予第三方商标、照片、字体、嵌入内容或链接目标的权利。
