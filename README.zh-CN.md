# 双栏文件树

桌面端 Dock 插件。第一栏显示笔记本和子文件夹，第二栏显示当前选中位置中的文档。

## 构建

运行 `pnpm install`，然后运行 `pnpm run build`。构建会生成用于思源集市的 `package.zip` 和供 GitHub Release 使用的 `dist/` 目录。

## 本地安装

将 `package.zip` 解压到工作空间的 `data/plugins/siyuan-two-pane-filetree` 目录，然后在思源插件设置中启用。停用插件后会恢复内置文件树。

插件支持文件夹导航、刷新和打开文档。原生文件树的拖放、多选和右键菜单暂不包含在插件中。
