# 小憨 · DeepSeek Harness 窗口桌宠

![小憨挥手](assets/preview.png)

小憨会在你工作时托腮思考，等你确认时挥手，顺利收工时蹦一下。遇到错误就歪歪头，取消或拒绝不会庆祝。

## 安装

在有图形界面的 DeepSeek Harness 里打开「插件 → 添加插件」，保留安装源「npm 官方源」，粘贴下面的包名，核对后点击「安装」。如果出现重启提示，先保存手头的工作再重启 DSH。

```text
dsh-plugin-xiaohan
```

* 无需安装 Git。想固定版本可填 `dsh-plugin-xiaohan@0.2.0`。[查看 npm 包](https://www.npmjs.com/package/dsh-plugin-xiaohan)。
* 已经装了同名本地试验版或旧版，请先卸载旧插件再添加。无需另装小憨桌面程序。
* 如果 npm 源暂时没有这个版本，在同一个「添加插件」框粘贴下方压缩包地址即可，不需要 Git。也可去 [下载页](https://github.com/Kang-gg/dsh-plugin-xiaohan/releases/tag/v0.2.0) 下载 ZIP，解压到长期保存的位置，在同一个输入框里填含有 `package.json` 的目录绝对路径。安装后保留该目录。

```text
https://github.com/Kang-gg/dsh-plugin-xiaohan/archive/refs/tags/v0.2.0.tar.gz
```

## 通过「发现」安装

如果习惯从列表安装，打开「插件 → 实验性插件 → 自定义插件索引」，在「发现 → 添加索引源」填入下面的地址。搜索「小憨」，确认来源和版本后安装。两种方法选一种即可。

```text
https://raw.githubusercontent.com/Kang-gg/dsh-plugin-xiaohan/main/index.json
```

## 跟小憨玩

- 单击打招呼。按住小憨拖动换位置。右键或双指辅助点按可调大小、切换气泡、收起。点「憨」叫她回来。
- 位置、大小、气泡开关与收起状态保存在当前界面本地。系统开启减少动态效果时保留静态形象和提示。
- 汇总插件启动后收到的会话状态。多任务时优先提示等待确认，未完成的其他任务会继续显示思考。请回到 DSH 自己的界面处理确认。
- 只在 DSH 图形窗口里显示，无系统级悬浮窗。Windows 与 macOS 使用同一份 JS 和动画资源。已在 Windows 的 DSH 0.4.0-rc.2 Web 界面验证，macOS 实机待验证。不支持纯终端界面。

## 数据和署名

宿主端按会话 ID 在内存中区分任务，只把空闲、思考、等待、完成、出错五种状态传给界面。气泡是预设短句，不读取聊天正文、文件内容或截屏，不发起模型请求，不启动独立网络服务。

制作 **InTrepiD** · Q 版形象来源 [是七夏呀_](https://space.bilibili.com/56734192)。同人插件，非 DeepSeek 官方作品。详见 [素材与依赖说明](NOTICE.md)。
