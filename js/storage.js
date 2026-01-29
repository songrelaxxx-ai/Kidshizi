// 本地存储管理器
// 用于管理 API Key 等配置信息

class StorageManager {
    constructor() {
        this.storageKey = 'kidshizi_settings';
    }

    // 保存设置
    save(settings) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(settings));
            return true;
        } catch (error) {
            console.error('保存设置失败:', error);
            return false;
        }
    }

    // 加载设置
    load() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : this.getDefaultSettings();
        } catch (error) {
            console.error('加载设置失败:', error);
            return this.getDefaultSettings();
        }
    }

    // 获取默认设置
    getDefaultSettings() {
        return {
            nanoApiKey: '',
            llmProvider: 'none',
            llmApiKey: ''
        };
    }

    // 清除设置
    clear() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error('清除设置失败:', error);
            return false;
        }
    }

    // 更新单个设置项
    updateSetting(key, value) {
        const settings = this.load();
        settings[key] = value;
        return this.save(settings);
    }

    // 获取单个设置项
    getSetting(key) {
        const settings = this.load();
        return settings[key];
    }
}
