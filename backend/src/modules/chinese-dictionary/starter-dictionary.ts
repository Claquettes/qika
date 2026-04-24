export type StarterEntry = {
  simplified: string;
  traditional?: string;
  pinyinTone: string;
  pinyinPlain: string;
  meaning: string;
};

export const STARTER_DICTIONARY: StarterEntry[] = [
  { simplified: '你好', pinyinTone: 'nǐ hǎo', pinyinPlain: 'ni hao', meaning: 'hello' },
  { simplified: '老师', pinyinTone: 'lǎoshī', pinyinPlain: 'laoshi', meaning: 'teacher / professor' },
  { simplified: '学生', pinyinTone: 'xuéshēng', pinyinPlain: 'xuesheng', meaning: 'student' },
  { simplified: '中国', pinyinTone: 'Zhōngguó', pinyinPlain: 'zhongguo', meaning: 'China' },
  { simplified: '中文', pinyinTone: 'Zhōngwén', pinyinPlain: 'zhongwen', meaning: 'Chinese language' },
  { simplified: '我', pinyinTone: 'wǒ', pinyinPlain: 'wo', meaning: 'I / me' },
  { simplified: '你', pinyinTone: 'nǐ', pinyinPlain: 'ni', meaning: 'you' },
  { simplified: '他', pinyinTone: 'tā', pinyinPlain: 'ta', meaning: 'he' },
  { simplified: '她', pinyinTone: 'tā', pinyinPlain: 'ta', meaning: 'she' },
  { simplified: '是', pinyinTone: 'shì', pinyinPlain: 'shi', meaning: 'to be' },
  { simplified: '不', pinyinTone: 'bù', pinyinPlain: 'bu', meaning: 'not' },
  { simplified: '吗', pinyinTone: 'ma', pinyinPlain: 'ma', meaning: 'question particle' },
  { simplified: '水', pinyinTone: 'shuǐ', pinyinPlain: 'shui', meaning: 'water' },
  { simplified: '茶', pinyinTone: 'chá', pinyinPlain: 'cha', meaning: 'tea' },
  { simplified: '米饭', pinyinTone: 'mǐfàn', pinyinPlain: 'mifan', meaning: 'rice' },
  { simplified: '朋友', pinyinTone: 'péngyou', pinyinPlain: 'pengyou', meaning: 'friend' },
  { simplified: '家', pinyinTone: 'jiā', pinyinPlain: 'jia', meaning: 'home / family' },
  { simplified: '猫', pinyinTone: 'māo', pinyinPlain: 'mao', meaning: 'cat' },
  { simplified: '狗', pinyinTone: 'gǒu', pinyinPlain: 'gou', meaning: 'dog' },
];
