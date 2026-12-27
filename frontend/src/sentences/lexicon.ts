/** Every Chinese word the sentences can use: HSK level (2.0) and pinyin. */
const WORDS = `
我 1 wǒ|你 1 nǐ|他 1 tā|她 1 tā|我们 1 wǒmen|他们 1 tāmen|妈妈 1 māma|爸爸 1 bàba|老师 1 lǎoshī|医生 1 yīshēng
学生 1 xuésheng|学生们 1 xuéshengmen|朋友 1 péngyou|同学 1 tóngxué|姐姐 2 jiějie|哥哥 2 gēge|弟弟 2 dìdi|妹妹 2 mèimei
丈夫 2 zhàngfu|妻子 2 qīzi|孩子 2 háizi|孩子们 2 háizimen|爷爷 3 yéye|奶奶 3 nǎinai|叔叔 3 shūshu|阿姨 3 āyí|邻居 3 línjū
经理 3 jīnglǐ|服务员 2 fúwùyuán|司机 3 sījī|护士 4 hùshi|律师 4 lǜshī|记者 4 jìzhě|演员 4 yǎnyuán|警察 4 jǐngchá
校长 3 xiàozhǎng|女儿 1 nǚ’ér|儿子 1 érzi
吃 1 chī|喝 1 hē|买 1 mǎi|卖 2 mài|看 1 kàn|学习 1 xuéxí|写 1 xiě|听 1 tīng|洗 2 xǐ|画 3 huà|做 1 zuò|去 1 qù|回家 1 huí jiā
在 1 zài|有 1 yǒu|是 1 shì|喜欢 1 xǐhuan|想 1 xiǎng|要 2 yào|会 1 huì|能 1 néng|可以 2 kěyǐ|应该 3 yīnggāi|打算 3 dǎsuàn|必须 3 bìxū
睡觉 1 shuìjiào|工作 1 gōngzuò|跳舞 2 tiàowǔ|唱歌 2 chàng gē|游泳 2 yóuyǒng|跑步 2 pǎobù|运动 2 yùndòng|打篮球 2 dǎ lánqiú
踢足球 2 tī zúqiú|打电话 1 dǎ diànhuà|爬山 3 páshān|上网 3 shàngwǎng|聊天 3 liáotiān|做饭 1 zuò fàn|开车 2 kāi chē|旅游 2 lǚyóu
说 1 shuō|唱 2 chàng|跑 2 pǎo|跳 2 tiào|游 2 yóu|来 1 lái|觉得 2 juéde|知道 2 zhīdào
苹果 1 píngguǒ|米饭 1 mǐfàn|水果 1 shuǐguǒ|面条 2 miàntiáo|鸡蛋 2 jīdàn|鱼 2 yú|羊肉 2 yángròu|肉 2 ròu|西瓜 2 xīguā|蛋糕 3 dàngāo
面包 3 miànbāo|香蕉 3 xiāngjiāo|牛肉 3 niúròu|葡萄 4 pútao|饺子 4 jiǎozi|糖 4 táng|巧克力 4 qiǎokèlì|饼干 4 bǐnggān|西红柿 4 xīhóngshì
包子 4 bāozi|蔬菜 5 shūcài|豆腐 5 dòufu|土豆 5 tǔdòu
水 1 shuǐ|茶 1 chá|咖啡 2 kāfēi|牛奶 2 niúnǎi|啤酒 3 píjiǔ|果汁 4 guǒzhī|汤 4 tāng
书 1 shū|报纸 2 bàozhǐ|小说 4 xiǎoshuō|杂志 4 zázhì|电影 1 diànyǐng|电视 1 diànshì|新闻 3 xīnwén|照片 3 zhàopiàn|地图 3 dìtú
汉语 1 Hànyǔ|数学 3 shùxué|历史 3 lìshǐ|汉字 3 Hànzì|作业 3 zuòyè|音乐 3 yīnyuè
衣服 1 yīfu|杯子 1 bēizi|椅子 1 yǐzi|桌子 1 zhuōzi|电脑 1 diànnǎo|手机 2 shǒujī|手表 2 shǒubiǎo|票 2 piào|药 2 yào|铅笔 2 qiānbǐ
衬衫 3 chènshān|裤子 3 kùzi|裙子 3 qúnzi|帽子 3 màozi|伞 3 sǎn|自行车 3 zìxíngchē|花 3 huā|礼物 3 lǐwù|词典 3 cídiǎn|眼镜 4 yǎnjìng
狗 1 gǒu|猫 1 māo
学校 1 xuéxiào|医院 1 yīyuàn|商店 1 shāngdiàn|饭店 1 fàndiàn|家 1 jiā|北京 1 Běijīng|中国 1 Zhōngguó|公司 2 gōngsī|机场 2 jīchǎng
教室 2 jiàoshì|宾馆 2 bīnguǎn|火车站 2 huǒchēzhàn|房间 2 fángjiān|图书馆 3 túshūguǎn|公园 3 gōngyuán|超市 3 chāoshì|银行 3 yínháng
办公室 3 bàngōngshì|花园 3 huāyuán|厨房 4 chúfáng
昨天 1 zuótiān|今天 1 jīntiān|明天 1 míngtiān|上午 1 shàngwǔ|下午 1 xiàwǔ|早上 2 zǎoshang|晚上 2 wǎnshang|去年 2 qùnián|明年 2 míngnián
星期 1 xīngqī|月 1 yuè|周末 3 zhōumò|每 2 měi|天 1 tiān|现在 1 xiànzài|时候 1 shíhou|下 1 xià|上 1 shàng|里 1 lǐ
很 1 hěn|太 1 tài|真 2 zhēn|非常 2 fēicháng|比较 3 bǐjiào|特别 3 tèbié|不 1 bù|没 1 méi|没有 1 méiyǒu|也 2 yě|经常 3 jīngcháng
总是 3 zǒngshì|正在 2 zhèngzài|了 1 le|过 2 guo|的 1 de|得 2 de|吗 1 ma|和 1 hé|一起 2 yīqǐ|比 2 bǐ|这 1 zhè|那 1 nà|就 2 jiù
因为 2 yīnwèi|所以 2 suǒyǐ|虽然 2 suīrán|但是 2 dànshì|如果 3 rúguǒ|先 3 xiān|然后 3 ránhòu|为什么 2 wèi shénme|什么 1 shénme|哪儿 1 nǎr
大 1 dà|小 1 xiǎo|贵 2 guì|便宜 2 piányi|新 2 xīn|旧 3 jiù|漂亮 1 piàoliang|干净 3 gānjìng|好吃 2 hǎochī|好喝 2 hǎohē|甜 3 tián
有意思 3 yǒu yìsi|难 3 nán|可爱 3 kě’ài|高 2 gāo|忙 2 máng|累 2 lèi|高兴 1 gāoxìng|年轻 3 niánqīng|聪明 3 cōngming|生气 3 shēngqì
难过 3 nánguò|健康 3 jiànkāng|热情 3 rèqíng|好 1 hǎo|快 2 kuài|慢 2 màn|早 2 zǎo|少 1 shǎo|多 1 duō
一 1 yī|两 2 liǎng|三 1 sān|四 1 sì|五 1 wǔ|六 1 liù|十 1 shí|一点儿 1 yīdiǎnr
个 1 gè|本 1 běn|件 2 jiàn|条 3 tiáo|张 3 zhāng|把 3 bǎ|辆 3 liàng|只 3 zhī|块 1 kuài|杯 1 bēi|碗 3 wǎn|瓶 3 píng|份 4 fèn|部 4 bù|台 4 tái
`

export const lexicon = new Map(
  WORDS.trim()
    .split(/[|\n]/)
    .map((line) => {
      const [zh, level, ...pinyin] = line.split(' ')
      return [zh, { level: Number(level), pinyin: pinyin.join(' ') }] as const
    }),
)

export function lookup(word: string) {
  const entry = lexicon.get(word)
  if (!entry) throw new Error(`Missing from the lexicon: ${word}`)
  return entry
}
