export function normalizeText(text: string) {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"“”()\-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function simpleSimilarity(a: string, b: string) {
  const x = normalizeText(a);
  const y = normalizeText(b);
  if (!x || !y) return 0;
  if (x === y) return 1;

  const ax = [...x];
  const by = [...y];
  const dp = Array(ax.length + 1)
    .fill(null)
    .map(() => Array(by.length + 1).fill(0));

  for (let i = 0; i <= ax.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= by.length; j += 1) dp[0][j] = j;

  for (let i = 1; i <= ax.length; i += 1) {
    for (let j = 1; j <= by.length; j += 1) {
      const cost = ax[i - 1] === by[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  const distance = dp[ax.length][by.length];
  return Math.max(0, 1 - distance / Math.max(ax.length, by.length));
}

export function getPronunciationFeedback(spoken: string, expected: string) {
  const score = Math.round(simpleSimilarity(spoken, expected) * 100);
  if (score >= 90) {
    return {
      score,
      label: 'Excellent!',
      tip: 'Very clear pronunciation. Great job!'
    };
  }
  if (score >= 70) {
    return {
      score,
      label: 'Good try!',
      tip: 'Say it a little more slowly and repeat the full word.'
    };
  }
  return {
    score,
    label: 'Keep practicing!',
    tip: 'Listen again, break the word into parts, and try once more.'
  };
}
