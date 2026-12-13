# 部署指南：GitHub 仓库与 Pages

本文件说明如何把这个文档仓发布到 `https://docs.phlumpex.com`。属于运维说明，不包含任何密钥。

> 前置条件：拥有 GitHub 账号；`docs.phlumpex.com` 的 DNS 由 Cloudflare 托管。

## 1. 发布前自检

```bash
cd phlumpex-docs

# 1) 敏感信息扫描，必须通过
node scripts/check-sensitive.mjs

# 2) 确认生成物是最新的（会读取私有仓的 brand.js）
node scripts/gen-products.mjs

# 3) 确认没有未提交改动
git status
```

生成脚本默认读取 `../phlumpex`，如果私有仓路径不同：

```bash
PHX_CODE_REPO=/path/to/phlumpex node scripts/gen-products.mjs
```

## 2. 创建公有仓

**方式 A：网页创建**

1. 打开 <https://github.com/new>
2. Repository name 填 `phlumpex-docs`
3. 可见性选 **Public**（Pages 的免费额度只对公有仓开放）
4. **不要**勾选 "Add a README file"、"Add .gitignore"、"Choose a license"，本仓已有这些文件
5. 点击 Create repository

**方式 B：命令行（需已安装 `gh` 并登录）**

```bash
cd phlumpex-docs
gh repo create phlumpex-docs --public --source=. --remote=origin --push
```

## 3. 推送代码

```bash
cd phlumpex-docs
git add .
git commit -m "docs: initial API reference"
git branch -M main

# SSH 方式（推荐）
git remote add origin git@github.com:<你的用户名>/phlumpex-docs.git
# 或 HTTPS 方式
# git remote add origin https://github.com/<你的用户名>/phlumpex-docs.git

git push -u origin main
```

推送成功后，仓库的 `check` workflow 会自动跑一次敏感信息扫描，在 Actions 页面确认是绿色。

## 4. 开启 Pages（GitHub Actions 部署）

仓库已包含 `.github/workflows/deploy.yml`，推送即自动构建发布，无需手动上传文件。

1. 进入仓库 **Settings → Pages**
2. "Build and deployment" 的 Source 选择 **GitHub Actions**
3. 首次推送后回到 **Actions** 页面，`deploy` 工作流会自动执行三步：
   - `check`：敏感信息扫描，不通过则中止
   - `build`：用 `actions/jekyll-build-pages` 把根目录渲染成静态站
   - `deploy`：发布到 Pages 环境
4. 首次部署完成后，`deploy` 的 job 摘要里会给出站点地址

Source 必须选 **GitHub Actions**。如果仍停留在 "Deploy from a branch"，`deploy` 工作流会在部署阶段报错，提示 Pages 未启用 Actions 部署。

此时可先用默认地址验证内容：

```bash
curl -I https://<你的用户名>.github.io/phlumpex-docs/
```

再打开 `https://<你的用户名>.github.io/phlumpex-docs/products/address-parsing.html` 确认产品页渲染正常。

## 5. 绑定自定义域名

仓库根目录已有 `CNAME` 文件，内容为 `docs.phlumpex.com`，Pages 会自动识别。

**5.1 在 Cloudflare 添加 DNS 记录**

| 类型 | 名称 | 内容 | 代理状态 |
| --- | --- | --- | --- |
| CNAME | `docs` | `<你的用户名>.github.io` | **DNS only（灰色云）** |

代理状态必须是灰色云。开着橙色云时代理会拦截 GitHub 的域名校验和证书签发，表现是 Pages 一直提示 DNS 检查失败。

**5.2 在 GitHub 确认域名**

1. Settings → Pages → Custom domain 填入 `docs.phlumpex.com`，Save
2. 等待 DNS 检查通过（通常几分钟）
3. 勾选 **Enforce HTTPS**，等待证书签发（几分钟到 24 小时）

**5.3 验证**

```bash
dig +short docs.phlumpex.com
curl -I https://docs.phlumpex.com/
curl -I https://docs.phlumpex.com/products/geo-coding.html
```

期望返回 `200`。如果返回 301 到 https 属于正常，跟随跳转即可。

## 6. 后续更新流程

```bash
# 1) 私有仓改了 brand.js 或执行器参数后，重新生成
node scripts/gen-products.mjs

# 2) 本地预览（可选）
#    需要 Jekyll 环境；不装也可以直接推到 GitHub 看效果

# 3) 提交并推送，deploy 工作流会自动重建并发布
git add products README.md
git commit -m "docs: sync product pages"
git push
```

## 7. 常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 自定义域提示 DNS check unsuccessful | Cloudflare 开了橙色云代理 | 改成 DNS only，等生效后重试 |
| 访问 404 | Pages 的 Source 未选 GitHub Actions，或部署工作流失败 | 检查 Settings → Pages 与 Actions 里 `deploy` 的运行记录 |
| 页面没有样式 | `_config.yml` 的 theme 未生效 | 确认文件名是 `_config.yml`、分支是 `main`、目录是 root |
| `.md` 链接点击后 404 | 相对链接插件未生效 | 确认 `_config.yml` 里 `plugins` 含 `jekyll-relative-links` |
| 推送后内容没变 | 浏览器或 GitHub CDN 缓存 | 强刷，或等 1–2 分钟 |
| Actions 的 check 变红 | 文档里出现了敏感串 | 按报错的文件与行号删除对应内容后重新提交 |

## 8. 可选：换成 VitePress

当前用 GitHub Pages 内置的 Jekyll 渲染，零构建、够用。若后续需要搜索、侧边栏、暗色模式：

1. 仓库加 `package.json` 与 `docs/.vitepress/config.mts`
2. 把 `products/*.md` 移到 `docs/` 下
3. 用 `actions/deploy-pages` 的 workflow 替代 "Deploy from a branch"

内容仍然是同一份 markdown，迁移只涉及目录和构建配置，不影响外部链接（保持 `/products/{key}.html` 的路径即可）。
