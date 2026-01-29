// 词汇管理器
// 用于管理词汇选择和展示

class VocabularyManager {
    constructor() {
        this.currentTheme = null;
        this.selectedVocabulary = new Set();
    }

    // 获取场景的词汇
    getVocabularyByTheme(theme) {
        if (!VOCABULARY_DATABASE[theme]) {
            console.warn('场景不存在:', theme);
            return { core: [], items: [], environment: [] };
        }
        return VOCABULARY_DATABASE[theme].categories || { core: [], items: [], environment: [] };
    }

    // 渲染词汇选择列表
    renderVocabularyList(theme) {
        this.currentTheme = theme;
        const categories = this.getVocabularyByTheme(theme);

        // 清空现有列表和选择
        this.selectedVocabulary.clear();
        document.getElementById('vocab-category-1').innerHTML = '';
        document.getElementById('vocab-category-2').innerHTML = '';
        document.getElementById('vocab-category-3').innerHTML = '';

        // 渲染核心词汇
        if (categories.core && categories.core.length > 0) {
            categories.core.forEach(vocab => {
                this._createVocabItem(vocab, 'vocab-category-1');
            });
        } else {
            document.getElementById('vocab-category-1').innerHTML = '<p class="empty-tip">暂无词汇</p>';
        }

        // 渲染物品词汇
        if (categories.items && categories.items.length > 0) {
            categories.items.forEach(vocab => {
                this._createVocabItem(vocab, 'vocab-category-2');
            });
        } else {
            document.getElementById('vocab-category-2').innerHTML = '<p class="empty-tip">暂无词汇</p>';
        }

        // 渲染环境词汇
        if (categories.environment && categories.environment.length > 0) {
            categories.environment.forEach(vocab => {
                this._createVocabItem(vocab, 'vocab-category-3');
            });
        } else {
            document.getElementById('vocab-category-3').innerHTML = '<p class="empty-tip">暂无词汇</p>';
        }

        this.updateCount();
    }

    // 创建单个词汇项
    _createVocabItem(vocab, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const safeId = vocab.pinyin.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '');

        const div = document.createElement('div');
        div.className = 'vocab-item';
        div.dataset.pinyin = vocab.pinyin;
        div.dataset.hanzi = vocab.hanzi;
        div.dataset.category = vocab.category;

        div.innerHTML = `
            <input type="checkbox" id="vocab-${safeId}"
                   data-pinyin="${vocab.pinyin}" data-hanzi="${vocab.hanzi}" data-category="${vocab.category}">
            <label for="vocab-${safeId}">
                <span class="pinyin">${vocab.pinyin}</span>
                <span class="hanzi">${vocab.hanzi}</span>
            </label>
        `;

        // 添加选中事件
        const checkbox = div.querySelector('input');
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.selectedVocabulary.add(vocab);
                div.classList.add('selected');
            } else {
                this.selectedVocabulary.delete(vocab);
                div.classList.remove('selected');
            }
            this.updateCount();
        });

        // 点击整个 div 也可以切换选择
        div.addEventListener('click', (e) => {
            if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'LABEL') {
                checkbox.checked = !checkbox.checked;
                checkbox.dispatchEvent(new Event('change'));
            }
        });

        container.appendChild(div);
    }

    // 获取选中的词汇
    getSelectedVocabulary() {
        return Array.from(this.selectedVocabulary);
    }

    // 更新计数显示
    updateCount() {
        const countEl = document.getElementById('vocabulary-count');
        if (countEl) {
            countEl.textContent = `已选 ${this.selectedVocabulary.size} 个词汇`;
        }
    }

    // 全选当前分类的词汇
    selectAll(categoryIndex) {
        const containerId = `vocab-category-${categoryIndex}`;
        const container = document.getElementById(containerId);
        if (!container) return;

        const checkboxes = container.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            if (!checkbox.checked) {
                checkbox.checked = true;
                checkbox.dispatchEvent(new Event('change'));
            }
        });
    }

    // 清空当前分类的词汇
    clearAll(categoryIndex) {
        const containerId = `vocab-category-${categoryIndex}`;
        const container = document.getElementById(containerId);
        if (!container) return;

        const checkboxes = container.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                checkbox.checked = false;
                checkbox.dispatchEvent(new Event('change'));
            }
        });
    }

    // 重置
    reset() {
        this.selectedVocabulary.clear();
        this.currentTheme = null;
        this.updateCount();
    }
}
