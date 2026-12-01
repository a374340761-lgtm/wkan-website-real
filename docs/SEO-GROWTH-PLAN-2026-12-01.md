# WaiKwan 日均 1,000 次 Google 搜索展示执行计划

2026 年 12 月 1 日。按 12 周安排，先做英文采购页面。适用于 waikwantent.com 的 Google Web 搜索。将 28 天累计 28,000 次展示设为中期目标，每周同时看主营采购词点击和有效询盘。负责人可以由同一人兼任，时间从实际开始日计算。

## 一、基线和缺口

数据来自 12 月 1 日下载的 Search Console 工作簿，筛选为 Web、过去三个月。全站数据取 Chart 表，最近完整日期为 11 月 29 日。

| 时间 | 展示 | 日均 | 点击 | CTR | 展示加权平均排名 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 8 月 30 日至 11 月 29 日，92 天 | 18,050 | 196.2 | 96 | 0.53% | 10.8 |
| 10 月 5 日至 11 月 1 日，前 28 天 | 3,874 | 138.4 | 30 | 0.77% | 8.8 |
| 11 月 2 日至 11 月 29 日，最近 28 天 | 4,168 | 148.9 | 27 | 0.65% | 15.1 |
| 11 月 23 日至 11 月 29 日，最近 7 天 | 1,318 | 188.3 | 6 | 0.46% | 21.5 |

- 最近 28 天展示增加 **7.6%**，点击少 3 次。排名是不同查询的加权组合，需在同一查询、页面、国家和设备切片里判断单词升降。最近 7 天较前一周多 577 次展示；先查来自哪类页面及市场，再决定是否扩大投入。
- **9 月 23 日达过 1,358 次，点击为 0**。这是 92 天中唯一超过 1,000 的一天，最高连续 7 天日均约 402。当前距 28 天目标差 **23,832 次**，目标约是近期基线的 **6.7 倍**。
- `b2b custom canopy manufacturers 16x16 inch specifications` 单词三个月 **5,465 展示、1 点击、平均第 2.74 位**，规模相当于全站同期展示的 30.3%。仓库 7 月记录里也出现过同一查询。措辞、规模和点击结构使它值得单独监测，具体来源尚不确定。先从近期逐日导出确认实际发生时段和落地页。另核查 `oem tiktok backdrop containers`（330 次、0 点击）和 `a.d.t03`（281 次、0 点击，先核实是不是型号）。`no moq` 相关两个帐篷词合计 165 次、0 点击，先让销售确认样品和量产的适用条件。
- 三个月美国占 **64.7% 展示、18 次点击**，中国 898 次展示、15 次点击，加拿大 355 次、6 次点击，桌面端占 89.1% 展示。这支持先核对美国英文采购词、保留中英文已表现页面，再结合询盘价值决定扩展市场。美国或桌面的展示是否集中于上述查询，要用交叉数据确认。
- Queries 表可见项合计 **9,514 展示、10 点击**，页面表合计 **19,153 展示、99 点击**。Google 会隐藏部分查询，页面和站点聚合口径也不同。目标使用站点总量，意图分析使用有明细的查询行。若要估算某条查询占比，取独立的站点总量和同口径的该精确词数据。用查询排除筛选后，匿名查询也可能被排除。
- Pages 表的 413 个有展示 URL 中，273 个三个月各只有 1–5 次展示。先把点击、采购意图和资料最齐的页面做好。少量展示本身无需删除 URL，也不足以证明某个语言或型号有足够市场需求。

[Google 的数据筛选与聚合说明](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive) · [Search Console API 数据指南](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data) · [本项目历史基线](GSC-BASELINE-2026-07.md)

## 二、先建立关键词和页面的对应关系

拿现有 GSC 导出做起点，首周补最近 28 天和前 28 天的页面查询交叉数据。没有 API 权限时，在 GSC 用精确页面筛选后导出 Queries，优先下表前六项，再用国家和设备交叉核实疑点。可以先用下列词做验证，页面归属以加入筛选后的数据为准。

