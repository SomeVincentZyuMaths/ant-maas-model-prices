# 蚂蚁数科 MaaS 模型清单与价格对比

> [!TIP]
> **[通过我的邀请链接注册蚂蚁数科 MaaS，双方各得 2,000 Credits](https://maas.antdigital.com/invite/MZ7AFRD4)**
>
> 仅限新用户。完成注册并绑定邀请关系后，你和我都能获得奖励。若需补填推荐码，请在注册后 24 小时内填写 `MZ7AFRD4`。具体奖励以活动页为准。

**记录时间为 2026 年 12 月 21 日 16:08:15（北京时间）**。本次模型快照采于当天 16:04:37，来自当前账号的蚂蚁数科 MaaS 接口。

CC Switch 里显示 20 个模型，恰好是接口默认第一页。把请求改成 `GET /v1/models?limit=100&withPrice=true` 后，拿到了 **80 个不同的模型 ID**，返回的 `has_more` 为假。能列出模型还不能证明当前套餐有调用权限。

[独立价格表](model-prices.md) · [查看分档价格](#分档价格) · [查询脚本](scripts/list-models.mjs) · [中文字幕](subtitles/api/clawd-full.srt) · [AI 视频渲染大赛与下载](#clawd-的-ai-视频渲染大赛)

<details>
<summary>查看 CC Switch 获取模型列表的截图（共 20 个）</summary>

![CC Switch 的模型选择窗口显示已选 20 个，共 20 个](images/screenshot/cc-switch-model-list-20261221.png)

</details>

下表采用 API 标价。支付宝活动赠送的 Credits 能否抵扣视频生成费用尚未确认，实际扣费以账单为准。

## 视频模型一览（17 个）

按最低直接生成价排序，单位为元/秒。输入素材可能另收费。MiniMax H3 的 0.27 元/秒只适用于从 768P 升至 2K。最后一行按百万 Token 计价，单独比较。

| 模型 ID | 输入线索 | 分辨率与单价 | 厂商背景与适用场景 |
| --- | --- | --- | --- |
| happywan | 首帧、首尾帧、参考、编辑 | 480P 0.3 · 720P 0.6 · 1080P 1.2 | 阿里云百炼 · HappyWan。单张图就能让 Clawd 动起来，也可用多张参考图保持角色外观。 |
| minimax-h3-fast | 有输入图片计费项 | 480P 0.3 · 768P 0.5 | MiniMax（海螺 AI 开发商）。适合低成本试动作，480P 输入 5 张图以内免费。 |
| wan3.0-video | 首帧、首尾帧、参考 | 480P 0.3 · 720P 0.6 · 1080P 1.2 | 阿里云百炼 · 通义万相。用首尾帧控制起跳和落地，还能组合图片、视频和音频参考。 |
| happywan-prime | 首帧、首尾帧、参考、编辑 | 480P 0.45 · 720P 0.9 · 1080P 1.8 | 阿里云百炼 · HappyWan。与标准版能力相近，主打更快出片。 |
| minimax-h3 | 有输入图片计费项 | 2K 0.72 · 768p 0.45 | MiniMax（海螺 AI 开发商）。可先用 768P 试镜，再把满意的片段升到 2K。 |
| happyhorse-1.1-r2v | 参考生成 | 720P 0.54 · 1080P 0.72 | 阿里云百炼 · HappyHorse。用参考图让同一角色在不同场景出现。 |
| happyhorse-1.1-t2v | 文生视频 | 720P 0.54 · 1080P 0.72 | 阿里云百炼 · HappyHorse。按文字制作有声开场。 |
| happyhorse-1.1-i2v | 图生视频 | 720P 0.54 · 1080P 0.72 | 阿里云百炼 · HappyHorse。从指定的角色立绘开始动作。 |
| wan2.7-t2v | 文生视频 | 720P 0.6 · 1080P 1 | 阿里云百炼 · 通义万相。用文字生成神殿等场景空镜。 |
| wan2.7-i2v | 图生视频 | 720P 0.6 · 1080P 1 | 阿里云百炼 · 通义万相。用首尾帧衔接两个分镜。 |
| wan2.7-r2v | 参考生成 | 720P 0.6 · 1080P 1 | 阿里云百炼 · 通义万相。借助参考素材控制主角外观。 |
| wan2.7-videoedit | 视频编辑 | 720P 0.6 · 1080P 1 | 阿里云百炼 · 通义万相。复刻已有片段的运镜或特效。 |
| happyhorse-1.0-video-edit | 视频编辑 | 720P 0.72 · 1080P 1.28 | 阿里云百炼 · HappyHorse。给已有视频换风格、替换画面元素。 |
| happyhorse-1.0-r2v | 参考生成 | 720P 0.72 · 1080P 1.28 | 阿里云百炼 · HappyHorse。用参考素材引导角色换景。 |
| happyhorse-1.0-i2v | 图生视频 | 720P 0.72 · 1080P 1.28 | 阿里云百炼 · HappyHorse。把插画首帧做成动态镜头。 |
| happyhorse-1.0-t2v | 文生视频 | 720P 0.72 · 1080P 1.28 | 阿里云百炼 · HappyHorse。按描述制作背景或气氛镜头。 |
| agentar_video_pro | 可含视频 | 480P/输入不含视频 46 · 720P/输入不含视频 46 · 1080P/输入不含视频 51 · 480P/输入含视频 28 · 720P/输入含视频 28 · 1080P/输入含视频 31 · 4K/输入不含视频 26 · 4K/输入含视频 16 | 蚂蚁数科 MaaS 上架，底层厂商待核实。有含视频输入及 4K 档，适合评估高清输出成本。 |

参考[阿里云百炼《视频生成与编辑》](https://help.aliyun.com/zh/model-studio/video-generation/)与本次价目。百炼是阿里云的模型服务平台，收录关系不代表全部由同一团队研发。场景为选型建议，蚂蚁网关的参数支持和生成效果仍需实测。

<details>
<summary>展开全部 80 个模型（按接口返回顺序）</summary>

| 序号 | 模型 ID | 计费单位 |
| ---: | --- | --- |
| 1 | deepseek-v4.1-flash-1214 | 百万Tokens |
| 2 | happywan-prime | 秒 |
| 3 | happywan | 秒 |
| 4 | minimax-m4 | 百万Tokens |
| 5 | ling-3.2-air | 百万Tokens |
| 6 | glm-5.4 | 百万Tokens |
| 7 | qwen-audio-3.1-tts-next | 百万Tokens |
| 8 | ling-3.1-flash | 百万Tokens |
| 9 | qwen4-max | 百万Tokens |
| 10 | lingsante-3.1-air-vl | 百万Tokens |
| 11 | lingsante-medguard-4b | 百万Tokens |
| 12 | minimax-h3-image-highspeed | 百万Tokens |
| 13 | lingsante-3.1-flash | 百万Tokens |
| 14 | minimax-h3-image | 百万Tokens |
| 15 | ling-3.2-flash | 百万Tokens |
| 16 | lingdt-decision-1.1-4b | 百万Tokens |
| 17 | lingdt-decision-1.1-27b | 百万Tokens |
| 18 | deepseek-v4.1-flash-1017 | 百万Tokens |
| 19 | kimi-k3.1-pro | 百万Tokens |
| 20 | lingdt-decision-1.0 | 百万Tokens |
| 21 | minimax-h3-fast | 张、秒 |
| 22 | minimax-m3.1-flash | 百万Tokens |
| 23 | ling-3.0-flash-sante | 百万Tokens |
| 24 | ling-3.0-flash-vl | 百万Tokens |
| 25 | deepseek-flash | 百万Tokens |
| 26 | kimi-k3 | 百万Tokens |
| 27 | qwen3.8-flash | 百万Tokens |
| 28 | glm-5.3-flash | 百万Tokens |
| 29 | deepseek-v4-pro-0813 | 百万Tokens |
| 30 | ling-3.0-flash-fin | 百万Tokens |
| 31 | deepseek-v4-flash-0731 | 百万Tokens |
| 32 | qwen3.8-max | 百万Tokens |
| 33 | glm-5.3 | 百万Tokens |
| 34 | minimax-h3 | 秒、张、百万Tokens |
| 35 | lingdt-3.0-flash | 百万Tokens |
| 36 | glm-5.2 | 百万Tokens |
| 37 | minimax-m3 | 百万Tokens |
| 38 | kimi-k2.7-code | 百万Tokens |
| 39 | happyhorse-1.1-r2v | 秒 |
| 40 | deepseek-v4-pro | 百万Tokens |
| 41 | step-3.7-flash | 百万Tokens |
| 42 | qwen3.7-plus | 百万Tokens |
| 43 | minimax-m2.7 | 百万Tokens |
| 44 | qwen3.7-max | 百万Tokens |
| 45 | lingdt-decision-vl-1.0-4b | 百万Tokens |
| 46 | glm-5.1 | 百万Tokens |
| 47 | kimi-k2.6 | 百万Tokens |
| 48 | happyhorse-1.1-t2v | 秒 |
| 49 | qwen3-tts-flash | 万字符 |
| 50 | happyhorse-1.1-i2v | 秒 |
| 51 | wan2.7-t2v | 秒 |
| 52 | qwen3-asr-flash | 秒 |
| 53 | wan2.7-i2v | 秒 |
| 54 | wan2.7-r2v | 秒 |
| 55 | happyhorse-1.0-video-edit | 秒 |
| 56 | happyhorse-1.0-r2v | 秒 |
| 57 | happyhorse-1.0-i2v | 秒 |
| 58 | qwen3.6-plus | 百万Tokens |
| 59 | qwen-image-2.0 | 张 |
| 60 | happyhorse-1.0-t2v | 秒 |
| 61 | qwen-coder-turbo | 百万Tokens |
| 62 | qwen3-rerank | 百万Tokens |
| 63 | text-embedding-v4 | 百万Tokens |
| 64 | qwen3-asr-flash-filetrans | 秒 |
| 65 | wan2.7-videoedit | 秒 |
| 66 | wan2.6-t2i | 张 |
| 67 | wan2.7-image | 张 |
| 68 | qwen3.5-27b | 百万Tokens |
| 69 | qwen3.6-flash | 百万Tokens |
| 70 | qwen3-coder-flash | 百万Tokens |
| 71 | qwen-image-max | 张 |
| 72 | qwen-image-plus | 张 |
| 73 | qwen3.5-plus | 百万Tokens |
| 74 | MiniMax-M2.5 | 百万Tokens |
| 75 | qwen3-vl-plus | 百万Tokens |
| 76 | agentar_image_pro | 百万Tokens |
| 77 | agentar_video_pro | 百万Tokens |
| 78 | agentar_image_basic | 百万Tokens |
| 79 | qwen3.7-flash | 百万Tokens |
| 80 | wan3.0-video | 秒 |

</details>

## 分档价格

<details>
<summary>展开所有模型的分档价格</summary>

<!-- prices:start -->
2026-12-21T08:04:37.387Z · 共 80 个模型。按接口标价列出，实际扣费以账单为准。

| 模型 | 档位 | 计费项 | 单价 | 币种 | 单位 |
|---|---|---|---:|---|---|
| deepseek-v4.1-flash-1214 | 闲时 | 输入（命中缓存） | 0.02 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1214 | 闲时 | 输入 | 1 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1214 | 闲时 | 输出 | 4 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1214 | 忙时（北京时间周一至周五（不含中国法定节假日）9:00 - 12:00、14:00 - 18:00） | 输入（命中缓存） | 0.04 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1214 | 忙时（北京时间周一至周五（不含中国法定节假日）9:00 - 12:00、14:00 - 18:00） | 输入 | 2 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1214 | 忙时（北京时间周一至周五（不含中国法定节假日）9:00 - 12:00、14:00 - 18:00） | 输出 | 8 | CNY | 百万Tokens |
| happywan-prime | 输出分辨率480P | 视频输入 | 0.27 | CNY | 秒 |
| happywan-prime | 输出分辨率480P | 视频生成 | 0.45 | CNY | 秒 |
| happywan-prime | 输出分辨率720P | 视频输入 | 0.54 | CNY | 秒 |
| happywan-prime | 输出分辨率720P | 视频生成 | 0.9 | CNY | 秒 |
| happywan-prime | 输出分辨率1080P | 视频输入 | 1.08 | CNY | 秒 |
| happywan-prime | 输出分辨率1080P | 视频生成 | 1.8 | CNY | 秒 |
| happywan | 输出分辨率480P | 视频输入 | 0.3 | CNY | 秒 |
| happywan | 输出分辨率480P | 视频生成 | 0.3 | CNY | 秒 |
| happywan | 输出分辨率720P | 视频输入 | 0.6 | CNY | 秒 |
| happywan | 输出分辨率720P | 视频生成 | 0.6 | CNY | 秒 |
| happywan | 输出分辨率1080P | 视频输入 | 1.2 | CNY | 秒 |
| happywan | 输出分辨率1080P | 视频生成 | 1.2 | CNY | 秒 |
| minimax-m4 | — | 输入（命中缓存） | 0.3 | CNY | 百万Tokens |
| minimax-m4 | — | 输入 | 5 | CNY | 百万Tokens |
| minimax-m4 | — | 输出 | 20 | CNY | 百万Tokens |
| ling-3.2-air | — | 输入 | 0.14 | CNY | 百万Tokens |
| ling-3.2-air | — | 输出 | 0.42 | CNY | 百万Tokens |
| ling-3.2-air | — | 输入（命中缓存） | 0.028 | CNY | 百万Tokens |
| glm-5.4 | — | 输入（命中缓存） | 2 | CNY | 百万Tokens |
| glm-5.4 | — | 输入 | 8 | CNY | 百万Tokens |
| glm-5.4 | — | 输出 | 28 | CNY | 百万Tokens |
| qwen-audio-3.1-tts-next | — | 输入 | 6 | CNY | 百万Tokens |
| qwen-audio-3.1-tts-next | — | 输出 | 12 | CNY | 百万Tokens |
| ling-3.1-flash | — | 输入（命中缓存） | 0.1 | CNY | 百万Tokens |
| ling-3.1-flash | — | 输入 | 0.5 | CNY | 百万Tokens |
| ling-3.1-flash | — | 输出 | 1.5 | CNY | 百万Tokens |
| qwen4-max | — | 显式缓存命中 | 0.5 | CNY | 百万Tokens |
| qwen4-max | — | 输入（命中缓存） | 0.5 | CNY | 百万Tokens |
| qwen4-max | — | 输入 | 10 | CNY | 百万Tokens |
| qwen4-max | — | 输出 | 30 | CNY | 百万Tokens |
| qwen4-max | — | 显式缓存创建（1小时） | 20 | CNY | 百万Tokens |
| qwen4-max | — | 显式缓存创建（5分钟） | 12.5 | CNY | 百万Tokens |
| lingsante-3.1-air-vl | — | 输入（命中缓存） | 0 | CNY | 百万Tokens |
| lingsante-3.1-air-vl | — | 输入 | 0 | CNY | 百万Tokens |
| lingsante-3.1-air-vl | — | 输出 | 0 | CNY | 百万Tokens |
| lingsante-medguard-4b | — | 输入（命中缓存） | 0 | CNY | 百万Tokens |
| lingsante-medguard-4b | — | 输入 | 0 | CNY | 百万Tokens |
| lingsante-medguard-4b | — | 输出 | 0 | CNY | 百万Tokens |
| minimax-h3-image-highspeed | — | 图片输出 | 50 | CNY | 百万Tokens |
| minimax-h3-image-highspeed | — | 输入（图片） | 20 | CNY | 百万Tokens |
| minimax-h3-image-highspeed | — | 输入（文本） | 15 | CNY | 百万Tokens |
| lingsante-3.1-flash | — | 输入（命中缓存） | 0 | CNY | 百万Tokens |
| lingsante-3.1-flash | — | 输入 | 0 | CNY | 百万Tokens |
| lingsante-3.1-flash | — | 输出 | 0 | CNY | 百万Tokens |
| minimax-h3-image | — | 图片输出 | 25 | CNY | 百万Tokens |
| minimax-h3-image | — | 输入（图片） | 10 | CNY | 百万Tokens |
| minimax-h3-image | — | 输入（文本） | 15 | CNY | 百万Tokens |
| ling-3.2-flash | — | 输入（命中缓存） | 0.4 | CNY | 百万Tokens |
| ling-3.2-flash | — | 输入 | 2 | CNY | 百万Tokens |
| ling-3.2-flash | — | 输出 | 6 | CNY | 百万Tokens |
| lingdt-decision-1.1-4b | — | 输入 | 0.1 | CNY | 百万Tokens |
| lingdt-decision-1.1-27b | — | 输入 | 0.2 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1017 | 闲时 | 输入（命中缓存） | 0.02 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1017 | 闲时 | 输入 | 1 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1017 | 闲时 | 输出 | 4 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1017 | 忙时（北京时间周一至周五 9:00 - 12:00、14:00 - 18:00） | 输入（命中缓存） | 0.04 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1017 | 忙时（北京时间周一至周五 9:00 - 12:00、14:00 - 18:00） | 输入 | 2 | CNY | 百万Tokens |
| deepseek-v4.1-flash-1017 | 忙时（北京时间周一至周五 9:00 - 12:00、14:00 - 18:00） | 输出 | 8 | CNY | 百万Tokens |
| kimi-k3.1-pro | — | 输入（命中缓存） | 1.3 | CNY | 百万Tokens |
| kimi-k3.1-pro | — | 输入 | 13 | CNY | 百万Tokens |
| kimi-k3.1-pro | — | 输出 | 68 | CNY | 百万Tokens |
| kimi-k3.1-pro | — | 显式缓存创建（1小时） | 26 | CNY | 百万Tokens |
| kimi-k3.1-pro | — | 显式缓存创建（5分钟） | 13 | CNY | 百万Tokens |
| lingdt-decision-1.0 | — | 输入 | 0 | CNY | 百万Tokens |
| lingdt-decision-1.0 | — | 输出 | 0 | CNY | 百万Tokens |
| minimax-h3-fast | 480P（输入图片5 张以内免费） | 输入图片 | 0.2 | CNY | 张 |
| minimax-h3-fast | 480P（输入图片5 张以内免费） | 视频输入 | 0.3 | CNY | 秒 |
| minimax-h3-fast | 480P（输入图片5 张以内免费） | 视频生成 | 0.3 | CNY | 秒 |
| minimax-h3-fast | 768P（输入图片5 张以内免费） | 输入图片 | 0.2 | CNY | 张 |
| minimax-h3-fast | 768P（输入图片5 张以内免费） | 视频输入 | 0.5 | CNY | 秒 |
| minimax-h3-fast | 768P（输入图片5 张以内免费） | 视频生成 | 0.5 | CNY | 秒 |
| minimax-m3.1-flash | — | 输入（命中缓存） | 0.1 | CNY | 百万Tokens |
| minimax-m3.1-flash | — | 输入 | 1 | CNY | 百万Tokens |
| minimax-m3.1-flash | — | 输出 | 4 | CNY | 百万Tokens |
| ling-3.0-flash-sante | — | 输入（命中缓存） | 0.056 | CNY | 百万Tokens |
| ling-3.0-flash-sante | — | 输入 | 0.28 | CNY | 百万Tokens |
| ling-3.0-flash-sante | — | 输出 | 0.84 | CNY | 百万Tokens |
| ling-3.0-flash-vl | — | 输入（命中缓存） | 0.1 | CNY | 百万Tokens |
| ling-3.0-flash-vl | — | 输入 | 0.5 | CNY | 百万Tokens |
| ling-3.0-flash-vl | — | 输出 | 1.5 | CNY | 百万Tokens |
| deepseek-flash | 闲时 | 输入（命中缓存） | 0.02 | CNY | 百万Tokens |
| deepseek-flash | 闲时 | 输入 | 1 | CNY | 百万Tokens |
| deepseek-flash | 闲时 | 输出 | 4 | CNY | 百万Tokens |
| deepseek-flash | 忙时（北京时间周一至周五 9:00 - 12:00、14:00 - 18:00） | 输入（命中缓存） | 0.04 | CNY | 百万Tokens |
| deepseek-flash | 忙时（北京时间周一至周五 9:00 - 12:00、14:00 - 18:00） | 输入 | 2 | CNY | 百万Tokens |
| deepseek-flash | 忙时（北京时间周一至周五 9:00 - 12:00、14:00 - 18:00） | 输出 | 8 | CNY | 百万Tokens |
| kimi-k3 | — | 输入（命中缓存） | 2 | CNY | 百万Tokens |
| kimi-k3 | — | 输入 | 20 | CNY | 百万Tokens |
| kimi-k3 | — | 输出 | 100 | CNY | 百万Tokens |
| kimi-k3 | — | 显式缓存创建（1小时） | 40 | CNY | 百万Tokens |
| kimi-k3 | — | 显式缓存创建（5分钟） | 20 | CNY | 百万Tokens |
| qwen3.8-flash | — | 显式缓存命中 | 0.1 | CNY | 百万Tokens |
| qwen3.8-flash | — | 输入（命中缓存） | 0.1 | CNY | 百万Tokens |
| qwen3.8-flash | — | 显式缓存创建 | 1.25 | CNY | 百万Tokens |
| qwen3.8-flash | — | 输入 | 0.8 | CNY | 百万Tokens |
| qwen3.8-flash | — | 输出 | 2.7 | CNY | 百万Tokens |
| glm-5.3-flash | — | 输入（命中缓存） | 0.23 | CNY | 百万Tokens |
| glm-5.3-flash | — | 输入 | 0.8 | CNY | 百万Tokens |
| glm-5.3-flash | — | 输出 | 2.8 | CNY | 百万Tokens |
| deepseek-v4-pro-0813 | 闲时 | 输入（命中缓存） | 0.3375 | CNY | 百万Tokens |
| deepseek-v4-pro-0813 | 闲时 | 输入 | 3.375 | CNY | 百万Tokens |
| deepseek-v4-pro-0813 | 闲时 | 输出 | 10.125 | CNY | 百万Tokens |
| deepseek-v4-pro-0813 | 忙时 | 输入（命中缓存） | 0.675 | CNY | 百万Tokens |
| deepseek-v4-pro-0813 | 忙时 | 输入 | 6.75 | CNY | 百万Tokens |
| deepseek-v4-pro-0813 | 忙时 | 输出 | 20.25 | CNY | 百万Tokens |
| ling-3.0-flash-fin | — | 输入（命中缓存） | 0.056 | CNY | 百万Tokens |
| ling-3.0-flash-fin | — | 输入 | 0.28 | CNY | 百万Tokens |
| ling-3.0-flash-fin | — | 输出 | 0.84 | CNY | 百万Tokens |
| deepseek-v4-flash-0731 | 闲时 | 输入（命中缓存） | 0.105 | CNY | 百万Tokens |
| deepseek-v4-flash-0731 | 闲时 | 输入 | 1.05 | CNY | 百万Tokens |
| deepseek-v4-flash-0731 | 闲时 | 输出 | 3.15 | CNY | 百万Tokens |
| deepseek-v4-flash-0731 | 忙时 | 输入（命中缓存） | 0.21 | CNY | 百万Tokens |
| deepseek-v4-flash-0731 | 忙时 | 输入 | 2.1 | CNY | 百万Tokens |
| deepseek-v4-flash-0731 | 忙时 | 输出 | 6.3 | CNY | 百万Tokens |
| qwen3.8-max | — | 输入 | 10.8 | CNY | 百万Tokens |
| qwen3.8-max | — | 输出 | 32.4 | CNY | 百万Tokens |
| qwen3.8-max | — | 输入（命中缓存） | 1.35 | CNY | 百万Tokens |
| qwen3.8-max | — | 显式缓存创建 | 13.5 | CNY | 百万Tokens |
| qwen3.8-max | — | 显式缓存命中 | 0.9 | CNY | 百万Tokens |
| glm-5.3 | — | 输入（命中缓存） | 1.7 | CNY | 百万Tokens |
| glm-5.3 | — | 输入 | 6.8 | CNY | 百万Tokens |
| glm-5.3 | — | 输出 | 23.8 | CNY | 百万Tokens |
| minimax-h3 | 2K | 视频生成 | 0.72 | CNY | 秒 |
| minimax-h3 | 2K | 输入图片 | 0.18 | CNY | 张 |
| minimax-h3 | 2K | 视频输入 | 0.72 | CNY | 秒 |
| minimax-h3 | 768p | 视频生成 | 0.45 | CNY | 秒 |
| minimax-h3 | 768p | 输入图片 | 0.18 | CNY | 张 |
| minimax-h3 | 768p | 视频输入 | 0.45 | CNY | 秒 |
| minimax-h3 | 768p->2K | 视频生成 | 0.27 | CNY | 秒 |
| minimax-h3 | 768p->2K | 输入图片 | 0.135 | CNY | 张 |
| minimax-h3 | 768p->2K | 视频输入 | 0.27 | CNY | 秒 |
| minimax-h3 | H3-Context-IR | 输入 | 5.22 | CNY | 百万Tokens |
| minimax-h3 | H3-Context-IR | 输出 | 20.7 | CNY | 百万Tokens |
| lingdt-3.0-flash | — | 输入（命中缓存） | 0.028 | CNY | 百万Tokens |
| lingdt-3.0-flash | — | 输入 | 0.14 | CNY | 百万Tokens |
| lingdt-3.0-flash | — | 输出 | 0.42 | CNY | 百万Tokens |
| glm-5.2 | — | 输入（命中缓存） | 1.3 | CNY | 百万Tokens |
| glm-5.2 | — | 输入 | 5.2 | CNY | 百万Tokens |
| glm-5.2 | — | 输出 | 18.2 | CNY | 百万Tokens |
| minimax-m3 | 输入≤512K | 输入 | 2.1 | CNY | 百万Tokens |
| minimax-m3 | 输入≤512K | 输出 | 8.4 | CNY | 百万Tokens |
| minimax-m3 | 输入≤512K | 输入（命中缓存） | 0.42 | CNY | 百万Tokens |
| minimax-m3 | 512K<输入≤1024K | 输入 | 4.2 | CNY | 百万Tokens |
| minimax-m3 | 512K<输入≤1024K | 输出 | 16.8 | CNY | 百万Tokens |
| minimax-m3 | 512K<输入≤1024K | 输入（命中缓存） | 0.84 | CNY | 百万Tokens |
| kimi-k2.7-code | 输入≤256K | 输入 | 6.5 | CNY | 百万Tokens |
| kimi-k2.7-code | 输入≤256K | 输出 | 27 | CNY | 百万Tokens |
| kimi-k2.7-code | 输入≤256K | 输入（命中缓存） | 1.3 | CNY | 百万Tokens |
| kimi-k2.7-code | 输入≤256K | 显式缓存创建 | 8.125 | CNY | 百万Tokens |
| kimi-k2.7-code | 输入≤256K | 显式缓存命中 | 0.65 | CNY | 百万Tokens |
| happyhorse-1.1-r2v | — | 视频生成（720P） | 0.54 | CNY | 秒 |
| happyhorse-1.1-r2v | — | 视频生成（1080P） | 0.72 | CNY | 秒 |
| deepseek-v4-pro | 输入≤1024K | 输入 | 12 | CNY | 百万Tokens |
| deepseek-v4-pro | 输入≤1024K | 输出 | 24 | CNY | 百万Tokens |
| deepseek-v4-pro | 输入≤1024K | 输入缓存命中 | 1 | CNY | 百万Tokens |
| step-3.7-flash | 输入≤256K | 输入 | 1.37 | CNY | 百万Tokens |
| step-3.7-flash | 输入≤256K | 输出 | 8.1 | CNY | 百万Tokens |
| step-3.7-flash | 输入≤256K | 输入（命中缓存） | 0.27 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 输入 | 1.3 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 输出 | 5.2 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 输入（命中缓存） | 0.26 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 输出（Batch Chat） | 5.2 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 显式缓存创建 | 1.625 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 输入（Batch Chat） | 1.3 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 输入（Batch File） | 0.65 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 输出（Batch Chat） | 2.6 | CNY | 百万Tokens |
| qwen3.7-plus | 输入≤256K | 显式缓存命中 | 0.13 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 输入 | 3.9 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 输出 | 15.6 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 输入（Batch File） | 1.95 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 输出（Batch File） | 7.8 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 输入（Batch Chat） | 3.9 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 输出（Batch Chat） | 15.6 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 显式缓存创建 | 4.875 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 显式缓存命中 | 0.39 | CNY | 百万Tokens |
| qwen3.7-plus | 256K<输入≤1024K | 输入（命中缓存） | 0.78 | CNY | 百万Tokens |
| minimax-m2.7 | 输入≤204K | 输入 | 2.1 | CNY | 百万Tokens |
| minimax-m2.7 | 输入≤204K | 输出 | 8.4 | CNY | 百万Tokens |
| minimax-m2.7 | 输入≤204K | 显式缓存创建 | 2.625 | CNY | 百万Tokens |
| minimax-m2.7 | 输入≤204K | 显式缓存命中 | 0.42 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 输入（Batch Chat） | 12 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 输入（Batch File） | 6 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 显式缓存命中 | 1.2 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 输入（命中缓存） | 2.4 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 显式缓存创建 | 15 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 输入 | 12 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 输出 | 36 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 输出（Batch Chat） | 36 | CNY | 百万Tokens |
| qwen3.7-max | 输入≤1024K | 输出（Batch File） | 18 | CNY | 百万Tokens |
| lingdt-decision-vl-1.0-4b | — | 输入 | 0.1 | CNY | 百万Tokens |
| glm-5.1 | 输入≤32K | 输入 | 6 | CNY | 百万Tokens |
| glm-5.1 | 输入≤32K | 输出 | 24 | CNY | 百万Tokens |
| glm-5.1 | 输入≤32K | 输入缓存命中 | 1.2 | CNY | 百万Tokens |
| glm-5.1 | 输入≤32K | 显示缓存创建 | 7.5 | CNY | 百万Tokens |
| glm-5.1 | 输入≤32K | 显示缓存命中 | 0.6 | CNY | 百万Tokens |
| glm-5.1 | 32K<输入≤200K | 输入 | 8 | CNY | 百万Tokens |
| glm-5.1 | 32K<输入≤200K | 输出 | 28 | CNY | 百万Tokens |
| glm-5.1 | 32K<输入≤200K | 输入缓存命中 | 1.6 | CNY | 百万Tokens |
| glm-5.1 | 32K<输入≤200K | 显示缓存创建 | 1 | CNY | 百万Tokens |
| glm-5.1 | 32K<输入≤200K | 显示缓存命中 | 0.8 | CNY | 百万Tokens |
| kimi-k2.6 | 输入≤256K | 显式缓存命中 | 0.65 | CNY | 百万Tokens |
| kimi-k2.6 | 输入≤256K | 输入（命中缓存） | 1.4 | CNY | 百万Tokens |
| kimi-k2.6 | 输入≤256K | 显式缓存创建 | 8.125 | CNY | 百万Tokens |
| kimi-k2.6 | 输入≤256K | 输入 | 6.5 | CNY | 百万Tokens |
| kimi-k2.6 | 输入≤256K | 输出 | 27 | CNY | 百万Tokens |
| happyhorse-1.1-t2v | — | 视频生成（720P） | 0.54 | CNY | 秒 |
| happyhorse-1.1-t2v | — | 视频生成（1080P） | 0.72 | CNY | 秒 |
| qwen3-tts-flash | — | 语音合成 | 0.8 | CNY | 万字符 |
| happyhorse-1.1-i2v | — | 视频生成（720P） | 0.54 | CNY | 秒 |
| happyhorse-1.1-i2v | — | 视频生成（1080P） | 0.72 | CNY | 秒 |
| wan2.7-t2v | 输出分辨率720P | 视频生成 | 0.6 | CNY | 秒 |
| wan2.7-t2v | 输出分辨率1080P | 视频生成 | 1 | CNY | 秒 |
| qwen3-asr-flash | — | 语音合成 | 0.0002 | CNY | 秒 |
| wan2.7-i2v | 输出分辨率720P | 视频生成 | 0.6 | CNY | 秒 |
| wan2.7-i2v | 输出分辨率1080P | 视频生成 | 1 | CNY | 秒 |
| wan2.7-r2v | 输出分辨率720P | 视频输入 | 0.6 | CNY | 秒 |
| wan2.7-r2v | 输出分辨率720P | 视频生成 | 0.6 | CNY | 秒 |
| wan2.7-r2v | 输出分辨率1080P | 视频输入 | 1 | CNY | 秒 |
| wan2.7-r2v | 输出分辨率1080P | 视频生成 | 1 | CNY | 秒 |
| happyhorse-1.0-video-edit | — | 视频生成（720P） | 0.72 | CNY | 秒 |
| happyhorse-1.0-video-edit | — | 视频生成（1080P） | 1.28 | CNY | 秒 |
| happyhorse-1.0-r2v | — | 视频生成（720P） | 0.72 | CNY | 秒 |
| happyhorse-1.0-r2v | — | 视频生成（1080P） | 1.28 | CNY | 秒 |
| happyhorse-1.0-i2v | — | 视频生成（720P） | 0.72 | CNY | 秒 |
| happyhorse-1.0-i2v | — | 视频生成（1080P） | 1.28 | CNY | 秒 |
| qwen3.6-plus | 输入≤256K | 输入 | 2 | CNY | 百万Tokens |
| qwen3.6-plus | 输入≤256K | 输出 | 12 | CNY | 百万Tokens |
| qwen3.6-plus | 输入≤256K | 输入（Batch File） | 1 | CNY | 百万Tokens |
| qwen3.6-plus | 输入≤256K | 输出（Batch File） | 6 | CNY | 百万Tokens |
| qwen3.6-plus | 输入≤256K | 显示缓存创建 | 2.5 | CNY | 百万Tokens |
| qwen3.6-plus | 输入≤256K | 显示缓存命中 | 0.2 | CNY | 百万Tokens |
| qwen3.6-plus | 输入≤256K | 输出（Batch Chat） | 12 | CNY | 百万Tokens |
| qwen3.6-plus | 输入≤256K | 输入（Batch Chat） | 2 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 输入 | 8 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 输出 | 48 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 输入（Batch File） | 4 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 输出（Batch File） | 24 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 显示缓存创建 | 10 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 显示缓存命中 | 0.8 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 输出（Batch Chat） | 48 | CNY | 百万Tokens |
| qwen3.6-plus | 256K<输入≤1024K | 输入（Batch Chat） | 8 | CNY | 百万Tokens |
| qwen-image-2.0 | — | 生成的张数 | 0.2 | CNY | 张 |
| happyhorse-1.0-t2v | — | 视频生成（720P） | 0.72 | CNY | 秒 |
| happyhorse-1.0-t2v | — | 视频生成（1080P） | 1.28 | CNY | 秒 |
| qwen-coder-turbo | 输入≤126K | 输入 | 2 | CNY | 百万Tokens |
| qwen-coder-turbo | 输入≤126K | 输出 | 6 | CNY | 百万Tokens |
| qwen3-rerank | 输入≤8K | 输入 | 0.5 | CNY | 百万Tokens |
| text-embedding-v4 | 输入≤4K | 输入 | 0.5 | CNY | 百万Tokens |
| qwen3-asr-flash-filetrans | — | 音频时长 | 0.0002 | CNY | 秒 |
| wan2.7-videoedit | 输出分辨率720P | 视频输入 | 0.6 | CNY | 秒 |
| wan2.7-videoedit | 输出分辨率720P | 视频生成 | 0.6 | CNY | 秒 |
| wan2.7-videoedit | 输出分辨率1080P | 视频输入 | 1 | CNY | 秒 |
| wan2.7-videoedit | 输出分辨率1080P | 视频生成 | 1 | CNY | 秒 |
| wan2.6-t2i | — | 生成的张数 | 0.016 | CNY | 张 |
| wan2.7-image | — | 生成的张数 | 0.2 | CNY | 张 |
| qwen3.5-27b | 输入≤128K | 输入 | 0.6 | CNY | 百万Tokens |
| qwen3.5-27b | 输入≤128K | 输出 | 4.8 | CNY | 百万Tokens |
| qwen3.5-27b | 128K<输入≤256K | 输入 | 1.8 | CNY | 百万Tokens |
| qwen3.5-27b | 128K<输入≤256K | 输出 | 14.4 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 输入 | 1.2 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 输出 | 7.2 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 显示缓存创建 | 1.5 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 显示缓存命中 | 0.12 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 输入（Batch File） | 0.6 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 输入（Batch Chat） | 1.2 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 输出（Batch File） | 3.6 | CNY | 百万Tokens |
| qwen3.6-flash | 输入≤256K | 输出（Batch Chat） | 7.2 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 输入 | 4.8 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 输出 | 28.8 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 显示缓存创建 | 6 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 显示缓存命中 | 0.48 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 输入（Batch File） | 2.4 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 输入（Batch Chat） | 4.8 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 输出（Batch File） | 14.4 | CNY | 百万Tokens |
| qwen3.6-flash | 256K<输入≤1024K | 输出（Batch Chat） | 28.8 | CNY | 百万Tokens |
| qwen3-coder-flash | 输入≤32K | 输入 | 1 | CNY | 百万Tokens |
| qwen3-coder-flash | 输入≤32K | 输出 | 4 | CNY | 百万Tokens |
| qwen3-coder-flash | 输入≤32K | 显示缓存创建 | 1.25 | CNY | 百万Tokens |
| qwen3-coder-flash | 输入≤32K | 显示缓存命中 | 0.1 | CNY | 百万Tokens |
| qwen-image-max | — | 生成的张数 | 0.5 | CNY | 张 |
| qwen-image-plus | — | 生成的张数 | 0.2 | CNY | 张 |
| qwen3.5-plus | 输入≤128K | 输入（Batch Chat） | 0.8 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 输入（Batch File） | 0.4 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 显式缓存命中 | 0.08 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 输入（命中缓存） | 0.08 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 显式缓存创建 | 1 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 输入 | 0.8 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 输出 | 4.8 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 输出（Batch Chat） | 4.8 | CNY | 百万Tokens |
| qwen3.5-plus | 输入≤128K | 输出（Batch File） | 2.4 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 输入（Batch Chat） | 2 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 输入（Batch File） | 1 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 显式缓存命中 | 0.2 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 输入（命中缓存） | 0.2 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 显式缓存创建 | 2.5 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 输入 | 2 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 输出 | 12 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 输出（Batch Chat） | 12 | CNY | 百万Tokens |
| qwen3.5-plus | 128K<输入≤256K | 输出（Batch File） | 6 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 输入（Batch Chat） | 4 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 输入（Batch File） | 2 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 显式缓存命中 | 0.4 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 输入（命中缓存） | 0.4 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 显式缓存创建 | 5 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 输入 | 4 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 输出 | 24 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 输出（Batch Chat） | 24 | CNY | 百万Tokens |
| qwen3.5-plus | 256K<输入≤1M | 输出（Batch File） | 12 | CNY | 百万Tokens |
| MiniMax-M2.5 | 输入≤200K | 输入 | 2.1 | CNY | 百万Tokens |
| MiniMax-M2.5 | 输入≤200K | 输出 | 8.4 | CNY | 百万Tokens |
| MiniMax-M2.5 | 输入≤200K | 输入（命中缓存） | 0.42 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 输入 | 1 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 输出 | 10 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 输入（Batch File） | 0.5 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 输出（Batch File） | 5 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 显示缓存创建 | 1.25 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 显示缓存命中 | 0.1 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 输入（Batch Chat） | 1 | CNY | 百万Tokens |
| qwen3-vl-plus | 输入≤32K | 输出（Batch Chat） | 10 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 输入 | 1.5 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 输出 | 15 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 输入（Batch File） | 0.75 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 输出（Batch File） | 7.5 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 显示缓存创建 | 1.88 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 显示缓存命中 | 0.15 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 输入（Batch Chat） | 1.5 | CNY | 百万Tokens |
| qwen3-vl-plus | 32K<输入≤128K | 输出（Batch Chat） | 15 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 输入 | 3 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 输出 | 30 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 输入（Batch File） | 1.5 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 输出（Batch File） | 15 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 显示缓存创建 | 3.75 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 显示缓存命中 | 0.3 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 输入（Batch Chat） | 3 | CNY | 百万Tokens |
| qwen3-vl-plus | 128K<输入≤256K | 输出（Batch Chat） | 30 | CNY | 百万Tokens |
| agentar_image_pro | — | 输入 | 35 | CNY | 百万Tokens |
| agentar_image_pro | — | 图片输出 | 210 | CNY | 百万Tokens |
| agentar_image_pro | — | 输入（命中缓存） | 8.75 | CNY | 百万Tokens |
| agentar_image_pro | — | 输入（图片） | 56 | CNY | 百万Tokens |
| agentar_image_pro | — | 图片（命中缓存） | 14 | CNY | 百万Tokens |
| agentar_video_pro | 480P/输入不含视频 | 视频生成_M | 46 | CNY | 百万Tokens |
| agentar_video_pro | 720P/输入不含视频 | 视频生成_M | 46 | CNY | 百万Tokens |
| agentar_video_pro | 1080P/输入不含视频 | 视频生成_M | 51 | CNY | 百万Tokens |
| agentar_video_pro | 480P/输入含视频 | 视频生成_M | 28 | CNY | 百万Tokens |
| agentar_video_pro | 720P/输入含视频 | 视频生成_M | 28 | CNY | 百万Tokens |
| agentar_video_pro | 1080P/输入含视频 | 视频生成_M | 31 | CNY | 百万Tokens |
| agentar_video_pro | 4K/输入不含视频 | 视频生成_M | 26 | CNY | 百万Tokens |
| agentar_video_pro | 4K/输入含视频 | 视频生成_M | 16 | CNY | 百万Tokens |
| agentar_image_basic | — | 输入 | 3.5 | CNY | 百万Tokens |
| agentar_image_basic | — | 输出 | 21 | CNY | 百万Tokens |
| agentar_image_basic | — | 图片输出 | 420 | CNY | 百万Tokens |
| qwen3.7-flash | 输入≤32K | 显式缓存命中 | 0.02 | CNY | 百万Tokens |
| qwen3.7-flash | 输入≤32K | 输入（命中缓存） | 0.04 | CNY | 百万Tokens |
| qwen3.7-flash | 输入≤32K | 显式缓存创建 | 0.25 | CNY | 百万Tokens |
| qwen3.7-flash | 输入≤32K | 输入 | 0.2 | CNY | 百万Tokens |
| qwen3.7-flash | 输入≤32K | 输出 | 0.8 | CNY | 百万Tokens |
| qwen3.7-flash | 32K<输入≤256K | 输入 | 0.6 | CNY | 百万Tokens |
| qwen3.7-flash | 32K<输入≤256K | 输出 | 2.4 | CNY | 百万Tokens |
| qwen3.7-flash | 32K<输入≤256K | 输入（命中缓存） | 0.12 | CNY | 百万Tokens |
| qwen3.7-flash | 32K<输入≤256K | 显式缓存创建 | 0.75 | CNY | 百万Tokens |
| qwen3.7-flash | 32K<输入≤256K | 显式缓存命中 | 0.06 | CNY | 百万Tokens |
| qwen3.7-flash | 256K<输入≤1M | 输入 | 1.2 | CNY | 百万Tokens |
| qwen3.7-flash | 256K<输入≤1M | 输出 | 4.8 | CNY | 百万Tokens |
| qwen3.7-flash | 256K<输入≤1M | 输入（命中缓存） | 0.24 | CNY | 百万Tokens |
| qwen3.7-flash | 256K<输入≤1M | 显式缓存创建 | 1.5 | CNY | 百万Tokens |
| qwen3.7-flash | 256K<输入≤1M | 显式缓存命中 | 0.12 | CNY | 百万Tokens |
| wan3.0-video | 输出分辨率480P | 视频输入 | 0.3 | CNY | 秒 |
| wan3.0-video | 输出分辨率480P | 视频生成 | 0.3 | CNY | 秒 |
| wan3.0-video | 输出分辨率720P | 视频输入 | 0.6 | CNY | 秒 |
| wan3.0-video | 输出分辨率720P | 视频生成 | 0.6 | CNY | 秒 |
| wan3.0-video | 输出分辨率1080P | 视频输入 | 1.2 | CNY | 秒 |
| wan3.0-video | 输出分辨率1080P | 视频生成 | 1.2 | CNY | 秒 |
<!-- prices:end -->

</details>

## 支付宝邀请奖励与 Token Plan

2026 年 12 月 21 日，蚂蚁数科 MaaS 活动页显示，受邀新用户注册并绑定邀请关系后，双方各得 **2,000 Credits**，每日邀请新用户上限为 10 人。以下网页截图已裁去账号信息。

![支付宝邀请活动奖励及规则](images/screenshot/alipay-invite-rewards-20261221.png)

在「我的订阅」中可以看到已生效的邀请奖励。页面提示使用 Token Plan for Agent 专用 API Key 才能抵扣套餐额度，未使用的余额到期作废。

![Token Plan 订阅页的专用密钥提示与邀请奖励状态](images/screenshot/alipay-token-plan-20261221.png)

点左侧「我的订阅」可以查看总余额和每笔奖励的到期日。12 月 21 日截图时，我收到 5 笔邀请奖励，共 10,000 Credits，已使用 6,273.54，剩余 **3,726.46 Credits**。下方每张套餐卡片左侧的数字是已用额度，右侧百分比才是剩余比例。

![我的订阅中 5 笔邀请奖励的使用明细、剩余额度及左下角邀请入口](images/screenshot/alipay-invite-credit-balance-20261221.png)

<a id="视频体验记录"></a>

## Clawd 的 AI 视频渲染大赛

<p align="center">
  <a href="images/claude.clawd.png"><img src="images/claude.clawd.png" width="220" alt="Clawd 原始参考图，一只橘红色的像素小螃蟹"></a>
</p>

**同一个 Clawd，九种演法。** 把上面这只小螃蟹交给不同的 AI 模型，看看它们会怎么拍「Claude 账号被 Anthropic 封禁」。有的让它开赛车，有的把它塞进抓娃娃机，还有的让它坐着纸船出海。

大多数短片直接把这张图作为参考图传给视频 API。第 3 条接着已有片段往下拍，第 9 条则用这张图让千问画出八张分镜，再加上运镜和转场。

画风和场景随便换，**台词一个字都不改**。九种 Edge TTS 音色念的都是同一篇封号文案，改编自《原神》「你说得对，但是……」这个梗。

P1 让九个声音接力念完一遍台词，再讲制作流程和积分花费。P2 按下方编号完整连播九条短片。

**九条短片共用的原版文案** · [下载原版字幕](subtitles/api/clawd-full.srt)

> 你说得对，但是「Claude账号被Anthropic封禁」是由Anthropic自主研发的一款全新账号风控体验。
>
> 事件发生在一个被称作「服务条款」的合规世界中，在这里，被风控选中的人将被授予「封禁通知」，导引审查之力。
>
> 用户将扮演一位名为「Claude账号」的神秘角色，在自由的使用中邂逅性格各异、能力独特的提示词们，和它们一起完成复杂任务，触碰政策边界——同时，逐步发掘「账号被Anthropic封禁」的真相。

| 分 P | 时长 | 字幕 |
| --- | ---: | --- |
| P1 精简讲解 | 03:17 | [P1-精简讲解.srt](subtitles/bilibili/P1-精简讲解.srt) |
| P2 九条纯享 | 05:11 | [P2-九条纯享.srt](subtitles/bilibili/P2-九条纯享.srt) |

<details>
<summary>展开 6 张 B 站封面 · 1920 × 1080，点击图片查看原图</summary>

| 01 月下纸船 | 02 渲染大赛 |
| --- | --- |
| [![免费鸡蛋拍了九条片](images/covers/bilibili/01-moon.jpg)](images/covers/bilibili/01-moon.jpg) | [![一张图，九种演法](images/covers/bilibili/02-contest.jpg)](images/covers/bilibili/02-contest.jpg) |
| **03 封号梗** | **04 积分花费** |
| [![你说得对，但是号没了](images/covers/bilibili/03-ban.jpg)](images/covers/bilibili/03-ban.jpg) | [![8000 积分都花哪了](images/covers/bilibili/04-credits.jpg)](images/covers/bilibili/04-credits.jpg) |
| **05 九条纯享** | **06 制作教程** |
| [![九条纯享](images/covers/bilibili/05-marathon.jpg)](images/covers/bilibili/05-marathon.jpg) | [![免费鸡蛋能做 AI 视频？](images/covers/bilibili/06-tutorial.jpg)](images/covers/bilibili/06-tutorial.jpg) |

</details>

每个版本下方都列出了对应的仓库相对路径。视频生成脚本使用 `--submit` 时会请求计费接口。只想本地合成时，可把对应 Release 的原片放进与脚本目录同名的 `output/` 子目录，再运行配音和合成脚本。

MiniMax 和万相使用仓库里的 [Clawd 原图](images/claude.clawd.png) 作为参考。HappyWan 第 3 条用 Release 中的 `opening.mp4` 续拍，第 4、5 条直接使用 `images/claude.clawd.png` 作为角色参考图。H3 Fast 的云希配音脚本按原始参数补写，合成沿用[原版字幕](subtitles/api/clawd-full.srt)。

### 1. MiniMax H3 Fast · 开局出金，号没了

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-fast-20261221"><img src="images/screenshot/minimax-h3-fast-20261221-164114/clawd-voiced.png" width="280" alt="MiniMax H3 Fast 配音版第 5.55 秒，Clawd 打开金色宝箱"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-fast-20261221)

脚本目录 [`scripts/minimax-h3-fast-20261221-164114/`](scripts/minimax-h3-fast-20261221-164114/)

[视频生成](scripts/minimax-h3-fast-20261221-164114/video.mjs) · [配音与字幕](scripts/minimax-h3-fast-20261221-164114/voice.py) · [本地合成](scripts/minimax-h3-fast-20261221-164114/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 33.46 秒 | 完整旁白、18 段中文字幕，保留并压低原声 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-fast-20261221/clawd-voiced.mp4) |
| 模型直出原片 | 15.08 秒 | 仅用 Clawd 原图和文字提示生成，含模型原声 | [下载 clawd.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-fast-20261221/clawd.mp4) |

两版均为 480 × 864 竖屏。原片里，Clawd 打开宝箱，抽出一枚把自己拍扁的公章。为了让公章落下的瞬间对上「封禁通知」，配音版稍微放慢了前半段。约 17.4 秒后，镜头放大并水平翻转，重放这段冒险，让 32.7 秒的旁白自然读完。

#### 本地合成工具

![Node.js 24.23.0](https://img.shields.io/badge/Node.js-24.23.0-339933?logo=nodedotjs&logoColor=white)
![node:child_process execFileSync](https://img.shields.io/badge/node%3Achild__process-execFileSync-41454A?logo=javascript&logoColor=white)
![FFmpeg N-120214](https://img.shields.io/badge/FFmpeg-N--120214-007808?logo=ffmpeg&logoColor=white)
![uv 0.9.28](https://img.shields.io/badge/uv-0.9.28-6534B8?logo=uv&logoColor=white)
![edge-tts 7.4.2](https://img.shields.io/badge/edge--tts-7.4.2-3776AB?logo=python&logoColor=white)

用 uv 运行 Python 的 `edge-tts`，选择云希（`zh-CN-YunxiNeural`）合成旁白，按词级时间戳整理 [SRT 字幕](subtitles/api/clawd-full.srt)。Node.js 脚本通过内置模块 `node:child_process` 的 `execFileSync` 调用 FFmpeg，完成变速、字幕烧录、混音与 H.264/AAC 编码。合成脚本无需第三方 npm 包。

### 2. MiniMax H3 Fast · 冲线夺冠，账号禁赛

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-fast-20261221-kart"><img src="images/screenshot/minimax-h3-fast-20261221-193853/clawd-voiced.png" width="280" alt="Clawd 驾驶卡丁车冲过终点"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-fast-20261221-kart)

脚本目录 [`scripts/minimax-h3-fast-20261221-193853/`](scripts/minimax-h3-fast-20261221-193853/)

[视频生成](scripts/minimax-h3-fast-20261221-193853/video.mjs) · [配音与字幕](scripts/minimax-h3-fast-20261221-193853/voice.py) · [本地合成](scripts/minimax-h3-fast-20261221-193853/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 34.00 秒 | 陕西晓妮、18 段中文字幕，480 × 864 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-fast-20261221-kart/clawd-voiced.mp4) |
| 模型直出原片 | 15.08 秒 | 霓虹赛道，含模型原声 | [下载 clawd.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-fast-20261221-kart/clawd.mp4) |

Clawd 刚冲过终点，奖杯还没摸到，禁止通行牌就落了下来。和第 1 条一样，这次给模型写了分镜。配音版在约 17.37 秒开始倒放画面和赛道音效，旁白和字幕继续向前。

### 3. HappyWan · 退回原寄处

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/happywan-20261221"><img src="images/screenshot/happywan-20261221-180049/clawd-voiced.png" width="280" alt="HappyWan · 退回原寄处，Clawd 变成邮票"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/happywan-20261221)

脚本目录 [`scripts/happywan-20261221-180049/`](scripts/happywan-20261221-180049/)

[视频生成](scripts/happywan-20261221-180049/video.mjs) · [配音与字幕](scripts/happywan-20261221-180049/voice.py) · [本地合成](scripts/happywan-20261221-180049/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 32.30 秒 | 晓伊女声、18 段中文字幕，480 × 854 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/happywan-20261221/clawd-voiced.mp4) |
| 原片开头 | 5.04 秒 | 神殿里的公章把 Clawd 拍成薄片 | [下载 opening.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/happywan-20261221/opening.mp4) |
| 模型续拍 | 25.04 秒 | 从邮票到纸飞机，最后回到邮局 | [下载 continuation.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/happywan-20261221/continuation.mp4) |

Clawd 被拍成一张邮票，搭上纸飞机逃出邮局，最后又从红邮箱里冒了出来。用原片最后一帧引导续拍，保留了开头，没有循环镜头。

### 4. HappyWan · 做着做着，自己被打包了

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/happywan-20261221-cake"><img src="images/screenshot/happywan-20261221-202311/clawd-voiced.png" width="280" alt="Clawd 戴着厨师帽给草莓蛋糕挤奶油"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/happywan-20261221-cake)

脚本目录 [`scripts/happywan-20261221-202311/`](scripts/happywan-20261221-202311/)

[视频生成](scripts/happywan-20261221-202311/video.mjs) · [配音与字幕](scripts/happywan-20261221-202311/voice.py) · [本地合成](scripts/happywan-20261221-202311/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 35.75 秒 | 晓臻配音、18 段中文字幕，480 × 854 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/happywan-20261221-cake/clawd-voiced.mp4) |
| 模型直出原片 | 30.04 秒 | 指定分镜，含模型原声 | [下载 original.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/happywan-20261221-cake/original.mp4) |

这次按时间写了分镜。Clawd 戴上厨师帽，给草莓蛋糕挤奶油。一转眼，它自己却成了蛋糕装饰，刚从奶油里挣脱，又被装进了外卖盒。配音版按旁白时长调整播放速度，全程正放。

### 5. HappyWan · 风控世界大冒险

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/happywan-20261221-adventure"><img src="images/screenshot/happywan-20261221-202312/clawd-voiced.png" width="280" alt="Clawd 和几何小伙伴被红色巨眼盯上"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/happywan-20261221-adventure)

脚本目录 [`scripts/happywan-20261221-202312/`](scripts/happywan-20261221-202312/)

[视频生成](scripts/happywan-20261221-202312/video.mjs) · [配音与字幕](scripts/happywan-20261221-202312/voice.py) · [本地合成](scripts/happywan-20261221-202312/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 30.08 秒 | 云哲配音、18 段中文字幕，480 × 854 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/happywan-20261221-adventure/clawd-voiced.mp4) |
| 模型直出原片 | 30.04 秒 | 模型自由发挥，含模型原声 | [下载 original.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/happywan-20261221-adventure/original.mp4) |

只给 HappyWan 角色参考图、旁白文案和喜剧方向，场景和剧情交给模型发挥。Clawd 走上悬空阶梯，遇到一群几何形状的小伙伴，头顶突然睁开一只红色巨眼。配音版按旁白时长调整播放速度，全程正放。

### 6. MiniMax H3 标准版 · Claude 账号的最后一天

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-20261221"><img src="images/screenshot/minimax-h3-20261221-173604/clawd-voiced.png" width="280" alt="MiniMax H3 标准版 · Claude 账号的最后一天，配音版最后一帧"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-20261221)

脚本目录 [`scripts/minimax-h3-20261221-173604/`](scripts/minimax-h3-20261221-173604/)

[视频生成](scripts/minimax-h3-20261221-173604/video.mjs) · [配音与字幕](scripts/minimax-h3-20261221-173604/voice.py) · [本地合成](scripts/minimax-h3-20261221-173604/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 33.75 秒 | 云健男声、18 段中文字幕，保留并压低原声 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-20261221/clawd-voiced.mp4) |
| 模型直出第 1 段 | 15.08 秒 | 键盘冒火花，机械眼锁定主角 | [下载 part1.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-20261221/part1.mp4) |
| 模型直出第 2 段 | 15.08 秒 | 警告弹窗追逐，激光落下 | [下载 part2.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-20261221/part2.mp4) |

两段 768 × 1344 的 AI 原片各约 15 秒，在机械眼锁定 Clawd 后切到追逐镜头，最后一朵白花从墓碑后探出来。

### 7. MiniMax H3 标准版 · 抓娃娃机里的 Claude

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-20261221-claw-machine"><img src="images/screenshot/minimax-h3-20261221-180335/clawd-voiced.png" width="280" alt="MiniMax H3 标准版 · 抓娃娃机里的 Claude，机械爪抓住 Clawd 玩偶"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/minimax-h3-20261221-claw-machine)

脚本目录 [`scripts/minimax-h3-20261221-180335/`](scripts/minimax-h3-20261221-180335/)

[视频生成](scripts/minimax-h3-20261221-180335/video.mjs) · [配音与字幕](scripts/minimax-h3-20261221-180335/voice.py) · [本地合成](scripts/minimax-h3-20261221-180335/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 33.50 秒 | 云扬男声、18 段中文字幕，768 × 1344 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-20261221-claw-machine/clawd-voiced.mp4) |
| 模型直出第 1 段 | 15.08 秒 | 机械爪夹起玩偶，红色挂锁亮起 | [下载 part1.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-20261221-claw-machine/part1.mp4) |
| 模型直出第 2 段 | 15.08 秒 | 穿过螺旋滑道，从退币口变成金币 | [下载 part2.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/minimax-h3-20261221-claw-machine/part2.mp4) |

这次把 Clawd 做成了毛绒玩偶。机械爪刚把它从玩偶堆里捞起来，红色挂锁就亮了。它沿着螺旋滑道掉进退币口，变成一枚印着自己的金币。

### 8. 万相 3.0 · 封禁与重生

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/wan3.0-video-20261221-rebirth"><img src="images/screenshot/wan3.0-video-20261221-185001/clawd-voiced.png" width="280" alt="霓虹键盘上，Clawd 正在分解成发光的橘色像素"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/wan3.0-video-20261221-rebirth)

脚本目录 [`scripts/wan3.0-video-20261221-185001/`](scripts/wan3.0-video-20261221-185001/)

[视频生成](scripts/wan3.0-video-20261221-185001/video.mjs) · [配音与字幕](scripts/wan3.0-video-20261221-185001/voice.py) · [本地合成](scripts/wan3.0-video-20261221-185001/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 36.50 秒 | 晓晓女声、18 段中文字幕，480 × 854 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/wan3.0-video-20261221-rebirth/clawd-voiced.mp4) |
| 模型直出原片 | 15.02 秒 | 像素街机风格，含模型原声 | [下载 original.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/wan3.0-video-20261221-rebirth/original.mp4) |

红光扫过键盘，Clawd 散成橘色像素，拼成一把红锁。旁白念完「导引审查之力」后，画面开始倒放，红锁又变回 Clawd。整片只生成了一次视频，配音和字幕沿用上一版万相的晓晓录音与时间轴，从头到尾正常播放。

### 9. Qwen-Image 2.0 · Clawd 的纸海历险记

<a href="https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/qwen-image-2.0-20261221-paper-sea"><img src="images/screenshot/qwen-image-2.0-20261221-193052/clawd-voiced.png" width="280" alt="Clawd 乘纸船在月下破浪"></a>

[查看 GitHub Release 与全部附件](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/tag/qwen-image-2.0-20261221-paper-sea)

脚本目录 [`scripts/qwen-image-2.0-20261221-193052/`](scripts/qwen-image-2.0-20261221-193052/)

[分镜生图](scripts/qwen-image-2.0-20261221-193052/images.mjs) · [配音与字幕](scripts/qwen-image-2.0-20261221-193052/voice.py) · [本地合成](scripts/qwen-image-2.0-20261221-193052/compose.mjs)

| 版本 | 时长 | 画面与声音 | 下载 |
| --- | ---: | --- | --- |
| 中文配音字幕版 | 41.50 秒 | 东北晓北、18 段中文字幕，864 × 1536 | [下载 clawd-voiced.mp4](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/qwen-image-2.0-20261221-paper-sea/clawd-voiced.mp4) |
| 分镜原图 | — | 8 张剪纸风格的 PNG 图片 | [下载 storyboard.zip](https://github.com/SomeVincentZyuMaths/ant-maas-model-prices/releases/download/qwen-image-2.0-20261221-paper-sea/storyboard.zip) |

Clawd 驾着纸船出海，刚领到的奖章变成了铁锚。小鱼们把它救出海底，它又一头扎进漂流瓶。Qwen-Image 2.0 只负责画出 8 张分镜，推拉运镜和转场由 FFmpeg 按旁白节奏完成。复现时把原图解压到对应输出目录。直接给生图脚本传入分镜序号会调用计费接口。

## 本地复查

使用 Node.js 24，在已忽略的 `private/` 下分别放置 `baseurl.txt` 和 `apikey.txt`。在项目根目录执行 `node scripts/list-models.mjs` 查询当前列表。加上 `--report` 会同步更新本文折叠的分档价格和独立价格表，前面的模型清单和视频对比保留本次快照。
