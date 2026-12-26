+++
date = '2026-12-24T16:30:00+08:00'
lastmod = '2026-12-24T17:52:00+08:00'
draft = false
title = '腾讯新模型 Hy4.1 flash 测评'
summary = '低配版 Gemini Helium？不用钱就是神！'
tags = ['AI', '大模型', 'WorkBuddy']
keywords = ['Hy4.1 flash', 'WorkBuddy', '模型测评', 'Claude Sonnet 5.6', 'Deepseek v4.1 flash']
featured = false
+++

> 测试日期：2026-12-24 · WorkBuddy 5.13.2 · Windows 桌面版
> 模型名称：**Hy4.1 flash**

12 月 24 日，腾讯官方账号发布了 [Hy4.1 flash](https://news.qq.com/rain/a/20261224A09H9500)。官方文章说，这次重点改进了日常工作、前端编程和电脑操作，并称公测自愿反馈中速度提升 25%、总 Token 消耗减少 30% 以上。不过这些都是官方数据，我的实测大家慢慢看。

打开 WorkBuddy，模型列表里已经能选到它，还标着限时免费。对我这种快月底了没啥大米饭的人来说薅羊毛确实舒嫩啊。

我这次是让 Deepseek v4.1-flash 作为主考官，设计了六个不长、但结果比较容易核对的任务：查资料、修代码、清数据、改写技术文章、设计响应式页面，以及审查一张有问题的后台截图。然后让 Codex 驾驶大肥鱼，利用 Computer Use 派发任务并进行测评。

先说结论：**它给我的感觉有点像 Gemini Helium 那种，就是做任务很快，然后闷头做一下刷地给你结果，但是复杂任务还是会偷懒。** 以下是这次测试的记录。

## 六个小测试

- **资料核验｜部分完成。** WorkBuddy 显示 1 分 38 秒，端到端 102 秒。核心发布、价格和入口有官方依据；部分精确规格未能独立复核，篇幅也略长。
- **代码修复｜完成。** 显示 48 秒，端到端 53 秒。一行修复命中根因，原有和新增测试全过。
- **数据整理｜完成。** 显示 48 秒，端到端约 57 秒。33 条明细逐行正确，24 笔有效记录合计 16,597.65 元。
- **解释与改写｜完成。** 两轮分别显示 33 秒、13 秒，端到端约 40 秒、16 秒。两稿分别为 427、274 个汉字，事实和限制保留完整。
- **前端设计｜完成。** 显示 4 分 45 秒，端到端约 292 秒。风格完整、响应式和交互可用；部分小控件未达到它自述的 44px。
- **图片审查｜完成。** 显示 1 分 43 秒，端到端 117 秒。读出全部指标，发现三处预设问题，还额外发现日期与星期错位。

总的来说速度确实是快，而且完成程度都挺不错的，如果大家平常轻度使用我觉得完全足够。加上还限时免费到 2027 年 1 月 31 日，我说实话，抓紧用上吧，日常办公来说真不赖。

其实本来是 AI 测完写了一堆东西在这里，但是我觉得太繁琐也没啥意思，大家如果感兴趣可以通过下面的材料自己做测试。

复现材料：[测试记录与边界说明](https://github.com/AbsurdNightmare/my-blog/blob/master/content/blog/hy41-flash-workbuddy-review/evaluation-record.md) · [完整题目、样本与检查方法](https://github.com/AbsurdNightmare/my-blog/blob/master/content/blog/hy41-flash-workbuddy-review/reproduction.md)。你也可以直接打开 WorkBuddy 生成的 [StackPilot 在线原型](https://absurdnightmare.github.io/my-blog/downloads/hy41-flash-workbuddy-review/stackpilot-demo/)。

## 建模比赛

我最感兴趣的还是建模这一块的实力。因为我本人最近也是很沉迷这个 godot 的游戏开发，经常会要大模型进行一个建模。加上我自己主力军还是 Deepseek，所以总感觉这个大肥鱼视觉效果还有很长的路要走。

所以我又找了一位主考官 Claude Sonnet 5.6。它出的题有三道，我就挑了第一道建模场景“灯塔小岛”作为考题。我把提示词贴在这里，大家想试试的话可以直接拿去用：

> 你是一名资深 three.js 工程师兼 3D 场景设计师。请完成下面的场景。
> 技术要求：
> 1. 只输出一个完整的 HTML 文件，保存后双击即可在浏览器运行。
> 2. 用 importmap 从 https://cdn.jsdelivr.net/npm/three@0.160.0/ 引入 three.js 和 OrbitControls。
> 3. 禁止任何外部模型、图片、贴图和字体，全部用代码生成。
> 4. 支持鼠标旋转和缩放，窗口大小变化时自适应。
> 5. 物体之间的位置和比例要合理，不能有明显的悬浮、穿模。
> 6. 代码必须完整，不许用“此处省略”之类的占位。
> 题目中列出的每一项都必须实现，在此基础上可以自由发挥。

> 做一个低多边形风格的海上灯塔小岛：
> - 有起伏波浪的海面，形状不规则的岛屿和礁石
> - 红白相间的灯塔，带环形走廊、栏杆、玻璃灯室和旋转光束
> - 一座亮窗小木屋、一条带桩子的栈桥、一艘随波浪起伏的小船
> - 至少 20 棵树、5 只扇动翅膀盘旋的海鸥
> - 按钮切换白天和夜晚，过渡要平滑，夜晚有星空和灯光

接下来是参赛的四个模型：

- Hy4.1 flash
- Deepseek v4.1 flash（国模之光）
- Kimi-K3.2-flash
- MiniMax-M4

所有选手统一用 WorkBuddy，思考强度都是 High，标准是完成度、个人观感、用时、大小和消耗额度这五个方面。

下面按照时间顺序逐个介绍成果：

### Claude Sonnet 5.6

> 用时：1m23s · 消耗额度：免费 · [作品查看](https://absurdnightmare.github.io/my-blog/downloads/hy41-flash-workbuddy-review/lighthouse/claude-sonnet-5-6.html)

完成度很高，Anthropic 虽然很遭人骂但是美学这块没得说，顶中顶。整个场景里面沙滩，岩石到草地的过渡，场景的光影效果，还有昼夜切换的丝滑，海上光照随着灯塔的移动，设计感拉满了。这也是我第一次用 Claude 的模型建模，确实是不愧人们的评价。

### Hy4.1 flash

> 用时：10m3s · 消耗额度：免费 · [作品查看](https://absurdnightmare.github.io/my-blog/downloads/hy41-flash-workbuddy-review/lighthouse/hy4-1-flash.html)

其实还是挺惊喜的。作为四个国模中最早交卷并且还是限时免费，我觉得能做到这个程度值得夸赞了。当然就像我上面说的，它就像 Gemini Helium，快，但是就是感觉很多地方偷懒了。比如说岩石就是几个三角面拼都没拼接好，灯塔的窗户和门变成垂直插在上面，还有沙滩分层居然在岩石的上面。不过整个海面的流动感，房屋的炊烟这些我觉得都可圈可点，综合来说这个级别的模型里算是很优秀的答卷。

### Kimi-K3.2-flash

> 用时：19m56s · 消耗额度：48.23 · [作品查看](https://absurdnightmare.github.io/my-blog/downloads/hy41-flash-workbuddy-review/lighthouse/kimi-k3-2-flash.html)

这位选手比 Hy4.1 flash 多用了将近一倍的时间，不过答卷当然更加优秀。它的细腻程度我觉得甚至优于 Claude Sonnet 5.6，灯塔的光末尾是发散的，Sonnet 那种是圆形，海面上也有映射，然后小鸟的建模我觉得也更好，还是全场唯一一个做了全场环绕功能的。硬要说的话就是树林的设计太密集了，看着有点压抑。不过综合用时和额度，Kimi-K3.2-flash 这个模型应该是当之无愧的国产建模 Top 1了，性价比拉满了。

### MiniMax-M4

> 用时：34m46s · 消耗额度：194.85 · [作品查看](https://absurdnightmare.github.io/my-blog/downloads/hy41-flash-workbuddy-review/lighthouse/minimax-m4.html)

这位选手我差点都不想聊了。一下子干了我快200的额度不说，答卷其实没有特别优秀的感觉，而且看起来像是蒸馏了 Claude，这个色彩给我的感觉太像了。说说具体的问题，房子都快嵌到地面里了，然后沙土和石壁混在一起，交错设计很奇怪，还有海面的多边形太锐利了，观感很差。直接拉完了。

### Deepseek v4.1 flash

> 用时：40m11s · 消耗额度：112.81 · [作品查看](https://absurdnightmare.github.io/my-blog/downloads/hy41-flash-workbuddy-review/lighthouse/deepseek-v4-1-flash.html)

作为相处很久的模型，我对大肥鱼还是太了解了。特别是更新到 1214 之后，可以很明显感觉到现在雷霆大思考出现得更多了。其实它挺快就做出来了，但是后面一直在大思考然后大检查。好吧，比起 MiniMax 还是便宜，久一点就久一点吧。

说回考题上，精细程度应该是参赛选手里面最细致的一个了，就是那种你一眼可以看出不一样的。无论是小屋的复杂度，灯塔的复杂度，还是地面的起伏设计，天上的云，确实很细节。美中不足就是公式化的夜晚海面光亮，重复的看久了我有点晕。

好啦测评完这个栏目，不知道大家是怎么觉得的，可以在评论区聊一聊你们觉得设计最好的大模型。

## 总结

今天的主角 Hy4.1 flash 在我这反正是过关了，毕竟不可能拿一个 flash 模型 10 分钟的产物去大战国模之光 40 分钟的产物，或者 Sonnet 美学帝的实力。最重要的，免费！就是神！让所有人都用得上的就是好模型。

有什么问题和分享欢迎发邮件到：**10245101421@stu.ecnu.edu.cn**，我们下一期不见不散！
