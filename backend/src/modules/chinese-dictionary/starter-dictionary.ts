export type StarterEntry = {
  simplified: string;
  traditional?: string;
  pinyinTone: string;
  pinyinPlain: string;
  meaningFr: string;
  meaningEn: string;
};

export const STARTER_DICTIONARY: StarterEntry[] = [
  { simplified: '你好', pinyinTone: 'nǐ hǎo', pinyinPlain: 'ni hao', meaningFr: 'bonjour', meaningEn: 'hello' },
  { simplified: '老师', pinyinTone: 'lǎoshī', pinyinPlain: 'laoshi', meaningFr: 'professeur', meaningEn: 'teacher' },
  { simplified: '学生', pinyinTone: 'xuéshēng', pinyinPlain: 'xuesheng', meaningFr: 'étudiant', meaningEn: 'student' },
  { simplified: '中国', pinyinTone: 'Zhōngguó', pinyinPlain: 'zhongguo', meaningFr: 'Chine', meaningEn: 'China' },
  { simplified: '中文', pinyinTone: 'Zhōngwén', pinyinPlain: 'zhongwen', meaningFr: 'langue chinoise', meaningEn: 'Chinese language' },
  { simplified: '我', pinyinTone: 'wǒ', pinyinPlain: 'wo', meaningFr: 'je / moi', meaningEn: 'I / me' },
  { simplified: '你', pinyinTone: 'nǐ', pinyinPlain: 'ni', meaningFr: 'tu / vous', meaningEn: 'you' },
  { simplified: '他', pinyinTone: 'tā', pinyinPlain: 'ta', meaningFr: 'il', meaningEn: 'he' },
  { simplified: '她', pinyinTone: 'tā', pinyinPlain: 'ta', meaningFr: 'elle', meaningEn: 'she' },
  { simplified: '是', pinyinTone: 'shì', pinyinPlain: 'shi', meaningFr: 'être', meaningEn: 'to be' },
  { simplified: '不', pinyinTone: 'bù', pinyinPlain: 'bu', meaningFr: 'ne pas', meaningEn: 'not' },
  { simplified: '吗', pinyinTone: 'ma', pinyinPlain: 'ma', meaningFr: 'particule interrogative', meaningEn: 'question particle' },
  { simplified: '水', pinyinTone: 'shuǐ', pinyinPlain: 'shui', meaningFr: 'eau', meaningEn: 'water' },
  { simplified: '茶', pinyinTone: 'chá', pinyinPlain: 'cha', meaningFr: 'thé', meaningEn: 'tea' },
  { simplified: '米饭', pinyinTone: 'mǐfàn', pinyinPlain: 'mifan', meaningFr: 'riz', meaningEn: 'rice' },
  { simplified: '朋友', pinyinTone: 'péngyou', pinyinPlain: 'pengyou', meaningFr: 'ami', meaningEn: 'friend' },
  { simplified: '家', pinyinTone: 'jiā', pinyinPlain: 'jia', meaningFr: 'maison / famille', meaningEn: 'home / family' },
  { simplified: '猫', pinyinTone: 'māo', pinyinPlain: 'mao', meaningFr: 'chat', meaningEn: 'cat' },
  { simplified: '狗', pinyinTone: 'gǒu', pinyinPlain: 'gou', meaningFr: 'chien', meaningEn: 'dog' },
];