| 优先级 | 页面或页面组 | 三个月页面表现 | 先做的改动 |
| --- | --- | --- | --- |
| P0 | [帐篷制造商](https://www.waikwantent.com/custom-canopy-tent-manufacturer.html) | 8,219 展示、20 点击、4.8 位 | 单页核实异常词贡献和真实工厂词。首屏让经销商看到可选架型、样品与量产条件、印刷与包装入口，以及真实生产证据。优先更新实证内容，标题等查完保留点击词后再试。 |
| P1 | [SEG 灯箱](https://www.waikwantent.com/seg-light-box-manufacturer.html) | 703、6、11.4 | 用 WK-IS004 等已核实型号列出框深、外尺寸、单/双面、画面更换、灯条和电源、装箱、可换配件。提供公开的选型和印刷资料，关联型号并预填 RFQ。 |
| P1 | [便携展架](https://www.waikwantent.com/portable-display-systems.html) | 1,293、0、13.4 | 展示量大，先审查页面实际查询。按布展需求区分 tension fabric、pop-up、SEG 和整套 booth，列真实搭建尺寸、运输方式和适用案例。若实际展示主要来自不相关词，则延后改标题，先做好有信号的子品类。 |
| P1 | [铝合金折叠架](https://www.waikwantent.com/aluminum-folding-tent.html) 与 [10×10](https://www.waikwantent.com/10x10-pop-up-canopy-tent.html) | 503、2、11.9；119、0、21.0 | 铝架页负责架型、兼容性和零部件，10×10 页负责整套选型。已有四种 3×3 架的重量、箱规等对比，在现有表上增加已验证型号链接、架体与整套重量区别、配件兼容和适用场景。 |
| P1 | [印刷 OEM](https://www.waikwantent.com/seo/custom-printed-canopy-tent-manufacturer-oem-china.html) 与 [印刷落地页](https://www.waikwantent.com/custom-printed-canopy-tents.html) | 418、4、28.5；377、1、38.8 | OEM 页聚焦工艺、定稿、打样和量产。另一页聚焦屋顶、围眉、侧墙的组合与使用场景。提供实际工艺图和独立印刷刀模，先试分工及内链。 |
| P2 | [帐篷类型](https://www.waikwantent.com/tent-type.html) 与 [采购指南](https://www.waikwantent.com/canopy-tent-buying-guide.html) | 类型页 355、2、10.8 | 类型页回答类型和用途，采购指南回答选架、报价、包装。加入 10×10、10×15、10×20 与对应公制规格、净占地与选型注意事项。核对真实尺寸及商用规格命名，不把约等同的英制和公制标称当成精确换算。 |
| P2 | [英文沙滩旗](https://www.waikwantent.com/beach-flag-supplier.html)、[中文沙滩旗](https://www.waikwantent.com/zh/beach-flag-supplier.html)、[旗杆底座](https://www.waikwantent.com/flag-pole-and-base-manufacturer.html) | 261、2、8.4；281、3、6.2；117、1、9.0 | 选型表写旗面尺寸、装配高度、杆径及连接方式、单透/双面、底座适用地面、杆和底座互配、箱规。视频演示真实组件。中英文按各自搜索用词写。 |

**开工词表。** 三个月已见 `folding tent supplier` 102 次、平均 6.72，`custom tent manufacturer` 89 次、1 点击、18.81，`canopy tent factory` 17 次、1 点击、15.00，`oem promotional tent` 42 次、19.48。选型词 `types of canopy tents` 68 次、1 点击、9.68。SEG 从 `seg fabric lightbox`（44、26.59）及 `seg lightbox manufacturer`（16、20.19）起步。便携架的 `portable trade show display`（62、37.39）和 `portable display kits for events`（26、16.46）进入核查。旗帜查询里 `沙滩旗` 55 次、2 点击，`羽毛旗` 44 次、1 点击。先选 **12–20 个词簇**，按产品真实可供、采购意图、已获展示和内容差距排序。

**页面合并条件。** 首页、采购指南、帐篷总页、pop-up 页和几个 SEO 落地页已有部分重叠。记录重点词簇同期各 URL 表现，查看两期是否反复换主页面、各自有没有独立查询、引用或询盘。先让内容和内链有明确分工，如果仍明显重复且无独立贡献，再决定是否 301，合并时同步内链、sitemap 和受影响语言。

## 三、同行做法和可用的公开数据

公开页面能验证规格披露、模板、报价流程与站点布局。第三方流量是估算，同行真实 Search Console 展示需要站点授权。

| 对标 | 公开证据 | WaiKwan 可以做到的动作 |
| --- | --- | --- |
| 中国帐篷 OEM | DTENT 公布 30/40 mm 钢架、40/50 mm 六角铝架以及样品条件。Golden Mouth 公开不同架型重量、箱规和装柜信息。 | 对 3–4 个已核实型号发布同口径对照，写清样品、批量和不同包装的适用条件。用自己的照片、尺寸和箱规。[DTENT](https://www.displaytent.net/custom-pop-up-canopy/) · [Golden Mouth](https://advertisingflagbanners.com/custom-event-tents-10x10/) |
| 美国帐篷品牌 | TentCraft 有按尺寸分类的入口和印刷模板。Eurmax 把从客户确认效果图到生产的流程写在商品页。 | 把尺寸页、架型页、印刷页和询价入口串起来。公开经确认的起订量与周期起算点，具体报价由销售通过询盘提供。[TentCraft 10×10](https://tentcraft.com/sizes/10x10) · [规格文件](https://tentcraft.com/hubfs/TentCraft%20MONARCHTENT%20Standard%20Sizes%20%20Specs.pdf) · [Eurmax](https://www.eurmax.com/products/10x10-custom-logo-printed-canopy-tent) |
| 旗帜 | Vispronet 区分印刷面与组装高度，展示旗杆、底座和单双面。 | 自制一张型号兼容表，覆盖草地、硬地、室内等使用场景，并把兼容底座直接连到对应型号。[Vispronet](https://www.vispronet.com/feather-flags/) |
| 灯箱与展架 | Expomax 按框深与展位配置展示灯箱。Orbus 的 10 ft 套件公开 SKU、配件箱、运输数据、安装说明和设计资料。 | 首发一款灯箱、一个真实展架套件的 PDF 规格书与安装文档，在 HTML 保留对比表，PDF 加版本日期与来源页链接。[Expomax](https://www.expomax.com.cn/landpage_SEG_Lightbox.html) · [Orbus](https://www.orbus.com/hybrid-pro-10ft-modular-backwall-kit-05) |
| 经销商 | ExcelTent 提供无品牌效果图、盲发等条款。Zingerle 有区分分销与贴牌的合作申请。 | 复用现有 reseller 页面，明确实际可供样品、贴牌范围、包装、区域和询价流程。先和销售确定能长期兑现的条款。[ExcelTent](https://exceltent.com/) · [Zingerle 申请文件](https://zingerle.group/US%20Assets/Documents/Zingerle-Group-Partner-Application-2024.pdf) · [WaiKwan reseller](https://www.waikwantent.com/seo/custom-canopy-tent-factory-for-reseller-programs.html) |

Similarweb 的 2026 年 9 月 Orbus 样本估算显示，桌面直接访问约为 69.58%，自然搜索是第二大来源，公开可见的五个搜索词均为品牌相关。它可以帮助判断渠道结构，无法换算为任何同行的 GSC 展示。公开结果抽样已覆盖供应商、10×10、SEG、类型选型。正式跟踪时，用固定国家、语言、设备和日期复查 Google 结果形态，并记录前十里的 OEM、零售、指南、视频和 AI 功能。采购词、零售词分别判断，避免把零售品牌作为同口径询盘对手。[Similarweb Orbus](https://www.similarweb.com/website/orbus.com/)

**数据采集办法。** 用 Keyword Planner 按美国、加拿大、英国、澳大利亚分别导出 Google 搜索近 12 个月的历史词量，以 GSC 实词和同行页面为种子。中文目前可先用中国、香港及台湾的 GSC 查询和销售记录。按近似变体去重，标注地区、B2B/零售意图、对应页面和季节。用 Trends 拉过去五年对照季节曲线，各批保留同一个有量的锚词，例如 `pop up canopy`，比较 10×10、feather flag、SEG lightbox 等方向。Trends 值是相对热度，低量词可能显示 0。当前计划未取得目标市场的 Keyword Planner 导出，扩张额度要用实际词量和初期增长结果回算。[Keyword Planner](https://support.google.com/google-ads/answer/3022575) · [Google Trends 数据口径](https://support.google.com/trends/answer/4365533)

## 四、12 周怎么做

### 第 1 周　量清楚和验收已有发布

1. **SEO，半天至一天。** 拉站点按日数据、重点 URL 两期查询、前述异常词按日和国家设备切片。保留原工作簿。建立记录字段 `start_date, end_date, page, query, country, device, impressions, clicks, position, intent, published_at`，并给每个词簇标指定页面和竞争页面。对 16×16 查询建立一个固定对照报表，周报同时显示全站原始计数和已识别主营采购词计数。
2. **开发，半天至一天。** 本次检查时本地 main 落后已有的 `origin/main` 引用一个提交。先核对生产部署版本。仓库远端引用已有 WK-T30、WK-T40、WK-T50 静态页和 Cloudflare 重定向实现。验收旧 `sku=2001/2002/2003` 英文和中文样本，确认 301 指向同语种、目的页 200、自 canonical、归因参数按预期保留、旧地址未保留在发布后的 sitemap。抽检其他语言并运行已有重定向检查。本次公网研究工具无法访问这些样本，生产部署状态待直连核验。
3. **SEO 与开发，半天。** 抽 20 个 URL 做 GSC URL Inspection，覆盖主厂页、SEG、便携展架、旗帜、尺寸页、静态 SKU、旧路由、关键翻译页和历史未收录页。记录是否收录、Google 选择的 canonical、最后抓取时间和 sitemap 归属。11 月 25 日旧报告的 1,049 个 sitemap URL 通过公开 HTTP 与标签检查，可用于对照。页面收录和 Google 选择的 canonical 以 GSC 为准。
4. **销售与开发，半天。** 复用已有 `begin_lead`、`contact_click`、`generate_lead`、`file_download`，在 GTM 和 GA4 DebugView 核对生产标签。用内部授权的测试走通落地页、SKU 预填、移动端、服务器成功回执和销售收件。成功只计一次，WhatsApp、电话、邮件点击单独看。有效询盘由销售按产品匹配、批量采购意向、有可回联系方式确认。统计自然搜索落地页维度的询盘，GSC 查询维度在聚合层对照。

[既有 SEO 实施记录](product-seo-rollout.md) · [URL Inspection API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) · [GSC 与 GA4 数据口径](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console)

### 第 2–4 周　发布第一批有采购价值的内容

1. **工厂与销售准备事实。** 从现有规格库和 49 份已清点的表里提取 3–4 个帐篷配置、1 个灯箱型号。逐项验收型号、单位、适用规格、框架净重、整套净重、毛重、箱规、包装图片、起订量、样品与量产的周期起算点。420D/400D、WK-T40-P3×4.5 尺寸不一致交工厂签字确认。只公开对外字段；来源表里的成本、客户与报价在内部留存。
2. **内容与开发发布两批。** 第一批做制造商与 10×10/铝架之间的分工和内链。第二批做 SEG 型号表与 PDF。英文内容先跑通，先同步确有展示或业务需要的中文版。每次修改用现有静态或生成源文件，保留旧 URL，记录发布时间及版本。每批包含一个证据块、一个型号对照和一个预填 RFQ。
3. **完成两件可销售复用的资产。** 优先做「10×10 架型和箱规对照 PDF」和「WK-IS004 规格/安装或画面模板」。补一组自有实拍和短演示，展示接头、印刷、组装或包装。HTML 显示购买判断所需的主要事实，附件给采购转发。把现有产品视频、工厂图片和已有彩页用起来，检查素材与公开授权。
4. **移动端验证。** 旧的单次本地 Lighthouse 记录曾出现首页 LCP 约 14.1 秒、制造商页 6.2 秒、SEG 约 5.9 秒。用同地区、设备模拟和网络配置对生产首页、三个关键页和 RFQ 各测三次取中位数，查看 LCP 元素和请求链。确认问题后才改首图尺寸、优先级或画廊预留空间。CrUX 有 URL 字段就用 URL 级，无数据可看源站级或继续用实验室测试。[CrUX 方法](https://developer.chrome.com/docs/crux/methodology) · [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

### 第 5–8 周　验证方向并扩大覆盖

- 便携展架有采购需求时，做 **实际展位方案对照**，比如背墙、柜台、是否背光、包装和更换画面的成本因素。优先用现有便携展架和 tension fabric 页面。旗帜做一组旗面、杆、底座的兼容性资产，关联零件与替换说明。印刷页补真实工艺和首个经过同意的客户案例，拿不出公开授权时可用内部演示件。
- 英文先拓两个可核实的选型方向，比如尺寸与架型比较、布展套装。仅在新词簇需要独立页面、现有页无法清楚回答且能提供一手资料时新增。对 `event canopy tent`、`printed canopy sidewalls`、`replacement canopy top` 等扩量候选，先确认实际产品、兼容范围与 SERP 需求。替换顶布可以先测试一张实际适配表，记录 3.000 m 与 3.048 m 的区别，补实测接头、角位及架宽。旗杆、底座和灯箱维护可复用现有专题与装箱规格页。
- 外部推广从真实商家关系开始。复查现有广交会、APPPEXPO、SIGN CHINA 名录和工厂新闻，区分可访问品牌提及与公开可点击来源。用现有经销商或活动案例做 5–10 个候选，优先争取主办方档案补站点、合作方案例引用或产品规格书链接。登记来源页、状态、目标页和引荐访问。可先完成资料和草稿，实际联系需由销售或获得授权的人发送。[现有外部来源台账](../reports/backlinks/source-registry.md) · [APPPEXPO 展商入口](https://exhibitor.apppexpo.com/gyz/index.html) · [广交会展商查询](https://exhibitor.cantonfair.org.cn/#/publishSum)
- 增量渠道可用 Advanced Textiles Expo 的买家类别找经销商和活动供应商。用 ImportYeti 的公开美国海运样本复核企业是否采购相近品类，再回到品牌网站核对。只用这组数据判断渠道匹配，保密提单、陆运和空运会形成覆盖缺口。[Advanced Textiles Expo](https://advancedtextilesexpo.com/exhibit/) · [ImportYeti 数据说明](https://www.importyeti.com/our-data)
- 可复用一条安装视频到 YouTube 或已有社媒，标题描述明确型号和安装用途，链接回对应资料页。Bing 搜索与 AI 引用、Google 的 Generative AI 展示单列诊断。Google 已把这类展示包含在相应总报表里，独立报表不加入 Web 总计第二次。[Google 生成式 AI 搜索报表](https://support.google.com/webmasters/answer/16984139)

### 第 9–12 周　根据数据决定下一批

- 如果两个完整观察窗口显示高意图词簇有增长，下一批把同类规格页、配件和案例复制到需求已验证的产品线上，再按询盘与搜索信号选 1–2 个现有语言版本深化。
- 若展示增长来自低相关查询，复核对应页面和搜索意图，内容优先仍按相关点击和询盘分配。若相关展示上升但点击未动，查看实际 SERP 文案、排名区间和搜索结果形态，再测试标题/首屏。若点击有但询盘漏失，排查表单、报价条件和当地交付预期。
- 优先处理已上线页面收录延迟或错误 canonical。发现大面积 404、错误跨语言跳转或 RFQ 失效时回退或修复当批。12 周末复算增长来源、目标缺口与资源投入，用结果决定继续扩量的品类和市场。

## 五、把 1,000 次目标拆成能验证的工作

以下用 149/日起算，给出 **需要实现的净增分配**。各类按预先约定的词簇归属，避免重复记功。待拿到各簇自身的 28 天基线后更新。

| 增量方向 | 日均净增规划 | 每 28 天净增 |
| --- | ---: | ---: |
| 帐篷工厂、OEM、印刷、经销商采购 | +200 | +5,600 |
| 帐篷尺寸、架型与选型 | +250 | +7,000 |
| SEG、便携展架和布展套件 | +220 | +6,160 |
| 旗帜、底座和配件 | +130 | +3,640 |
| 其他已验证市场或品类 | 约 +51 | +1,432 |
| 合计 | **约 +851** | **+23,832** |

这组数字用于验证量级，后续按实测词量和表现调整。例如，仅帐篷尺寸方向要增加 7,000/28 天，在假设可拿到 30% 的新增展示机会时，约需要 23,300 次同窗口、去重后的相关搜索机会，且既有展示和季节要单独考虑。若实际只拿到 10%，需要约 70,000 次机会。按 GSC 已有词簇表现校准这个参数。若市场容量撑不起，转向相邻的比较型、零部件或套件需求，重新分配预算。按目前 0.65% CTR，1,000 展示对应约 6.5 点击/日，订单价值还取决于询盘和成交率。

| 闸门 | 时间 | 通过条件 |
| --- | --- | --- |
| 数据与收录 | 第 1 周 | 两期数据可比，核心 URL 有索引证据，发布前后版本可追踪，RFQ 能到销售 |
| 第一批发布 | 第 4 周 | 英文首批可访问，正确 canonical，公开规格签核，询价字段和下载可用 |
| 扩量决策 | 第 8 周 | 有至少一个发布后的完整 28 天窗口时，比较目标词簇和相近未改页面；样本小或未重新抓取则延长观察 |
| 复盘 | 第 12 周 | 报告站点 28 天原始展示、主要词簇趋势、非品牌采购点击和自然搜索有效询盘，解释哪些动作继续 |
| 达标 | 数据稳定时 | 两期独立的 28 天窗口各达 28,000 展示，并记录噪声占比、采购词点击和询盘 |

**每周固定动作。** 用已完成日期，更新站点 7 天与 28 天、核心 URL × 查询组、国家/设备、有效询盘及变更记录。周度方向观察可用 250/日、500/日、1,000/日三个检查点（对应 7,000、14,000、28,000/28 天）。每个检查点确认新增来自若干真实词簇，有采购相关点击跟上。拒绝以某一天峰值加大预算。首月可用约 4–6 个工作日的内容、技术和工厂协同时间实施首批，其他页面随数据扩展。

## 六、开源工具与数据选用

| 资源 | 什么时候用 | 产出 |
| --- | --- | --- |
| 官方 Search Analytics API + Python 客户端 | 首月，站主给只读授权后。对 `sc-domain:waikwantent.com` 用 `type=web`、`dataState=final`、`dimensions=["date"]` 单跑站点总量。URL × 查询按日期抓取必要样本，再按国家和设备补查。API 日期按美国太平洋时间，按指南分页。 | 可重复生成周报与页面机会表的 CSV。只有 Excel 时先手动导出。 [API 指南](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data) · [GitHub 客户端](https://github.com/googleapis/google-api-python-client) |
| 现有脚本、Advertools、Playwright | 检查自站发布和小样本公开页面。先用仓库 `validate-seo.py`、`validate-architecture.mjs`、`validate-structured-data.mjs`、`deploy/product-redirects/check.mjs`。如使用现有线上爬虫，先检查输出文件是否覆盖旧报告。 | URL 状态、canonical、语言、sitemap、入口和浏览器询价记录。公开同行取少量代表页并遵循抓取规则。[Advertools](https://github.com/eliasdabbas/advertools) · [Playwright](https://github.com/microsoft/playwright) |
| Lighthouse CI 与 CrUX | 取得可重复的生产基线后，用 CI 做少量模板页回归。 | 移动端关键页面性能历史，附现场数据的可用范围。[Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) · [PageSpeed Insights](https://pagespeed.web.dev/) |
| 同行 sitemap、Common Crawl 和 extruct | 在已挑的同行域名上补产品、指南、下载模板的发现；旧页面可在 Common Crawl 样本中追踪，JSON-LD 可用 extruct 抽查。 | 同行页面类型和附属资料清单。抓取记录的数量只反映样本覆盖。[Common Crawl URL Index](https://commoncrawl.org/url-index) · [extruct](https://github.com/scrapinghub/extruct) |
| Keyword Planner、Google Trends | 第 1 周用公开研究和账户可用数据做词簇验证。优先用 Trends UI 导出，官方 API 目前为申请制 Alpha。 | 地区词量区间、季节及候选长尾；`pytrends` 仓库已经归档，长期流程用官方渠道。[Trends API](https://developers.google.com/search/apis/trends) · [pytrends](https://github.com/GeneralMills/pytrends) |
| Search Console BigQuery 批量导出 | 多市场和词簇监测需要更细长期历史时再启用，核对持续导出和费用。 | 授权后的长期明细管道。 [Google 批量导出说明](https://developers.google.com/search/blog/2023/02/bulk-data-export) |

GitHub 用来保存分析代码、公开规格资产的版本和验证脚本。GSC 授权、原始业务数据、客户报价和联系方式留在私有渠道。普通产品页靠可抓取内链、正确的 sitemap 与正常索引流程；Google Indexing API 适用于满足条件的招聘及直播页。询价型页面只使用能证明的结构化数据字段。若同产品实际支持在线购买，再单独评估 Merchant Center。SEO 优先预算分给真实产品资产、收录和转换。批量生成相似页、购买链接、模拟搜索、伪造价格与评论都不列入提升展示的预算。[Google Indexing API](https://developers.google.com/search/apis/indexing-api/v3/using-api) · [Product 结构化数据](https://developers.google.com/search/docs/appearance/structured-data/product) · [Google 搜索垃圾内容政策](https://developers.google.com/search/docs/essentials/spam-policies)

## 七、开始执行时的第一张工单

1. 建一份最近两期的页面－查询数据，首先补帐篷制造商、SEG、便携展架、10×10、铝架、印刷 OEM。确认 16×16 异常查询的日期和页面，把它从采购词优先级表中移出。
2. 查 3 个架型的线上迁移，选 20 个 URL 记录 GSC 收录。验收一个带型号的自然落地页询价。
3. 销售给出目前最想卖的 3 个帐篷架型和 1 个灯箱 SKU。工厂核实公开字段和图片。根据结果排首个 PR，只改能核实的内容、购买路径和内链。
4. 以首个 PR 发布时间建立复盘窗口。下一次评估优先回答三个问题：实际查询是否匹配、客户能否从选型到报价、新覆盖是否带来更多相关点击。

## 首批本地实施记录

- 11 种语言的 10×10 页已接通六种 3 × 3 米配置的询价，以及三个架型详情。制造商和铝架页链接到同语种比较表或型号。新资料使用现有型号、净重和箱规，轻量 PU 面料规格待工厂确认。
- 11 种语言的 SEG、WK-IS004、便携展架和旗帜页已补型号选型、画面或配件信息，以及带页面来源的同语种询盘入口。[帐篷框架对比表](../output/pdf/WaiKwan-3x3-canopy-frame-comparison.pdf)和 [WK-IS004 规格单](../output/pdf/WaiKwan-WK-IS004-specifications.pdf)为中英双语。各语言网页提供本地语言规格，下载入口标明附件语言。公开页面和规格单按无价格要求制作。
- 上线验收仍需确认生产 GitHub Pages 版本和 Cloudflare Worker 的三个旧 SKU 跳转，再在 GSC 检查实际索引，并用标记清楚的测试询价核对销售收件。工厂需提供 WK-IS004 对应画稿模板、确切电气配置和外箱数据，之后才能发布这些字段。
