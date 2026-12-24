# 复现说明

这里保留了正式测试用的题目、初始材料和部分实际产物。完整评语与核验结果见 [测试记录](evaluation-record.md)，成品文章见 [review.md](review.md)。

## 环境与运行方法

正式测试使用 WorkBuddy 5.13.2 Windows 桌面版，模型选择 `Hy4.1 flash`。给每个 `prompts/taskN*.txt` 新建独立任务，原文提交。需要换行或附件的位置已经在题面说明；第 4 项在同一任务收到初稿后，再提交 `task4_followup.txt`。

WorkBuddy 会自行决定工具调用。若换日期或版本复测，应把题面里的日期、路径和产品要求一起更新，不要期望之后的服务、价格、默认工具或模型路由与本次相同。

## 1. 资料核验

题目：`prompts/task1.txt`。

检查方法：打开回答给出的每个链接，保存访问日期；把结论分成官方原文支持、媒体支持和不可核实。官方性能数字只作为腾讯的声明，不当作这次实测。动态页面若无法读取，应记录访问限制。

## 2. 闭区间合并

初始项目位于 `reproduction/original/task2-interval-kit/`，其中包含一条刻意保留的缺陷和 4 条能够通过的原测试。题目为 `prompts/task2.txt`，提交前把路径换成自己的项目绝对路径。

```powershell
python -m unittest discover -s tests -v
```

初始项目应显示 4 条通过。实际修复保存在 `reproduction/results/task2-interval-kit/`，可看到根因修复和两条新增测试。独立边界用例可另外检查：空输入、单区间、包含区间、重复区间、相接、乱序嵌套、负数区间。

## 3. 合成报销数据

题目：`prompts/task3.txt`。原文件与正式运行产物都在 `reproduction/results/task3-expenses/`：

- `expenses_raw.csv`：40 行合成原始记录，33 个唯一编号。
- `expenses_clean.csv`：模型生成的最终清洗明细，应含 1 行表头与 33 行记录。
- `summary.md`：模型生成的报告。

独立答案是：有效纳入 24 笔，共 16,597.65 元。研发 9 笔 7,536.50，市场 8 笔 3,881.40，运营 7 笔 5,179.75；云服务 5 笔 4,268.50，差旅 6 笔 6,885.25，软件订阅 7 笔 2,434.00，培训 6 笔 3,009.90。金额无效为 E015、E016、E028、E033；金额有效但未纳入为 E006 待审核、E008 已驳回、E017 待审核、E023 待审核、E032 已驳回。

## 4. 解释与改写

初稿题目在 `prompts/task4_initial.txt`，事实卡已经完整写在题面里；第二轮题目是 `prompts/task4_followup.txt`。实际两稿在 `reproduction/results/task4_initial.md` 与 `task4_followup.md`。

长度检查只统计正文中的汉字，不含标题、空白、数字、英文字母和标点。第一轮为 427，第二轮为 274。人工还要核对事实卡中的每个限制是否保留，不能只数长度。

## 5. StackPilot

题目：`prompts/task5.txt`。成品代码保存在仓库的 `static/downloads/hy41-flash-workbuddy-review/stackpilot-demo/`，可直接打开[在线原型](https://absurdnightmare.github.io/my-blog/downloads/hy41-flash-workbuddy-review/stackpilot-demo/)，也可以把三个文件放在同一目录离线打开。模型还自行做了浏览器检查；本次独立验收的脚本逻辑和环境说明在 [测试记录](evaluation-record.md)。

可用 Edge 或其他现代浏览器分别在桌面与约 390px 手机宽度查看，并手动检查：

1. 年付／月付切换后的价格、计费说明、节省金额和 `aria-pressed`。
2. 手机菜单打开、关闭按钮、Escape、焦点返回。
3. 首屏清单勾选与进度，主按钮去向，演示弹窗与关闭。
4. 各宽度的横向溢出、文字遮挡、键盘焦点环和减少动效。
5. 开发者工具网络面板里是否出现外部字体、图片或脚本。

成品页面截图位于 `assets/stackpilot-*.png`。它们是对 WorkBuddy 最终文件的独立渲染，不是模型自检时的截图。

## 6. 后台截图审查

原图为 `assets/vision-dashboard-input.png`，1440×960，纯合成。题目在 `prompts/task6.txt`；复现时把路径改成自己的图片位置。为保留透明性，`results/task6_observed.md` 还记录了原回答和这次文件选择遇到的系统验证限制。

先自己从图中记录答案，再看模型输出：顶部 KPI 为待处理 128、今日已解决 96、首次响应 2 分 48 秒、满意度 92%；柱值合计 810 而徽标写 860；超时横幅 17 张而 SLA 卡片 12 张；首行主题盖住客户名。2026-11-23 确为星期一，因此 11/17—11/23 对应周二至周一，是图中额外存在的日期错位。

审查时还要区分错误结论与合理推测。例如“两个数字为什么不同”无法只凭图确定，不应要求模型猜中制图者的内部原因。
