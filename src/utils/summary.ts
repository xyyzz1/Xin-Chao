// 轻量级“智能概括”函数：从原始文本中提取核心动作短语

const ACTION_VERBS = ['提交', '缴费', '续费', '完成', '交到', '上交', '发送'];

export function extractSummary(text: string): string {
  if (!text) return '';
  let t = text.trim();

  // 去掉常见开头客套词
  t = t.replace(/^请在?/, '').replace(/^需要在?/, '');

  // 先尝试按时间/截止语义截断，如“在今天…前”、“之前”、“截止”等
  const cutoffPatterns = ['在今天', '今天', '明天', '之前', '前提交', '前完成', '截止'];
  for (const p of cutoffPatterns) {
    const idx = t.indexOf(p);
    if (idx > 0) {
      t = t.slice(0, idx);
      break;
    }
  }

  t = t.replace(/[，。,.！!？?]+$/, '');

  if (!t) {
    return text.slice(0, 20);
  }

  // 如果原文里包含动词而当前短语不含，把动词前置
  for (const verb of ACTION_VERBS) {
    const idx = text.indexOf(verb);
    if (idx !== -1 && !t.includes(verb)) {
      return `${verb}${t}`.slice(0, 24);
    }
  }

  return t.slice(0, 24);
}

