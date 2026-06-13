# 小型程序员服务单页网站

这是一个用于展示闲鱼小型程序员服务的纯静态单页网站，适合介绍 Python 自动化、Excel 表格整理、网页公开数据采集、批量处理等服务。页面包含服务介绍、价格参考、服务选择器、自动生成咨询模板、合作流程、演示案例、服务边界和常见问题。

页面带有轻动态功能：用户选择服务后，会自动生成咨询模板、参考套餐和建议补充材料；补充说明会写入模板；选择内容会自动保存在当前浏览器，方便客户回到页面继续复制。

## 如何本地打开

直接双击 `index.html` 即可在浏览器打开。

也可以在当前目录启动一个本地静态服务：

```bash
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

## 如何修改服务内容

- 页面文字和模块结构在 `index.html` 中修改。
- 页面颜色、卡片、间距、移动端适配在 `styles.css` 中修改。
- 服务选择器、咨询模板实时更新和复制功能在 `script.js` 中修改。

常见修改位置：

- 修改服务分类：编辑 `index.html` 里的 `#services` 区域。
- 修改价格套餐：编辑 `index.html` 里的 `#pricing` 区域。
- 修改咨询模板文案：编辑 `script.js` 中的 `buildTemplate()` 函数。
- 修改参考套餐规则：编辑 `script.js` 中的 `estimatePlan()` 函数。
- 修改建议补充材料：编辑 `script.js` 中的 `buildChecklist()` 函数。
- 修改主色调：编辑 `styles.css` 顶部的 `:root` 变量。

## 如何部署到 GitHub Pages

1. 新建一个 GitHub 仓库。
2. 上传 `index.html`、`styles.css`、`script.js`、`README.md`。
3. 进入仓库的 `Settings`。
4. 找到 `Pages`。
5. 在 `Build and deployment` 中选择 `Deploy from a branch`。
6. Branch 选择 `main`，目录选择 `/root`。
7. 保存后等待 GitHub Pages 生成访问链接。

如果已经在本地使用 Git，可以提交后推送到 GitHub：

```bash
git add index.html styles.css script.js README.md
git commit -m "Create service landing page"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

## 如何部署到 Vercel

1. 登录 Vercel。
2. 点击 `Add New Project`。
3. 导入包含本项目文件的 GitHub 仓库。
4. Framework Preset 选择 `Other` 或保持默认静态项目设置。
5. 点击 `Deploy`。
6. 部署完成后使用 Vercel 提供的网址访问。

## 闲鱼使用建议

闲鱼详情页建议放网站截图和服务说明，不建议强行引导站外交易。客户私聊后，可以让客户复制网站里的咨询模板来描述需求，方便快速判断能不能做、多少钱、多久完成。

交易尽量走闲鱼平台，降低沟通和交易风险。不要承接破解、爆破、绕过验证码、盗号、刷量、爬取隐私信息、买卖个人信息、灰产引流等违法违规用途。
