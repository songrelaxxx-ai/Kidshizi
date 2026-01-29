// Nano Banana Pro API 客户端
// 用于调用图像生成 API

class NanoBananaClient {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
    }

    // 设置 API Key
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        if (!this.apiKey) {
            throw new Error('请先配置 API Key');
        }

        const {
            aspectRatio = '3:4',
            resolution = '1K',
            outputFormat = 'png'
        } = options;

        const payload = {
            model: 'nano-banana-pro',
            input: {
                prompt: prompt,
                image_input: [],
                aspect_ratio: aspectRatio,
                resolution: resolution,
                output_format: outputFormat
            }
        };

        try {
            const response = await fetch(`${this.baseUrl}/createTask`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (data.code === 401) {
                throw new Error('API Key 无效，请检查设置');
            } else if (data.code === 402) {
                throw new Error('账户余额不足');
            } else if (data.code === 429) {
                throw new Error('请求过于频繁，请稍后再试');
            } else if (data.code !== 200) {
                throw new Error(data.msg || '创建任务失败');
            }

            return data.data.taskId;
        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('网络错误，请检查网络连接');
            }
            throw error;
        }
    }

    // 查询任务状态
    async getTaskStatus(taskId) {
        if (!this.apiKey) {
            throw new Error('请先配置 API Key');
        }

        try {
            const response = await fetch(`${this.baseUrl}/recordInfo?taskId=${taskId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(data.msg || '查询状态失败');
            }

            return {
                state: data.data.state,
                resultJson: data.data.resultJson,
                failMsg: data.data.failMsg
            };
        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('网络错误，请检查网络连接');
            }
            throw error;
        }
    }

    // 轮询等待任务完成
    async pollTaskCompletion(taskId, onUpdate) {
        const maxAttempts = 60; // 最多轮询 60 次（约 2 分钟）
        const interval = 2000; // 每 2 秒轮询一次

        for (let i = 0; i < maxAttempts; i++) {
            const status = await this.getTaskStatus(taskId);

            // 通知进度更新
            if (onUpdate) {
                onUpdate(status.state, i + 1, maxAttempts);
            }

            if (status.state === 'success') {
                const resultJson = JSON.parse(status.resultJson);
                if (resultJson.resultUrls && resultJson.resultUrls.length > 0) {
                    return resultJson.resultUrls[0];
                } else {
                    throw new Error('生成结果为空');
                }
            } else if (status.state === 'fail') {
                throw new Error(status.failMsg || '生成失败');
            }

            // 等待后继续轮询
            await new Promise(resolve => setTimeout(resolve, interval));
        }

        throw new Error('请求超时，请稍后重试');
    }
}
