/**
 * Simplified Chinese UI strings. Type-checked against `en.ts`, so a missing
 * or extra translation key is a build error.
 */

import type { Dictionary } from "./en";

export const zh: Dictionary = {
  // header / chrome
  "meta.title": "ToolTik | 为 TikTok 准备视频，100% 在你的浏览器中",
  "meta.description": "完全在浏览器中为 TikTok 转换、清理和检查视频。不上传、无服务器、无追踪。",
  "brand.name": "ToolTik",
  "nav.language": "切换语言",
  "nav.devMode": "开发者详情",
  "nav.devMode.show": "显示开发者详情",
  "nav.devMode.hide": "隐藏开发者详情",

  "simple.videoSafe": "视频的像素保持完全不变。",
  "simple.checksDone": "下载前已自动验证。",

  // honesty banner
  "honesty.body": "TikTok 会在上传后压缩每个视频。ToolTik 提供干净、兼容的文件，但没有任何工具能保证最终效果。",

  // dropzone
  "drop.formats": "MP4、MOV、WebM 或 MKV，最大 4 GB",
  "drop.selectAria": "选择要准备的视频文件",

  // errors
  "error.retry": "换一个文件",
  "error.not-video": "不接受此类型的视频。请选择 MP4、MOV、WebM 或 MKV 文件。",
  "error.no-moov": "无法读取此视频。文件可能已损坏或格式不受支持。",
  "error.no-mdat": "此文件似乎不完整或已损坏。",
  "error.no-video": "在此文件中未找到视频轨道。",
  "error.unsupported-codec":
    "此文件使用 {codec}，此处不支持。请导出为 H.264/MP4 后重试。",
  "error.unsupported-boxes": "不接受此类型的视频。",
  "error.fragmented":
    "此视频以流式格式保存，无法在此处理。请先转换为普通 MP4 文件后再试。",
  "error.too-large": "暂不支持大于 4 GB 的文件。",
  "error.corrupt": "文件似乎已损坏或被截断。",
  "error.timescale-indivisible":
    "此文件的帧时序无法精确整除，因此该方法不适用。",
  "error.already-has-edit-list":
    "此文件已包含编辑列表，因此该方法不适用。",
  "error.unknown": "出现了问题。你的原始文件未被修改。",

  // file info
  "info.resolution": "分辨率",
  "info.fps": "帧率",
  "info.duration": "时长",
  "info.size": "文件大小",
  "info.videoCodec": "视频编码",
  "info.audioCodec": "音频编码",
  "info.audioNone": "无音频",
  "info.fastStart": "上传布局",
  "info.fastStart.yes": "已针对上传优化",
  "info.fastStart.no": "将会被优化",
  "info.alreadyPatched": "此视频已被处理过。请处理你的原始文件。",
  "info.decoded": "已解码帧",
  "info.decoded.unavailable": "不可用",
  "info.decoded.errors": "个错误",
  "info.decodeMode.full": "全量解码",
  "info.decodeMode.sampled": "抽样解码",
  "info.rotation": "旋转",
  "info.crosscheck.agree": "独立解析器与我们对文件的解读一致",
  "info.crosscheck.conflict": "冲突：两个解析器对此文件的解读不一致",
  "info.crosscheck.notrun": "此文件无法进行独立解析器检查",

  // decoded-content analysis
  "quality.black": "黑帧",
  "quality.duplicates": "重复帧",
  "quality.clipped": "全白帧",
  "quality.sharpness": "平均清晰度",

  // conversion + default method
  "method.clean.name": "干净副本",
  "method.clean.desc": "将索引移到文件开头，并删除日期、位置和多余标签。画面和声音原样复制。",
  "method.experimental": "实验性方法会改写时间或帧表。有用户反馈使用后视频变模糊、变为私密或被隐藏。干净副本是安全的选择。",
  "convert.body": "它使用 {found}，经常无法上传或播放。ToolTik 可以直接在此设备上将其转换为 H.264 视频和 AAC 音频。",
  "convert.keepOpen": "较长的视频可能需要几分钟。请保持此页面打开。",
  "convert.action": "转换我的视频",
  "convert.done": "已在此设备上转换为 H.264 和 AAC。",
  "convert.shrink": "此视频超过 1080p 或 60 FPS。1080p 版本上传更快，播放也更顺畅。",
  "error.convert-failed": "转换失败。你的原始文件未被更改。",
  "error.convert-unavailable": "此浏览器无法转换该视频。请尝试最新版 Chrome 或 Edge，或导出为 H.264 MP4。",

  // method chooser
  "method.title": "方法",
  "method.containerOnly": "仅容器重写",
  "method.reencode": "重新编码媒体",
  "method.videoUntouched": "视频未改动",
  "method.audioUntouched": "音频未改动",
  "method.reencodesVideo": "视频被重新编码",
  "method.reencodesAudio": "音频被重新编码",
  "method.videoLabel": "视频",
  "method.audioLabel": "音频",
  "method.evidence": "证据：结果 {outcome}，机制 {mechanism}",
  "flag.yes": "是",
  "flag.no": "否",
  "flag.failed": "失败",

  // method eligibility + classification
  "method.eligible": "适用于此文件",
  "method.notEligible": "不适用于此文件",
  "method.cannotRun": "该方法不适用于此文件",
  "method.runAll": "运行所有方法",
  "method.changesTiming": "改变帧时序",
  "method.changesMetadata": "改变元数据",
  "method.reason.codec-not-avc": "需要 H.264/AVC 视频",
  "method.reason.fps-unsupported": "需要 60fps 或 120fps 视频",
  "method.reason.timescale-indivisible": "此文件的帧时序无法精确整除",
  "method.reason.already-has-edit-list": "此文件已有编辑列表",
  "method.reason.unsupported": "此文件不支持",
  "method.reason.eligibility-error": "无法对此文件检查该方法",
  "method.reason.cancelled": "在此方法运行前已停止",
  "info.fragmentedNormalized":
    "来源以分片流式保存，在分析之前已规范化为普通 MP4。",

  // method comparison
  "compare.title": "方法对比",
  "compare.desc":
    "每种方法都从你的原始文件独立运行。结果仅是本地验证。",
  "compare.running": "正在运行方法…",
  "compare.cancel": "取消",
  "compare.stage.queued": "排队中",
  "compare.stage.patching": "准备中…",
  "compare.stage.structural": "结构检查…",
  "compare.stage.payload": "载荷检查…",
  "compare.stage.audio": "音频检查…",
  "compare.stage.decoded": "帧解码…",
  "compare.stage.done": "完成",
  "compare.status.passed": "通过",
  "compare.status.failed": "失败",
  "compare.status.unsupported": "不适用",
  "compare.status.skipped": "跳过",
  "compare.col.status": "状态",
  "compare.col.patch": "修补用时",
  "compare.col.structural": "结构",
  "compare.col.payload": "载荷",
  "compare.col.frames": "帧",
  "compare.col.audio": "音频",
  "compare.col.overall": "总体",
  "compare.use": "使用此结果",
  "compare.selectHint": "选择一个结果以查看并下载。",
  "compare.noOutput": "没有可查看的结果",
  "result.timingWarning":
    "此方法改变了声明的帧时序；本地播放器的显示可能与源不同。",
  "result.localOnly": "仅本地验证。未在任何 TikTok 上进行实测。",
  "action.exportReport": "下载报告 (JSON)",

  // quality report
  "report.title": "质量检查",
  "report.chip.video": "视频 {value}",
  "report.chip.audio": "音频 {value}",
  "report.finding.ok": "没有需要标记的内容",
  "report.finding.vfr": "检测到不均匀的帧时序",
  "report.finding.metadata": "找到录制日期或额外标签；准备时会移除",
  "report.finding.bitrate-high": "码率非常高（{value}）；TikTok 反正会压缩它",
  "report.finding.bitrate-low": "此分辨率下码率偏低（{value}）",
  "report.finding.resolution": "高于 1080p；TikTok 会缩小",
  "report.finding.bitdepth": "{value} 色深；在 TikTok 上会转换为 8 位",
  "report.finding.audio-low": "音频码率偏低（{value}）",
  "report.finding.gop": "关键帧间隔过远（每 {value} 帧一次）",

  // prepare options
  "options.title": "选项",
  "option.scrub": "移除日期和额外标签",
  "option.scrub.desc": "录制日期和零散元数据会从准备好的文件中移除。",
  "option.flatten": "使用恒定帧时序",
  "option.flatten.desc": "时序不均匀时推荐；上传后播放更平稳。",

  // buttons
  "action.patch": "准备我的视频",
  "action.download": "下载我的视频",
  "action.downloadHint": "已保存为 {name}",
  "action.reset": "重新开始",
  "action.another": "处理另一个视频",

  // results
  "result.title": "你的视频已就绪",
  "result.subtitle": "干净副本，已检查，可以上传。",
  "result.stats": "摘要",
  "result.stat.input": "原始大小",
  "result.stat.output": "处理后大小",
  "result.stat.delta": "差异",
  "result.stat.duration": "时长",
  "result.highlights": "你将获得",
  "result.highlight.ready": "保留原始帧率",
  "result.highlight.quality": "质量已保留，零重编码",
  "result.highlight.fast": "已针对更快的上传进行优化",
  "result.highlight.private": "仅在你的设备上处理",
  "result.integrity.verified": "源文件已验证",
  "result.integrity.failed": "验证失败：源文件已改变。下载已禁用。",
  "result.integrity.unverified": "无法验证源文件。下载已禁用。",
  "result.section.source": "来源",
  "result.section.method": "方法",
  "result.section.validation": "验证",
  "result.source.resolution": "分辨率",
  "result.source.duration": "时长",
  "result.source.codec": "视频编码",
  "result.source.audio": "音频",
  "result.source.container": "容器",
  "result.source.size": "文件大小",
  "result.gate.structural": "结构有效",
  "result.gate.payload": "媒体已保留",
  "result.gate.decoded": "已解码帧验证通过",
  "result.gate.audio": "音频已保留",
  "result.validation.total": "{ms} ms 内完成检查",
  "result.status.verified": "本地已验证",
  "result.status.failed": "验证失败",
  "result.tiktok.notTested":
    "未在 TikTok 上实测。本地检查无法证明任何平台会如何处理此文件。",

  // footer
  "footer.privacy":
    "隐私：视频完全在你的浏览器内处理。没有服务器、上传、分析或 Cookie。",
  "footer.disclaimer": "与 TikTok 或字节跳动无关联。请自行承担使用风险。",
  "footer.noCopyright":
    "ToolTik 不会修改指纹、感知哈希或任何与版权检测相关的内容。",

  // states

  // Peek: the cat's own words and the main flow
  "peek.title": "喂我一个视频。",
  "peek.sub": "你会拿回一份 TikTok 能打开的干净副本。视频不会离开你的设备。",
  "peek.choose": "选择视频",
  "peek.drag": "对，放下来！",
  "peek.look": "让我看看。",
  "peek.found": "这个得嚼一嚼。",
  "peek.capped": "转换后的副本将是 1080p。",
  "peek.keep": "保持原样",
  "peek.big": "这个可真大。",
  "peek.big.body": "你的视频是 {size}，{fps} FPS。可以保持原样，也可以做一份上传更快的 1080p 副本。",
  "peek.big.keep": "保留原尺寸",
  "peek.big.shrink": "制作 1080p 副本",
  "peek.work.convert": "正在转换画面和声音",
  "peek.work.clean": "正在制作干净的副本",
  "peek.work.check": "正在与原视频比对",
  "peek.done": "给你。",
  "peek.done.same": "画面和声音与原来完全一样。",
  "peek.done.converted": "已为 TikTok 转换：{size}，{fps} FPS。",
  "peek.saved": "已保存",
  "peek.again": "再来一个",
  "peek.error": "这个我吃不下。",
  "peek.unsafe": "副本没有通过检查，因此不能下载。你的原始文件没有改动。",
  "peek.dev": "随时可以开始。",
  "peek.changed": "改了什么",
  "peek.before": "之前",
  "peek.after": "之后",
  "peek.picture": "画面",
  "peek.sound": "声音",
  "peek.tags": "日期和标签",
  "peek.index": "索引",
  "peek.same": "未改动",
  "peek.now": "原为 {from}，现为 {to}",
  "peek.tags.removed": "已移除",
  "peek.tags.none": "没有发现",
  "peek.index.moved": "已移到开头",
  "peek.index.ok": "原本就在开头",
  "peek.checked": "检查",
  "peek.checks": "{n} 项检查全部通过",
  "peek.upload": "然后这样上传",
  "peek.upload.1": "在电脑上打开 tiktok.com。",
  "peek.upload.2": "如果看到高质量上传选项，请打开它。",
  "peek.upload.3": "不要使用 TikTok 自带的音乐、文字、滤镜和剪辑。",
};
