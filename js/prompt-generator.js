// 提示词生成器
// 根据用户输入的主题、标题和选择的词汇生成完整的绘图提示词

class PromptGenerator {
    constructor() {
        this.template = this._loadTemplate();
    }

    // 加载提示词模板
    _loadTemplate() {
        return `请生成一张儿童识字小报《{{theme}}》，竖版 A4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{title}}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {{theme}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{theme}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1. **核心区域 A（主要对象）**：表现 {{theme}} 的核心活动。
2. **核心区域 B（配套设施）**：展示相关的工具或物品。
3. **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{theme}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

{{vocabulary_list}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    // 生成完整的提示词
    generate(theme, title, vocabularyList) {
        // 按分类组织词汇
        const core = vocabularyList.filter(v => v.category === 'core');
        const items = vocabularyList.filter(v => v.category === 'items');
        const environment = vocabularyList.filter(v => v.category === 'environment');

        // 如果没有选择词汇，使用默认提示
        if (vocabularyList.length === 0) {
            console.warn('没有选择词汇，将生成通用提示词');
        }

        // 格式化词汇列表
        const vocabText = this._formatVocabularyList(core, items, environment);

        // 替换模板变量
        let prompt = this.template
            .replace(/\{\{theme\}\}/g, theme)
            .replace(/\{\{title\}\}/g, title)
            .replace(/\{\{vocabulary_list\}\}/g, vocabText);

        return prompt;
    }

    // 格式化词汇列表为 Markdown 格式
    _formatVocabularyList(core, items, environment) {
        let sections = [];

        if (core.length > 0) {
            sections.push('**1. 核心角色与设施：**\n' +
                core.map(v => `${v.pinyin} ${v.hanzi}`).join(', '));
        }

        if (items.length > 0) {
            sections.push('**2. 常见物品/工具：**\n' +
                items.map(v => `${v.pinyin} ${v.hanzi}`).join(', '));
        }

        if (environment.length > 0) {
            sections.push('**3. 环境与装饰：**\n' +
                environment.map(v => `${v.pinyin} ${v.hanzi}`).join(', '));
        }

        // 如果没有任何词汇，返回默认提示
        if (sections.length === 0) {
            return '**请根据场景自动添加适合的识字物体**';
        }

        return sections.join('\n\n');
    }

    // 获取提示词预览（截取前 200 个字符）
    getPreview(prompt) {
        if (prompt.length <= 200) {
            return prompt;
        }
        return prompt.substring(0, 200) + '...';
    }
}
