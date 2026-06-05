export function estimateReadTime(text: string): number {
  const wordsPerMinute = 200; // Chinese/English average
  const words = text.trim().split(/\s+/).length;
  const chineseChars = (text.match(/[一-鿿]/g) || []).length;

  // Chinese chars ~= 2 chars per "word" equivalent
  const totalWords = words + chineseChars / 2;
  const minutes = Math.ceil(totalWords / wordsPerMinute);

  return Math.max(1, minutes);
}

export function countWords(text: string): number {
  const words = text.trim().split(/\s+/).length;
  const chineseChars = (text.match(/[一-鿿]/g) || []).length;
  return words + Math.ceil(chineseChars / 2);
}
