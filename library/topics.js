// Each row starts with a reading cue. A word or a sentence may have several tags.
const wordTopics=[
 ['构成与整合','先找整体和部分。comprise 描述组成，incorporate 关注纳入的动作，integrate 还常关注各部分如何协同。','comprise incorporate integrate integration component constituent integrity'],
 ['原因与结果','outcome 是事情最后的结果。consequence 常把结果连回起因，implication 还可以指由此能推知什么。','attribute consequence outcome implication generate respond'],
 ['变化与转变','evolve 看逐步演变，transform 看前后形态的变化，transition 看过渡阶段。','evolve evolution transform transition emerging revolutionize radically'],
 ['研究与方法','先分研究动作、资料收集和分析。survey 可以是一次调查，methodology 还涉及方法的选择和依据。','investigate survey analysis interpretation methodology academic design technological'],
 ['论证与判断','先找作者承认了什么、依据是什么。acknowledge 承认一个事实，justify 给出理由，confirm 表示证据支持原判断。','evidence confirm acknowledge justify assumption theory principle undeniable'],
 ['强调与重要性','highlight 把信息提到读者眼前，emphasis 是强调的重点。significant 是否表示统计显著，要看有没有统计语境。','highlight emphasis crucial significant significantly ultimate'],
 ['推动与阻碍','facilitate 降低做事的难度，promote 推动发展，reinforce 加强已有作用，undermine 削弱基础。','facilitate promote reinforce undermine intervention challenge motivation'],
 ['能力与条件','capacity 关注能做多少或能做什么，adequacy 要对照要求看是否够用，expertise 来自专业训练或经验。','capacity expertise adequacy flexibility functional optimal circumstance context relevance'],
 ['理解与视角','perspective 是观察问题的位置，insight 是深入理解后得到的见解，vision 可指对未来的设想。','concept conceive insight perspective vision visual phenomenon identify identity'],
 ['程度与范围','scope 界定纳入哪些内容，overall 着眼全局。primarily 指首要方面，predominantly 强调大部分。','scope overall primarily predominantly percentage global dominance maximize'],
 ['区分与选择','从许多项目中找共同点可形成 category，指出边界是 distinction，看到内部差异则谈 diversity。','distinction diverse diversity alternative category define'],
 ['计划与执行','framework 组织思路，strategy 规定路径，implementation 把计划落实。pursue 强调持续追求。','strategy framework implementation pursue endeavour maintain coordinate'],
 ['社会与协作','community 强调共同身份或活动，partnership 强调合作关系，convention 指群体中约定俗成的做法。','community partnership convention identity intrinsic'],
 ['方式与逻辑','读副词先找它修饰的词。potentially 限定可能性，periodically 说明频率，precisely 限定精确性。','potentially periodically precisely significantly radically via whereby whereas'],
 ['易混词补充','先看读音、拼写，再看被修饰的名词。virtual reality 讲虚拟环境，vital signs 讲生命体征，close friends 讲关系。','virtual vital close']
];
const phraseTopics=[
 ['原因与结果','从左向右读。A results in B 先给原因，B results from A 先给结果。看到 attribute 时还要保留判断者。',[26,66,72]],
 ['构成与整合','看主语代表整体还是部分。A consists of B and C 从整体说起，B and C make up A 从部分说起。',[24,25,33,36,78,88]],
 ['关系与范围','先标两个对象，再看连接方向。between 把双方并列，the impact of A on B 则有明确的方向。',[5,9,13,19,21,31,56,69,74,81]],
 ['影响与作用','interfere with 后接受干扰的活动。be detrimental to 表达不利影响，play a role in 只说发挥作用。',[6,7,8,11,22,35,38,42,67,75]],
 ['研究与论证','注意作者在做什么。提出观点用 argue，报告依据可用 evidence，讨论解释力可用 support。',[10,16,18,39,43,48,52,57,58,59,62,76,77,87]],
 ['认识与发现','从提供者看，研究 offer insights into X。从理解者看，人可以 gain insight into X。',[12,44,73,83,90]],
 ['变化与过程','from 标起点，into 标结果形态，to 也能标终点。留意动作是自然演变还是主动改变。',[20,32,64,80,85,86]],
 ['目的与方法','by doing 交代手段，to do 常交代目的。via 后接渠道，再用 to 说明去向。',[1,14,23,34,37,46,55,60,65,70,71,79,82]],
 ['背景与条件','先读时间、前提或背景，再等主句作出判断。given 可直接接名词短语。',[2,15,28,45,49,53,54,61]],
 ['数量与程度','比较人数和数量本身。a number of students 指若干学生，the number of students 指学生总数。',[4,30,84]],
 ['行动与能力','找出实际做动作的人。require someone to do 中 someone 执行 do，capacity to do 描述能做什么。',[3,17,27,29,40,41,47,50,51,63,68,89]]
];
// Syntax tags refer to the original stable question numbers, not the shuffled order.
const syntaxTopics=[
 ['主干与主谓一致','先圈中心名词，再找带时态的谓语。把 of 后的长修饰暂时拿开。The number of users has risen 看 number，A number of users have joined 看 users。',[1,8,15,17,30,36,41,46,52,57,67,77,84,87]],
 ['名词性从句','先问从句能否整体换成一个名词。动词后常是宾语，assumption 后完整的 that 从句给出假设的内容。间接疑问用陈述语序。',[11,15,16,18,21,22,36,39,40,44,51,52,59,65,69,73,76,77,82,83,88]],
 ['定语从句','找先行词，把它放回从句的空位。作宾语时关系词有时可省，作主语时通常要保留。逗号后的补充说明常用 who 或 which。',[3,25,34,40,66,74,75,81,86,88]],
 ['条件、让步与比较','先判断两件事的关系。although 承认一个事实再转向主张，as long as 给出条件。比较时检查左右两项是否同类。',[2,19,31,32,56,61,63,65,67,76,78,80]],
 ['分词与后置修饰','从分词向左找合适的名词。主动做动作常用 doing，承受动作常用过去分词。逗号后的分词还可能补充整件事的结果。',[1,4,9,12,22,48,49,53,54,62,64,70,72,76,81,83,87]],
 ['不定式与动名词','先判断 to 是介词还是不定式标记。the path to 后可接名词或 doing，seek to 后接动词原形。再找谁执行动作。',[1,10,13,14,15,17,23,27,29,34,37,39,47,55,58,63,66,68,71,79,82,83,89,90]],
 ['介词与附加信息','介词后先框出整个名词组。with users presenting … 中 users 发出 presenting 的动作。with a particular focus on … 只是补充关注点。',[5,6,9,16,23,29,33,38,42,45,53,60,71,74,78,89]],
 ['并列与省略','从 and 向两侧找同层结构。试着把共享的主语、情态动词或介词分别补回去，检查两边能否独立读通。',[3,6,13,20,25,26,37,41,47,57,60,64,67,69,70,75,78,82,87]],
 ['被动与客观陈述','找 be 的时态，再找过去分词。It is claimed that … 把报道内容放到后面，保留“有人声称”的证据强度。',[13,21,22,33,45,46,50,51,55,79,80,82,85]],
 ['照应、插入与压缩','遇到代词或替代词，先向前找对应的人、事或动作。破折号和插入语可暂时拿掉读主干，再放回限定信息。',[2,7,23,24,28,35,43,48,49,54,69,84,90]],
 ['多层长句','先划出主干，再逐层放回从句。对每个 that 分别判断它引出内容还是代替先行词。遇到长修饰语时，最近的名词未必就是修饰对象。',[1,15,31,40,53,65,70,72,74,81,83,88,89,90]]
];
const writingTopics=[
 ['引入研究与证据','先写证据来自哪里，再写它支持什么。初步数据只表明关联时，用 suggests an association。',[18,22,76]],
 ['揭示研究空白','已有工作很少用 relatively little research。已有研究但解释还不充分，可以直接指出哪一环 remain(s) poorly understood。',[15,90]],
 ['陈述研究目的','先交代研究要解决的问题，再用 aims to 或 seeks to 引出具体动作。已有结果和预期目的要分开写。',[10,44,59,64,71,74,83,87]],
 ['解释结果与意义','解释发现时用 offer insights into 或 shed light on。修饰语 some 可以限制结论的范围。',[12,35,56,73]],
 ['客观语气与句子压缩','把动作的条件、证据或限制放在主语位置。保留原句的不确定性，避免把 may 改成 will。',[26,34,60,78]]
];
const extraWriting=[
 ['揭示研究空白','Few studies have examined …','People haven’t looked at how these factors interact very much.','Relatively few studies have examined how these factors interact.','studies 可数，用 few。换成不可数的 research 时用 little。这个判断应有文献依据。',15],
 ['陈述研究目的','To address this gap, …','We want to find out why these differences occur.','To address this gap, this study investigates why these differences occur.','this gap 要能指回上一句明确提出的空白。why 后保持主语在前。',90],
 ['客观语气与句子压缩','It remains unclear whether …',"It’s still not clear if the two methods work equally well.",'It remains unclear whether the two methods are equally effective.','展开缩略形式，用 whether 引出尚未确定的问题。保留 equally，避免丢掉比较关系。',56],
 ['客观语气与句子压缩','The findings suggest that …','We think the results show that the methods may differ.','The findings suggest that the methods may differ.','用证据作为主语，删去重复的立场表达。may 限定差异是否存在，不能随意删去。',18],
 ['解释结果与意义','a substantial increase in …','There was a really big increase in the number of users.','The number of users increased substantially.','用动词承载变化。有确切数据时可写 increased by 20%。没有统计检验时谨慎使用 statistically significant。',30]
];
const contrastTopics=[
 ['拼写与读音','比较发音和单词结尾，再看它修饰什么或在句中充当什么成分。',[20,29,54]],
 ['词形与词族','先给空格判断词性。共同的词形可以提示语义联系，但还要看派生词是否形成了自己的用法。',[40,53,72]],
 ['因果与推断','先判断作者在陈述结果、追溯起因，还是讨论由结果引出的含义。',[30,21,38,66]],
 ['研究与判断','比较研究所处阶段。提出假设、收集证据和确认发现，用词各有侧重。',[6,2,39,58,65,87]],
 ['范围与程度','分清观察的位置、覆盖的边界和作用的强弱。',[15,69,81,90]],
 ['动作与组成','先标出谁做动作、什么发生变化，再看搭配中的介词。',[88,86,89]],
 ['连接与逻辑','via 后常接名词，whereby 和 whereas 后可出现完整分句。',[70]]
];
const extraContrasts=[
 [0,'affective · effective','affective 描述情绪情感，effective 看有没有达到目标。情感研究未必证明某项干预有效。','affective responses / an effective intervention',18],
 [1,'diverse · diversity','diverse 直接修饰复数名词或集合名词，diversity 自己作名词中心，常用 the diversity of。','diverse challenges / the diversity of approaches',81],
 [1,'significant · significantly','a significant increase 中要形容词。increased significantly 中修饰动词，换成副词。','a significant increase / increase significantly',30],
 [2,'be associated with · lead to','associated with 只指存在联系。lead to 指向一个结果。把前者替换为后者需要更强的因果证据。','X is associated with Y. / X may lead to Y.',81],
 [3,'suggest · indicate · demonstrate · confirm','suggest 提出一种解释，indicate 指向某个判断，demonstrate 强调展示依据，confirm 回应已有判断。不能仅凭语气把建议性结论升级成证实。','The data suggest a link. / The experiment confirmed the prediction.',39],
 [4,'important · significant · crucial','important 泛指重要，significant 可说影响明显，crucial 强调某事对结果有决定性作用。统计显著也可能只有很小的实际影响。','an important topic / a significant change / a crucial step',35],
 [5,'consist of · comprise · make up','先固定主语。整体 consists of 各部分，各部分 make up 整体。comprise 两个方向都有用法，读数量关系最可靠。','The model comprises three parts. / Three parts make up the model.',88],
 [6,'because · because of · due to','because 后接原因从句，because of 和 due to 后接名词性成分。改写时保留原来的因果方向。','because data were missing / because of missing data',47]
];
phraseTopics.push(
 ['社会与生活','先读最后的中心名词，再把领域或人群补回去。social welfare 的核心是 welfare。以下包括名词组合，搭配的固定程度不同。',[]],
 ['技术与工程','从右向左确认设备、材料或物理量的名称，再顺读前置修饰。heat transfer medium 的中心是 medium。',[]],
 ['健康与医学','先认出身体部位、症状或人群，再判断修饰词限定的是范围还是过程。',[]],
 ['教育与学习','teaching 指教学活动，education 的范围更广。注意 education 作名词与 educational 作定语的差别。',[]],
 ['连接与句型','看连接词两侧是词组还是分句。whereas 表对照，whereby 引出实现前述安排的方式。',[]],
 ['合作与交流','区分动作涉及的参与者。与谁合作多用 with，双方关系可用 between A and B。',[]],
 ['强调与重要性','看说话人是在突出信息，还是评价它对结果有多重要。place emphasis on 的重心是关注，be crucial to 的重心是作用。',[]],
 ['时间与频率','区分某个时点、持续时段和动作重复的频率。periodically 描述频率，over a period 描述时间跨度。',[]],
 ['能力与可行性','capacity to do 指能做什么。adequacy 还要看可供使用的量是否达到了要求。',[]],
 ['分类与定义','define 说明含义或边界，distinguish 说区分，diversity 描述类别内部的多样性。',[]],
 ['证据与推断','assumption 是论证前提，evidence 是判断依据。is widely acknowledged 强调认可范围，和证据强弱要分开。',[]]
);
wordTopics.push(
 ['时间与频率','eventual 修饰最终出现的结果，eventually 修饰动作或句子。periodic 着眼于重复发生的时间间隔。',''],
 ['人群与社会','区分研究中不同角色。respondent 是问卷作答者，expert 指领域专家，consultant 为他人提供建议。',''],
 ['心理与判断','区分主观体验和可观察表现。affective 描述情绪层面，effective 关注是否达到目标。',''],
 ['技术与工程','注意专业语境赋予普通词的含义。在材料和工程问题里，properties 常指性能，strength 可以是强度。',''],
 ['信息与教育','literacy 由读写能力引申为运用某领域信息的能力。看前置修饰语就能判断具体领域。',''],
 ['健康与环境','看清讨论对象的层次。lifespan 是生存年限，senescence 是衰老过程。',''],
 ['社会与政策','先分行动主体与结果。hegemony 表支配地位，alliance 描述建立的联盟关系。','']
);
// Reusable patterns distinguish the core construction from a particular example.
const patternGuide=[
 ['attribute A to B','认为 A 的原因是 B',0,30,'attribute','研究者是判断者，A 先给出需要解释的现象，to B 再说研究者认定的原因。顺读 Researchers attribute the decline to heat loss 为“研究者认为，出现下降是因为热量损失”。'],
 ['be attributed to','被认为是由……引起的',0,30,'attribute','把结果移到主语位置，判断者可以隐去。The decline was attributed to heat loss 仍然是对原因的解释，不能把 attributed 漏读。'],
 ['result in','导致',0,66,'outcome','先读原因，再在 in 后找结果。Heat loss results in lower efficiency. 若后接动作，用动名词，如 result in losing data。'],
 ['result from','源于',0,66,'outcome','Lower efficiency results from heat loss. 先读现象“效率下降”，from 后再接“原因是热量损失”。原题的 alliances that result 只说随之形成，没有明写 from。'],
 ['lead to','导致',0,26,'potentially','lead to 表因果时 to 是介词。A may lead to B 比 A leads to B 保留更多不确定性。比较 lead someone to do，其中 to 后接原形。'],
 ['have an impact on','对……产生影响',3,13,'impact','A has an impact on B 可以压缩为 the impact of A on B。名词化后 of 标出来源，on 仍标出受影响的一方。'],
 ['make up','构成，占',1,88,'comprise','先说部分，再给出整体或比例。Women make up half the group. 与 The group consists of … 对照，留意主语指谁。'],
 ['consist of','由……组成',1,25,'comprise','The model consists of three parts. 主语是整体，of 后列组成部分。表达同一关系也可用 is composed of，避免写 is consisted of。'],
 ['be composed of …','由……组成',1,25,'comprise','The sample is composed of three groups. 这里 composed 与 be 搭配。改为 consists of 时删去 be，保留 of。'],
 ['incorporate A into B','把 A 纳入 B',1,78,'incorporate','先有框架 B，再把 A 放进去。原句用 incorporate these factors in our analyses，in 也成立。into 更突出进入整体的过程。'],
 ['integrate A into B','把 A 融入 B',1,33,'integrate','A 是新融入的部分，B 是原有体系。写成 integrate A with B 时，突出两个要素相互结合。'],
 ['gain insight into','深入理解……',5,90,'insight','主语是理解者，into 后给出理解的对象。换成 offer insights into 时，主语常是研究或发现，强调提供有启发性的见解。'],
 ['be associated with','与……有关',2,81,'associate','X is associated with Y 不指明因果方向。改为 challenges associated with development 时，过去分词短语后置，限定是哪类挑战。'],
 ['be based on','以……为依据',8,53,'basis','The conclusion is based on the data. 若写成主动，用 We base the conclusion on the data，保留依据前的 on。'],
 ['the number of','……的数量',9,30,'number','The number of users has increased. 先将 of users 暂时放到一边，主语核心 number 是单数。对照 A number of users have left.']
];
