/**
 * 在线 AI 教程。功能与套餐可能变化，文章以官方文档为准并持续复核。
 */
export interface OnlineAiSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}
export interface OnlineAiPost {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  date: string;
  readTime: string;
  sections: OnlineAiSection[];
  officialLinks: { label: string; url: string }[];
}
export const onlineAiPosts: OnlineAiPost[] = [
  {
    slug: 'chatgpt-workflow-guide',
    title: 'ChatGPT 实用工作流：从临时提问到长期项目',
    summary: '用项目、文件、搜索与深度研究组织持续性任务，建立可复用的 AI 工作流程，而不是每次从空白对话开始。',
    tags: ['ChatGPT', '工作流', '效率'],
    date: '2026-12-08',
    readTime: '8 分钟',
    sections: [
      { heading: '先把任务分成三类', paragraphs: ['临时问题适合普通对话；需要反复积累资料的工作适合建立项目；需要多来源查证并形成报告的任务，再考虑深度研究。不要为了使用功能而增加步骤，工具应当服务任务。'] },
      { heading: '用项目保存长期上下文', paragraphs: ['为一个持续目标建立独立项目，例如“每周内容选题”“产品研究”或“客户方案”。把稳定的背景资料、参考文件和项目指令放在一起，后续对话就能围绕同一组上下文继续推进。', '项目适合整理相关聊天、文件和指令；团队共享能力及可用额度会因账号套餐和工作区设置而异。'] },
      { heading: '把深度研究留给复杂问题', paragraphs: ['当问题需要比较多个来源、核实时间线或形成有引用的报告时，使用深度研究。先写清研究目标、时间范围、必须覆盖的来源和交付格式，再检查报告中的引用是否真的支持结论。', '简单定义、单篇文章摘要或一次性文案通常不需要深度研究，普通搜索或直接对话更快。'] },
      { heading: '一套可以复用的任务指令', paragraphs: ['你可以把下面这段作为项目指令的起点，再按具体业务补充限制：'] , bullets: ['目标：说明最终要解决的问题与交付物。', '背景：列出受众、产品、已知事实和不能改变的条件。', '过程：先列计划；不确定的信息标记出来；关键结论给出来源。', '格式：明确字数、结构、语气、表格或文件格式。', '验收：检查事实、链接、数字、遗漏项，并列出仍需人工确认的内容。'] },
      { heading: '隐私与事实核验', paragraphs: ['上传文件前先确认是否包含客户隐私、账号凭据或受限制数据。对价格、政策、版本、医疗和法律等高影响信息，不要只凭模型回答；回到原始来源核对日期、适用范围和上下文。'] }
    ],
    officialLinks: [
      { label: 'ChatGPT 功能概览', url: 'https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview' },
      { label: 'ChatGPT Projects 使用说明', url: 'https://help.openai.com/en/articles/10169521-projects-in-chatgpt' }
    ]
  },
  {
    slug: 'claude-workflow-guide',
    title: 'Claude 怎么用更高效：项目、Artifacts 与编程协作',
    summary: '理解 Claude 的项目上下文、Artifacts 输出和代码协作场景，建立适合写作、分析与开发的工作方法。',
    tags: ['Claude', 'Artifacts', '编程'],
    date: '2026-12-08',
    readTime: '7 分钟',
    sections: [
      { heading: '先判断任务属于哪一类', paragraphs: ['长文档分析、资料归纳和方案推演，重点是提供足够背景与明确验收标准；需要生成可反复查看或调整的内容时，关注 Artifacts；涉及代码时，把需求、仓库结构、运行方式和测试结果一起交代。'] },
      { heading: '项目上下文怎么组织', paragraphs: ['把同一主题的背景资料、术语、目标受众和长期约束集中管理。每次开始新任务时，补充本轮变化，而不是把所有历史聊天重新粘贴一遍。资料较多时，明确告诉模型优先参考哪些文件，以及遇到冲突时如何处理。'] },
      { heading: 'Artifacts 适合什么输出', paragraphs: ['对于需要独立查看或迭代的内容，例如小型交互原型、图表、文档草稿或代码片段，Artifacts 一类的独立工作区比散落在聊天里的长文本更易审阅。复杂项目仍应把源文件保存到正式仓库，并通过版本管理记录修改。'] },
      { heading: '让 AI 参与编程但保留控制权', paragraphs: ['先让模型阅读项目并解释现有结构，再要求它提出最小修改计划。修改后检查 diff、运行测试和构建；涉及删除数据、改动权限、支付或生产部署时，必须人工审查。不要把密钥、生产凭据或真实用户数据放进提示词。'], bullets: ['先描述复现步骤与预期行为。', '限定修改范围，并要求保留现有接口。', '要求说明改了哪些文件、为什么改。', '运行测试并检查边界情况，再合并代码。'] },
      { heading: '功能会随版本与套餐变化', paragraphs: ['Claude 的模型、工具和额度会持续更新，不同账号、地区和套餐可能看到不同入口。写教程时应注明测试日期，并优先链接官方产品说明，避免把某一账号的界面描述成所有人都相同。'] }
    ],
    officialLinks: [
      { label: 'Anthropic 官方新闻与产品更新', url: 'https://www.anthropic.com/news' },
      { label: 'Claude 官方产品页', url: 'https://claude.ai/' }
    ]
  },
  {
    slug: 'gemini-research-guide',
    title: 'Gemini 深度研究与 Gems：如何搭建资料研究助手',
    summary: '从研究问题拆解、资料来源选择到自定义助手，了解 Gemini 的研究工作流与功能变动注意事项。',
    tags: ['Gemini', 'Deep Research', '研究'],
    date: '2026-12-08',
    readTime: '7 分钟',
    sections: [
      { heading: '深度研究先写好研究任务书', paragraphs: ['不要只输入“帮我研究某个行业”。先说明研究对象、目标读者、时间范围、地区、需要比较的维度，以及最终要交付摘要、表格还是完整报告。研究范围越明确，结果越容易核验。'] },
      { heading: '控制资料来源', paragraphs: ['Gemini 深度研究可围绕网络搜索开展研究，并在支持的情况下使用个人资料来源或上传文件。涉及公司内部资料时，先确认账号类型、工作区政策和数据权限；不要默认个人账号与企业账号的可用来源完全一致。'] },
      { heading: '自定义助手的使用方式', paragraphs: ['Gems 曾用于保存角色说明、任务规则和知识文件，适合重复性任务，例如品牌文案检查、产品资料问答或学习辅导。截至 2026 年 12 月 8 日，Google 个人账号的 Gems 已于 11 月 17 日转为只读，预计 12 月 17 日从 Gemini Apps 移除；Workspace 商业/企业账号的计划时间为 2027 年 3 月，教育账号为 2027 年 6 月。Skills 正在成为新的可复用指令方式。不同账号和地区的迁移进度可能不同，请以官方公告为准。'] },
      { heading: '研究结果的核验清单', paragraphs: ['AI 生成的引用不等于来源已经支持结论。打开原文检查发布时间、作者、统计口径和适用地区；区分事实、推断和建议；对互相矛盾的来源保留差异，不要强行合并成单一结论。'], bullets: ['核对引用是否能打开。', '确认数字的年份、单位和样本范围。', '检查来源是否为一手材料。', '在报告末尾列出未知项与待确认问题。'] }
    ],
    officialLinks: [
      { label: 'Gemini 深度研究帮助', url: 'https://support.google.com/gemini/answer/15719111' },
      { label: 'Google 关于 Gems 的说明', url: 'https://support.google.com/gemini/answer/15146780' }
    ]
  },
  {
    slug: 'choose-online-ai-tools',
    title: 'ChatGPT、Claude、Gemini 怎么选？按任务而不是榜单决定',
    summary: '不追逐单一模型排名，从资料研究、长文写作、办公协作、代码和多模态任务建立自己的 AI 工具组合。',
    tags: ['工具对比', '选型', '入门'],
    date: '2026-12-08',
    readTime: '6 分钟',
    sections: [
      { heading: '先定义你的高频任务', paragraphs: ['同一款 AI 不一定在所有任务上都最合适。先列出每周反复发生的三到五类工作，例如查资料、写方案、读 PDF、做表格、编程或处理图片，再用真实任务测试候选工具。'] },
      { heading: '建立自己的对比表', paragraphs: ['对每款工具使用相同输入和验收标准，记录准确性、引用质量、中文表达、文件处理、速度、额度限制和总成本。免费版与付费版、网页端与桌面端的能力可能不同，测试时必须记录版本和套餐。'] },
      { heading: '一个简单的分工思路', paragraphs: ['可以先选一款作为日常主力，再保留另一款用于交叉核验或特定任务。研究任务看来源和引用；写作任务看是否能遵循品牌语气；编程任务看能否理解项目并通过测试；文件任务看格式兼容与数据处理能力。'] },
      { heading: '不要忽略数据与成本', paragraphs: ['比较订阅费时也要考虑使用额度、团队席位、API 费用、文件限制和人工复核时间。敏感资料优先考虑企业管理能力或本地方案；不要把“支持隐私设置”误解为“任何数据都适合上传”。'] }
    ],
    officialLinks: [
      { label: 'ChatGPT 功能概览', url: 'https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview' },
      { label: 'Claude', url: 'https://claude.ai/' },
      { label: 'Gemini', url: 'https://gemini.google.com/' }
    ]
  },
  {
    slug: 'ai-prompt-template-work',
    title: 'AI 提示词怎么写：一套适用于办公与内容创作的模板',
    summary: '用角色、目标、背景、约束、步骤和验收标准写提示词，让输出更稳定，也更容易复用。',
    tags: ['提示词', '写作', '办公'],
    date: '2026-12-08',
    readTime: '5 分钟',
    sections: [
      { heading: '提示词不是越长越好', paragraphs: ['好的提示词重点是减少歧义。模型需要知道你要完成什么、给谁看、有哪些事实可用、哪些内容不能编造，以及怎样判断结果合格。没有必要堆叠互相矛盾的角色设定。'] },
      { heading: '六段式提示词模板', paragraphs: ['把下面结构复制后，替换方括号里的内容即可：'], bullets: ['角色：[希望 AI 扮演的专业角色]。', '目标：[最终要完成的任务和交付物]。', '背景：[受众、业务、现有资料与上下文]。', '约束：[字数、语气、禁区、时间范围、数据来源]。', '步骤：[先分析，再起草；不确定处先标记]。', '验收：[检查事实、逻辑、格式、遗漏，并列出待确认项]。'] },
      { heading: '让模型先提问还是直接执行', paragraphs: ['如果缺少的信息会改变答案，例如目标人群、产品价格或发布平台，就让模型先问一个关键问题；如果缺少的只是可合理假设的细节，可以要求它明确写出假设后继续。'] },
      { heading: '建立提示词资产库', paragraphs: ['把验证有效的提示词按任务保存，例如短视频脚本、产品介绍、会议纪要、竞品研究和代码审查。每次使用后记录输入、输出问题和修改点，逐步形成团队自己的模板，而不是盲目收藏网上的万能提示词。'] }
    ],
    officialLinks: [
      { label: 'OpenAI ChatGPT 功能概览', url: 'https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview' }
    ]
  }
];
export function getOnlineAiPost(slug: string) {
  return onlineAiPosts.find((post) => post.slug === slug);
}
