// 主应用逻辑
// 协调所有组件，处理用户交互

class App {
    constructor() {
        this.storage = new StorageManager();
        this.vocabManager = new VocabularyManager();
        this.promptGenerator = new PromptGenerator();
        this.apiClient = null;

        this.currentStep = 1;
        this.currentTheme = null;
        this.currentPrompt = null;
        this.currentImageUrl = null;

        this.settings = this.storage.load();

        this.init();
    }

    // 初始化
    init() {
        this._initializeClients();
        this._bindEvents();
        this._updateThemeOptions();
        this._checkApiKey();
    }

    // 初始化 API 客户端
    _initializeClients() {
        if (this.settings.nanoApiKey) {
            this.apiClient = new NanoBananaClient(this.settings.nanoApiKey);
        }
    }

    // 检查 API Key
    _checkApiKey() {
        if (!this.settings.nanoApiKey) {
            // 首次使用，自动打开设置
            setTimeout(() => {
                this._openSettings();
            }, 500);
        }
    }

    // 绑定事件
    _bindEvents() {
        // 步骤导航
        document.getElementById('next-to-vocabulary').addEventListener('click', () => this._goToStep(2));
        document.getElementById('back-to-step1').addEventListener('click', () => this._goToStep(1));
        document.getElementById('next-to-generate').addEventListener('click', () => this._goToStep(3));

        // 场景选择
        document.getElementById('theme-select').addEventListener('change', (e) => {
            this._onThemeSelect(e);
        });

        // 推荐标题选择
        document.getElementById('title-select').addEventListener('change', (e) => {
            this._onTitleSelect(e);
        });

        // 词汇全选/清空
        document.getElementById('select-all-btn').addEventListener('click', () => this._selectAllVocabulary());
        document.getElementById('clear-all-btn').addEventListener('click', () => this._clearAllVocabulary());

        // 分类全选/清空按钮委托
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('category-btn')) {
                const category = e.target.dataset.category;
                const action = e.target.dataset.action;
                if (action === 'select') {
                    this.vocabManager.selectAll(category);
                } else if (action === 'clear') {
                    this.vocabManager.clearAll(category);
                }
            }
        });

        // 生成小报
        document.getElementById('generate-btn').addEventListener('click', () => this._onGenerate());

        // 结果操作
        document.getElementById('download-btn').addEventListener('click', () => this._onDownload());
        document.getElementById('regenerate-btn').addEventListener('click', () => this._onGenerate());
        document.getElementById('new-create-btn').addEventListener('click', () => this._reset());

        // 设置相关
        document.getElementById('settings-btn').addEventListener('click', () => this._openSettings());
        document.getElementById('close-settings').addEventListener('click', () => this._closeSettings());
        document.getElementById('cancel-settings').addEventListener('click', () => this._closeSettings());
        document.getElementById('save-settings').addEventListener('click', () => this._saveSettings());
    }

    // 更新场景选项
    _updateThemeOptions() {
        const select = document.getElementById('theme-select');
        // 保留第一个默认选项
        select.innerHTML = '<option value="">请选择...</option>';

        // 从主题模板中动态加载场景选项
        for (const template of THEME_TEMPLATES) {
            const option = document.createElement('option');
            option.value = template.id;
            option.textContent = `${template.icon} ${template.name}`;
            select.appendChild(option);
        }
    }

    // 更新推荐标题选项
    _updateTitleOptions(themeId) {
        const select = document.getElementById('title-select');
        select.innerHTML = '<option value="">选择推荐标题或自定义...</option>';

        const template = THEME_TEMPLATES.find(t => t.id === themeId);
        if (template && template.titles) {
            for (const title of template.titles) {
                const option = document.createElement('option');
                option.value = title;
                option.textContent = title;
                select.appendChild(option);
            }
        }
    }

    // 场景选择事件
    _onThemeSelect(e) {
        const themeId = e.target.value;
        const themeName = e.target.options[e.target.selectedIndex].text;

        if (themeId) {
            const template = THEME_TEMPLATES.find(t => t.id === themeId);
            this.currentTheme = {
                key: themeId,
                name: template ? template.name : themeName
            };

            // 更新推荐标题
            this._updateTitleOptions(themeId);

            // 渲染词汇列表
            this.vocabManager.renderVocabularyList(themeId);
        } else {
            // 清空推荐标题
            document.getElementById('title-select').innerHTML = '<option value="">选择推荐标题或自定义...</option>';
        }
    }

    // 推荐标题选择事件
    _onTitleSelect(e) {
        const selectedTitle = e.target.value;
        if (selectedTitle) {
            document.getElementById('title-input').value = selectedTitle;
        }
    }

    // 全选所有词汇
    _selectAllVocabulary() {
        for (let i = 1; i <= 3; i++) {
            this.vocabManager.selectAll(i);
        }
    }

    // 清空所有词汇
    _clearAllVocabulary() {
        for (let i = 1; i <= 3; i++) {
            this.vocabManager.clearAll(i);
        }
    }

    // 步骤导航
    _goToStep(step) {
        // 验证
        if (step === 2) {
            const theme = document.getElementById('theme-select').value;
            const title = document.getElementById('title-input').value.trim();
            if (!theme) {
                this._showToast('请选择场景', 'warning');
                return;
            }
            if (!title) {
                this._showToast('请输入小报标题', 'warning');
                return;
            }
        } else if (step === 3) {
            const selectedVocab = this.vocabManager.getSelectedVocabulary();
            if (selectedVocab.length === 0) {
                this._showToast('请至少选择一个词汇', 'warning');
                return;
            }
            this._generatePreview();
        }

        // 切换步骤
        document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
        const targetStep = document.getElementById(`step-${step}`);
        if (targetStep) {
            targetStep.classList.add('active');
            this.currentStep = step;
        }
    }

    // 生成预览
    _generatePreview() {
        const title = document.getElementById('title-input').value.trim();
        const vocabulary = this.vocabManager.getSelectedVocabulary();

        const prompt = this.promptGenerator.generate(
            this.currentTheme.name,
            title,
            vocabulary
        );

        document.getElementById('prompt-preview').textContent = prompt;
        this.currentPrompt = prompt;
    }

    // 生成小报
    async _onGenerate() {
        if (!this.apiClient) {
            this._showToast('请先配置 Nano Banana Pro API Key', 'error');
            this._openSettings();
            return;
        }

        const btn = document.getElementById('generate-btn');
        const originalText = btn.textContent;
        btn.disabled = true;
        btn.textContent = '生成中...';

        const progressSection = document.getElementById('progress-section');
        const progressFill = document.getElementById('progress-fill');
        const progressText = document.getElementById('progress-text');
        const resultSection = document.getElementById('result-section');

        progressSection.classList.remove('hidden');
        resultSection.classList.add('hidden');
        progressFill.style.width = '0%';

        try {
            // 创建任务
            progressText.textContent = '正在创建任务...';
            const taskId = await this.apiClient.createTask(this.currentPrompt, {
                aspectRatio: document.getElementById('aspect-ratio').value,
                resolution: document.getElementById('resolution').value
            });

            // 轮询等待结果
            progressText.textContent = '正在生成中，请稍候...';
            const imageUrl = await this.apiClient.pollTaskCompletion(
                taskId,
                (state, current, total) => {
                    const progress = (current / total) * 100;
                    progressFill.style.width = `${progress}%`;
                }
            );

            // 显示结果
            this._showResult(imageUrl);
            this._showToast('生成成功！', 'success');

        } catch (error) {
            this._showToast('生成失败：' + error.message, 'error');
            progressSection.classList.add('hidden');
        } finally {
            btn.disabled = false;
            btn.textContent = originalText;
        }
    }

    // 显示结果
    _showResult(imageUrl) {
        document.getElementById('progress-section').classList.add('hidden');
        document.getElementById('result-section').classList.remove('hidden');
        document.getElementById('result-image').src = imageUrl;
        this.currentImageUrl = imageUrl;
    }

    // 下载图片
    _onDownload() {
        if (!this.currentImageUrl) return;

        const link = document.createElement('a');
        link.href = this.currentImageUrl;
        link.download = `识字小报-${this.currentTheme.name}-${Date.now()}.png`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // 打开设置
    _openSettings() {
        document.getElementById('api-key-input').value = this.settings.nanoApiKey || '';
        document.getElementById('settings-modal').classList.remove('hidden');
    }

    // 关闭设置
    _closeSettings() {
        document.getElementById('settings-modal').classList.add('hidden');
    }

    // 保存设置
    _saveSettings() {
        const nanoApiKey = document.getElementById('api-key-input').value.trim();

        if (!nanoApiKey) {
            this._showToast('请输入 Nano Banana Pro API Key', 'warning');
            return;
        }

        this.settings = {
            nanoApiKey: nanoApiKey,
            llmProvider: 'none',
            llmApiKey: ''
        };

        this.storage.save(this.settings);
        this._initializeClients();
        this._closeSettings();
        this._showToast('设置已保存', 'success');
    }

    // 重置
    _reset() {
        this.currentStep = 1;
        this.currentTheme = null;
        this.currentPrompt = null;
        this.currentImageUrl = null;

        // 重置表单
        document.getElementById('theme-select').value = '';
        document.getElementById('title-select').innerHTML = '<option value="">选择推荐标题或自定义...</option>';
        document.getElementById('title-input').value = '';
        document.getElementById('aspect-ratio').value = '3:4';
        document.getElementById('resolution').value = '1K';

        // 重置词汇管理器
        this.vocabManager.reset();
        document.getElementById('vocab-category-1').innerHTML = '';
        document.getElementById('vocab-category-2').innerHTML = '';
        document.getElementById('vocab-category-3').innerHTML = '';
        this.vocabManager.updateCount();

        // 重置界面
        document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
        document.getElementById('step-1').classList.add('active');
        document.getElementById('result-section').classList.add('hidden');
        document.getElementById('progress-section').classList.add('hidden');
    }

    // 显示提示消息
    _showToast(message, type = 'info') {
        // 移除现有的 toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // 创建新的 toast
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        // 添加动画
        setTimeout(() => toast.classList.add('show'), 10);

        // 自动移除
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// 启动应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
