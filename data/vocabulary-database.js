// 预设词汇库数据
// 包含多个常见场景的词汇，每个词汇包含拼音、汉字和分类
const VOCABULARY_DATABASE = {
    supermarket: {
        name: "超市",
        categories: {
            core: [
                { pinyin: "shōu yín yuán", hanzi: "收银员", category: "core" },
                { pinyin: "huò jià", hanzi: "货架", category: "core" },
                { pinyin: "tuī chē", hanzi: "推车", category: "core" },
                { pinyin: "gòu wù lán", hanzi: "购物篮", category: "core" },
                { pinyin: "bǎo ān", hanzi: "保安", category: "core" }
            ],
            items: [
                { pinyin: "píng guǒ", hanzi: "苹果", category: "items" },
                { pinyin: "niú nǎi", hanzi: "牛奶", category: "items" },
                { pinyin: "miàn bāo", hanzi: "面包", category: "items" },
                { pinyin: "shuǐ guǒ", hanzi: "水果", category: "items" },
                { pinyin: "shū cài", hanzi: "蔬菜", category: "items" },
                { pinyin: "ròu lèi", hanzi: "肉类", category: "items" },
                { pinyin: "yá gāo", hanzi: "牙膏", category: "items" },
                { pinyin: "wèi shēng zhǐ", hanzi: "卫生纸", category: "items" },
                { pinyin: "qiān bǐ", hanzi: "铅笔", category: "items" },
                { pinyin: "wán jù", hanzi: "玩具", category: "items" },
                { pinyin: "guǒ zhī", hanzi: "果汁", category: "items" },
                { pinyin: "miàn tiáo", hanzi: "面条", category: "items" },
                { pinyin: "jī dàn", hanzi: "鸡蛋", category: "items" },
                { pinyin: "qiāo kè lì", hanzi: "巧克力", category: "items" },
                { pinyin: "bǐng gān", hanzi: "饼干", category: "items" }
            ],
            environment: [
                { pinyin: "chū kǒu", hanzi: "出口", category: "environment" },
                { pinyin: "rù kǒu", hanzi: "入口", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" },
                { pinyin: "qiáng", hanzi: "墙", category: "environment" },
                { pinyin: "bāo zhuāng tái", hanzi: "包装台", category: "environment" },
                { pinyin: "cùn yī guì", hanzi: "储物柜", category: "environment" },
                { pinyin: "jià mǎ pái", hanzi: "价码牌", category: "environment" },
                { pinyin: "bīng xiāng", hanzi: "冰箱", category: "environment" }
            ]
        }
    },
    hospital: {
        name: "医院",
        categories: {
            core: [
                { pinyin: "yī shēng", hanzi: "医生", category: "core" },
                { pinyin: "hù shi", hanzi: "护士", category: "core" },
                { pinyin: "bìng chuáng", hanzi: "病床", category: "core" },
                { pinyin: "yī liáo qì xiè", hanzi: "医疗器械", category: "core" },
                { pinyin: "jiǔ zhèn shì", hanzi: "就诊室", category: "core" }
            ],
            items: [
                { pinyin: "tǐ wēn jì", hanzi: "体温计", category: "items" },
                { pinyin: "yào", hanzi: "药", category: "items" },
                { pinyin: "tīng zhěn qì", hanzi: "听诊器", category: "items" },
                { pinyin: "kǒu zhào", hanzi: "口罩", category: "items" },
                { pinyin: "xiāo dú yè", hanzi: "消毒液", category: "items" },
                { pinyin: "mián qiú", hanzi: "棉球", category: "items" },
                { pinyin: "yào piàn", hanzi: "药片", category: "items" },
                { pinyin: "zhēn tóu", hanzi: "针头", category: "items" },
                { pinyin: "yào shuǐ", hanzi: "药水", category: "items" },
                { pinyin: "bēng dài", hanzi: "绷带", category: "items" }
            ],
            environment: [
                { pinyin: "guà hào chù", hanzi: "挂号处", category: "environment" },
                { pinyin: "yào fáng", hanzi: "药房", category: "environment" },
                { pinyin: "shǒu shù shì", hanzi: "手术室", category: "environment" },
                { pinyin: "jí zhèn", hanzi: "急诊", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" },
                { pinyin: "zǒu láng", hanzi: "走廊", category: "environment" },
                { pinyin: "yǐ zì", hanzi: "椅子", category: "environment" }
            ]
        }
    },
    park: {
        name: "公园",
        categories: {
            core: [
                { pinyin: "huā", hanzi: "花", category: "core" },
                { pinyin: "shù", hanzi: "树", category: "core" },
                { pinyin: "cǎo dì", hanzi: "草地", category: "core" },
                { pinyin: "cháng yǐ", hanzi: "长椅", category: "core" },
                { pinyin: "xiǎo lù", hanzi: "小路", category: "core" }
            ],
            items: [
                { pinyin: "qiū qiān", hanzi: "秋千", category: "items" },
                { pinyin: "huá tǐ", hanzi: "滑梯", category: "items" },
                { pinyin: "niǎo", hanzi: "鸟", category: "items" },
                { pinyin: "hú dié", hanzi: "蝴蝶", category: "items" },
                { pinyin: "qīng wā", hanzi: "青蛙", category: "items" },
                { pinyin: "yú", hanzi: "鱼", category: "items" },
                { pinyin: "shuǐ chí", hanzi: "水池", category: "items" },
                { pinyin: "pěn quán", hanzi: "喷泉", category: "items" },
                { pinyin: "qiáo", hanzi: "桥", category: "items" },
                { pinyin: "huā tán", hanzi: "花坛", category: "items" }
            ],
            environment: [
                { pinyin: "tài yáng", hanzi: "太阳", category: "environment" },
                { pinyin: "yún", hanzi: "云", category: "environment" },
                { pinyin: "lán tiān", hanzi: "蓝天", category: "environment" },
                { pinyin: "shān", hanzi: "山", category: "environment" },
                { pinyin: "hé", hanzi: "河", category: "environment" },
                { pinyin: "luò yè", hanzi: "落叶", category: "environment" },
                { pinyin: "cǎi hóng", hanzi: "彩虹", category: "environment" }
            ]
        }
    },
    school: {
        name: "学校",
        categories: {
            core: [
                { pinyin: "lǎo shī", hanzi: "老师", category: "core" },
                { pinyin: "jiào shì", hanzi: "教室", category: "core" },
                { pinyin: "hēi bǎn", hanzi: "黑板", category: "core" },
                { pinyin: "zhuō yǐ", hanzi: "桌椅", category: "core" },
                { pinyin: "xiào mén", hanzi: "校门", category: "core" }
            ],
            items: [
                { pinyin: "shū bāo", hanzi: "书包", category: "items" },
                { pinyin: "qiān bǐ", hanzi: "铅笔", category: "items" },
                { pinyin: "shū", hanzi: "书", category: "items" },
                { pinyin: "běn zi", hanzi: "本子", category: "items" },
                { pinyin: "chǐ zi", hanzi: "尺子", category: "items" },
                { pinyin: "xiàng pí", hanzi: "橡皮", category: "items" },
                { pinyin: "wén jù hé", hanzi: "文具盒", category: "items" },
                { pinyin: "cí tiě", hanzi: "磁铁", category: "items" },
                { pinyin: "dì qiú yí", hanzi: "地球仪", category: "items" },
                { pinyin: "guà zhōng", hanzi: "挂钟", category: "items" }
            ],
            environment: [
                { pinyin: "cāo chǎng", hanzi: "操场", category: "environment" },
                { pinyin: "tú shū guǎn", hanzi: "图书馆", category: "environment" },
                { pinyin: "zǒu láng", hanzi: "走廊", category: "environment" },
                { pinyin: "jiào shí", hanzi: "教室", category: "environment" },
                { pinyin: "qí gān", hanzi: "旗杆", category: "environment" },
                { pinyin: "wǔ dǐng", hanzi: "屋顶", category: "environment" },
                { pinyin: "chuāng hu", hanzi: "窗户", category: "environment" }
            ]
        }
    },
    zoo: {
        name: "动物园",
        categories: {
            core: [
                { pinyin: "lǎo hǔ", hanzi: "老虎", category: "core" },
                { pinyin: "shī zi", hanzi: "狮子", category: "core" },
                { pinyin: "dà xiàng", hanzi: "大象", category: "core" },
                { pinyin: "cháng jǐng lù", hanzi: "长颈鹿", category: "core" },
                { pinyin: "hóu zi", hanzi: "猴子", category: "core" }
            ],
            items: [
                { pinyin: "xióng māo", hanzi: "熊猫", category: "items" },
                { pinyin: "kǒng què", hanzi: "孔雀", category: "items" },
                { pinyin: "tù zi", hanzi: "兔子", category: "items" },
                { pinyin: "sōng shǔ", hanzi: "松鼠", category: "items" },
                { pinyin: "niǎo", hanzi: "鸟", category: "items" },
                { pinyin: "hǎi bào", hanzi: "海豹", category: "items" },
                { pinyin: "píng pàng qiú", hanzi: "乒乓球", category: "items" },
                { pinyin: "wán jù", hanzi: "玩具", category: "items" },
                { pinyin: "shuǐ hú", hanzi: "水壶", category: "items" },
                { pinyin: "xiāo shí wù", hanzi: "小食物", category: "items" }
            ],
            environment: [
                { pinyin: "lóng zi", hanzi: "笼子", category: "environment" },
                { pinyin: "shuǐ chí", hanzi: "水池", category: "environment" },
                { pinyin: "cǎo dì", hanzi: "草地", category: "environment" },
                { pinyin: "shù lín", hanzi: "树林", category: "environment" },
                { pinyin: "qiáo", hanzi: "桥", category: "environment" },
                { pinyin: "lù pái", hanzi: "路牌", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" }
            ]
        }
    },
    kitchen: {
        name: "厨房",
        categories: {
            core: [
                { pinyin: "guō", hanzi: "锅", category: "core" },
                { pinyin: "chǎo guō", hanzi: "炒锅", category: "core" },
                { pinyin: "dāo", hanzi: "刀", category: "core" },
                { pinyin: "cái bǎn", hanzi: "菜板", category: "core" },
                { pinyin: "zào tái", hanzi: "灶台", category: "core" }
            ],
            items: [
                { pinyin: "wǎn", hanzi: "碗", category: "items" },
                { pinyin: "kuài zi", hanzi: "筷子", category: "items" },
                { pinyin: "shāo zi", hanzi: "勺子", category: "items" },
                { pinyin: "pán zi", hanzi: "盘子", category: "items" },
                { pinyin: "bēi zi", hanzi: "杯子", category: "items" },
                { pinyin: "guō chǎn", hanzi: "锅铲", category: "items" },
                { pinyin: "yóng chí", hanzi: "汤匙", category: "items" },
                { pinyin: "yào jiān", hanzi: "药研", category: "items" },
                { pinyin: "bōo zi", hanzi: "包子", category: "items" },
                { pinyin: "jiǎo zi", hanzi: "饺子", category: "items" }
            ],
            environment: [
                { pinyin: "chú gui", hanzi: "橱柜", category: "environment" },
                { pinyin: "shuǐ cáo", hanzi: "水槽", category: "environment" },
                { pinyin: "bīng xiāng", hanzi: "冰箱", category: "environment" },
                { pinyin: "wēi bō lú", hanzi: "微波炉", category: "environment" },
                { pinyin: "chúyǐn jī", hanzi: "抽油烟机", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" },
                { pinyin: "chuāng hu", hanzi: "窗户", category: "environment" }
            ]
        }
    },
    playground: {
        name: "游乐场",
        categories: {
            core: [
                { pinyin: "huá tǐ", hanzi: "滑梯", category: "core" },
                { pinyin: "qiū qiān", hanzi: "秋千", category: "core" },
                { pinyin: "dàn gāng", hanzi: "单杠", category: "core" },
                { pinyin: "qiáo qiáo bǎn", hanzi: "跷跷板", category: "core" },
                { pinyin: "pá gān", hanzi: "爬杆", category: "core" }
            ],
            items: [
                { pinyin: "zhuàn mǎ", hanzi: "转马", category: "items" },
                { pinyin: "mó tiān lún", hanzi: "摩天轮", category: "items" },
                { pinyin: "qiáo", hanzi: "桥", category: "items" },
                { pinyin: "xiǎo huǒ chē", hanzi: "小火车", category: "items" },
                { pinyin: "qì qiú", hanzi: "气球", category: "items" },
                { pinyin: "wán jù", hanzi: "玩具", category: "items" },
                { pinyin: "cǎi qín", hanzi: "彩琴", category: "items" },
                { pinyin: "zhěng zi", hanzi: "筝子", category: "items" }
            ],
            environment: [
                { pinyin: "cǎo dì", hanzi: "草地", category: "environment" },
                { pinyin: "shù", hanzi: "树", category: "environment" },
                { pinyin: "huā", hanzi: "花", category: "environment" },
                { pinyin: "lán tiān", hanzi: "蓝天", category: "environment" },
                { pinyin: "tài yáng", hanzi: "太阳", category: "environment" },
                { pinyin: "luò yè", hanzi: "落叶", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" }
            ]
        }
    },
    library: {
        name: "图书馆",
        categories: {
            core: [
                { pinyin: "shū jià", hanzi: "书架", category: "core" },
                { pinyin: "shū", hanzi: "书", category: "core" },
                { pinyin: "yì zi", hanzi: "椅子", category: "core" },
                { pinyin: "zhuō zi", hanzi: "桌子", category: "core" },
                { pinyin: "tú shū guǎn", hanzi: "图书馆", category: "core" }
            ],
            items: [
                { pinyin: "cí diǎn", hanzi: "词典", category: "items" },
                { pinyin: "zá zhì", hanzi: "杂志", category: "items" },
                { pinyin: "bào zhǐ", hanzi: "报纸", category: "items" },
                { pinyin: "huà cè", hanzi: "画册", category: "items" },
                { pinyin: "qiān bǐ", hanzi: "铅笔", category: "items" },
                { pinyin: "jì hào pái", hanzi: "记号牌", category: "items" },
                { pinyin: "dú kǎ", hanzi: "读卡", category: "items" },
                { pinyin: "shū qiān", hanzi: "书签", category: "items" }
            ],
            environment: [
                { pinyin: "mén", hanzi: "门", category: "environment" },
                { pinyin: "chuāng hu", hanzi: "窗户", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" },
                { pinyin: "zǒu láng", hanzi: "走廊", category: "environment" },
                { pinyin: "qiáng", hanzi: "墙", category: "environment" },
                { pinyin: "bēi jǐng", hanzi: "背景", category: "environment" },
                { pinyin: "zhǎn lǎn", hanzi: "展览", category: "environment" }
            ]
        }
    },
    garden: {
        name: "花园",
        categories: {
            core: [
                { pinyin: "huā", hanzi: "花", category: "core" },
                { pinyin: "shù", hanzi: "树", category: "core" },
                { pinyin: "cǎo", hanzi: "草", category: "core" },
                { pinyin: "cǎo dì", hanzi: "草地", category: "core" },
                { pinyin: "huā tán", hanzi: "花坛", category: "core" }
            ],
            items: [
                { pinyin: "hú dié", hanzi: "蝴蝶", category: "items" },
                { pinyin: "mì fēng", hanzi: "蜜蜂", category: "items" },
                { pinyin: "niǎo", hanzi: "鸟", category: "items" },
                { pinyin: "qīng tíng", hanzi: "蜻蜓", category: "items" },
                { pinyin: "wū guī", hanzi: "乌龟", category: "items" },
                { pinyin: "jī yú", hanzi: "金鱼", category: "items" },
                { pinyin: "qiān niú huā", hanzi: "牵牛花", category: "items" },
                { pinyin: "méi gui", hanzi: "玫瑰", category: "items" },
                { pinyin: "xiàng rì kuí", hanzi: "向日葵", category: "items" }
            ],
            environment: [
                { pinyin: "tài yáng", hanzi: "太阳", category: "environment" },
                { pinyin: "lán tiān", hanzi: "蓝天", category: "environment" },
                { pinyin: "yún", hanzi: "云", category: "environment" },
                { pinyin: "cǎi hóng", hanzi: "彩虹", category: "environment" },
                { pinyin: "zhà lan", hanzi: "栅栏", category: "environment" },
                { pinyin: "qiáo", hanzi: "桥", category: "environment" },
                { pinyin: "luò yè", hanzi: "落叶", category: "environment" }
            ]
        }
    },
    bus: {
        name: "公交车",
        categories: {
            core: [
                { pinyin: "sī jī", hanzi: "司机", category: "core" },
                { pinyin: "gōng jiāo chē", hanzi: "公交车", category: "core" },
                { pinyin: "zuò wèi", hanzi: "座位", category: "core" },
                { pinyin: "shǒu fú", hanzi: "手扶", category: "core" },
                { pinyin: "chē mén", hanzi: "车门", category: "core" }
            ],
            items: [
                { pinyin: "lǚ kè", hanzi: "旅客", category: "items" },
                { pinyin: "lā shǒu", hanzi: "拉手", category: "items" },
                { pinyin: "zhàn pái", hanzi: "站牌", category: "items" },
                { pinyin: "piào", hanzi: "票", category: "items" },
                { pinyin: "qián xiāng", hanzi: "钱箱", category: "items" },
                { pinyin: "zhào jìng", hanzi: "照镜", category: "items" },
                { pinyin: "hòu shì jìng", hanzi: "后视镜", category: "items" },
                { pinyin: "fā dòng jī", hanzi: "发动机", category: "items" }
            ],
            environment: [
                { pinyin: "zhàn tái", hanzi: "站台", category: "environment" },
                { pinyin: "mǎ lù", hanzi: "马路", category: "environment" },
                { pinyin: "jiāo tōng dēng", hanzi: "交通灯", category: "environment" },
                { pinyin: "lóu fáng", hanzi: "楼房", category: "environment" },
                { pinyin: "shù", hanzi: "树", category: "environment" },
                { pinyin: "lán tiān", hanzi: "蓝天", category: "environment" },
                { pinyin: "tài yáng", hanzi: "太阳", category: "environment" }
            ]
        }
    },
    farm: {
        name: "农场",
        categories: {
            core: [
                { pinyin: "nóng mín", hanzi: "农民", category: "core" },
                { pinyin: "tián dì", hanzi: "田地", category: "core" },
                { pinyin: "cǎo péng", hanzi: "草棚", category: "core" },
                { pinyin: "jī wō", hanzi: "鸡窝", category: "core" },
                { pinyin: "zhù juàn", hanzi: "猪圈", category: "core" }
            ],
            items: [
                { pinyin: "niú", hanzi: "牛", category: "items" },
                { pinyin: "jī", hanzi: "鸡", category: "items" },
                { pinyin: "zhū", hanzi: "猪", category: "items" },
                { pinyin: "yáng", hanzi: "羊", category: "items" },
                { pinyin: "yā", hanzi: "鸭", category: "items" },
                { pinyin: "gǒu", hanzi: "狗", category: "items" },
                { pinyin: "māo", hanzi: "猫", category: "items" },
                { pinyin: "jī dàn", hanzi: "鸡蛋", category: "items" },
                { pinyin: "niú nǎi", hanzi: "牛奶", category: "items" },
                { pinyin: "shuǐ guǒ", hanzi: "水果", category: "items" },
                { pinyin: "shū cài", hanzi: "蔬菜", category: "items" },
                { pinyin: "liáng shi", hanzi: "粮食", category: "items" }
            ],
            environment: [
                { pinyin: "cǎo dì", hanzi: "草地", category: "environment" },
                { pinyin: "shù lín", hanzi: "树林", category: "environment" },
                { pinyin: "hé", hanzi: "河", category: "environment" },
                { pinyin: "shān", hanzi: "山", category: "environment" },
                { pinyin: "tài yáng", hanzi: "太阳", category: "environment" },
                { pinyin: "lán tiān", hanzi: "蓝天", category: "environment" },
                { pinyin: "yún", hanzi: "云", category: "environment" }
            ]
        }
    },
    station: {
        name: "火车站",
        categories: {
            core: [
                { pinyin: "huǒ chē", hanzi: "火车", category: "core" },
                { pinyin: "sī jī", hanzi: "司机", category: "core" },
                { pinyin: "liè chē yuán", hanzi: "列车员", category: "core" },
                { pinyin: "chē xiāng", hanzi: "车厢", category: "core" },
                { pinyin: "huǒ chē tóu", hanzi: "火车头", category: "core" }
            ],
            items: [
                { pinyin: "piào", hanzi: "票", category: "items" },
                { pinyin: "xíng lǐ", hanzi: "行李", category: "items" },
                { pinyin: "bāo guǒ", hanzi: "包裹", category: "items" },
                { pinyin: "zuò wèi", hanzi: "座位", category: "items" },
                { pinyin: "chuāng hu", hanzi: "窗户", category: "items" },
                { pinyin: "zhuō zi", hanzi: "桌子", category: "items" }
            ],
            environment: [
                { pinyin: "zhàn tái", hanzi: "站台", category: "environment" },
                { pinyin: "hòu chē shì", hanzi: "候车室", category: "environment" },
                { pinyin: "guà dǎo", hanzi: "轨道", category: "environment" },
                { pinyin: "tiě guǐ", hanzi: "铁轨", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" },
                { pinyin: "qiáo", hanzi: "桥", category: "environment" }
            ]
        }
    },
    postoffice: {
        name: "邮局",
        categories: {
            core: [
                { pinyin: "yóu dì yuán", hanzi: "邮递员", category: "core" },
                { pinyin: "yóu jú", hanzi: "邮局", category: "core" },
                { pinyin: "xìn xiāng", hanzi: "信箱", category: "core" },
                { pinyin: "guì tái", hanzi: "柜台", category: "core" },
                { pinyin: "yóu piào", hanzi: "邮票", category: "core" }
            ],
            items: [
                { pinyin: "xìn", hanzi: "信", category: "items" },
                { pinyin: "xìn fēng", hanzi: "信封", category: "items" },
                { pinyin: "bāo guǒ", hanzi: "包裹", category: "items" },
                { pinyin: "míng xìn piàn", hanzi: "明信片", category: "items" },
                { pinyin: "bǐ", hanzi: "笔", category: "items" },
                { pinyin: "jiān dāo", hanzi: "剪刀", category: "items" },
                { pinyin: "jiāo shuǐ", hanzi: "胶水", category: "items" }
            ],
            environment: [
                { pinyin: "mén", hanzi: "门", category: "environment" },
                { pinyin: "chuāng hu", hanzi: "窗户", category: "environment" },
                { pinyin: "qiáng", hanzi: "墙", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" },
                { pinyin: "zhǎo pái", hanzi: "招牌", category: "environment" },
                { pinyin: "zǒu láng", hanzi: "走廊", category: "environment" }
            ]
        }
    },
    airport: {
        name: "机场",
        categories: {
            core: [
                { pinyin: "fēi jī", hanzi: "飞机", category: "core" },
                { pinyin: "fēi xíng yuán", hanzi: "飞行员", category: "core" },
                { pinyin: "kōng jiě", hanzi: "空姐", category: "core" },
                { pinyin: "jī chǎng", hanzi: "机场", category: "core" },
                { pinyin: "pǎo dào", hanzi: "跑道", category: "core" }
            ],
            items: [
                { pinyin: "piào", hanzi: "票", category: "items" },
                { pinyin: "xíng lǐ", hanzi: "行李", category: "items" },
                { pinyin: "bāo guǒ", hanzi: "包裹", category: "items" },
                { pinyin: "ān jiǎn", hanzi: "安检", category: "items" },
                { pinyin: "dēng jī pái", hanzi: "登机牌", category: "items" },
                { pinyin: "hù zhào", hanzi: "护照", category: "items" }
            ],
            environment: [
                { pinyin: "hòu jī lóu", hanzi: "候机楼", category: "environment" },
                { pinyin: "zhàn tái", hanzi: "站台", category: "environment" },
                { pinyin: "lán tiān", hanzi: "蓝天", category: "environment" },
                { pinyin: "tài yáng", hanzi: "太阳", category: "environment" },
                { pinyin: "yún", hanzi: "云", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" }
            ]
        }
    },
    police: {
        name: "警察局",
        categories: {
            core: [
                { pinyin: "jǐng chá", hanzi: "警察", category: "core" },
                { pinyin: "jǐng chē", hanzi: "警车", category: "core" },
                { pinyin: "jǐng guān", hanzi: "警官", category: "core" },
                { pinyin: "jǐng zhǎng", hanzi: "警长", category: "core" },
                { pinyin: "pái suǒ", hanzi: "派出所", category: "core" }
            ],
            items: [
                { pinyin: "jǐng gào", hanzi: "警告", category: "items" },
                { pinyin: "jǐng dēng", hanzi: "警灯", category: "items" },
                { pinyin: "shǒu kào", hanzi: "手铐", category: "items" },
                { pinyin: "duì jiǎng", hanzi: "对讲机", category: "items" },
                { pinyin: "zǐ dàn", hanzi: "子弹", category: "items" },
                { pinyin: "fáng dào fú", hanzi: "防盗服", category: "items" }
            ],
            environment: [
                { pinyin: "shěn shì", hanzi: "审室", category: "environment" },
                { pinyin: "bàn gōng shì", hanzi: "办公室", category: "environment" },
                { pinyin: "zǒu láng", hanzi: "走廊", category: "environment" },
                { pinyin: "qiáng", hanzi: "墙", category: "environment" },
                { pinyin: "mén", hanzi: "门", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" }
            ]
        }
    },
    firestation: {
        name: "消防局",
        categories: {
            core: [
                { pinyin: "xiāo fáng yuán", hanzi: "消防员", category: "core" },
                { pinyin: "xiāo fáng chē", hanzi: "消防车", category: "core" },
                { pinyin: "shuǐ guǎn", hanzi: "水管", category: "core" },
                { pinyin: "xiāo fáng", hanzi: "消防", category: "core" },
                { pinyin: "yán", hanzi: "烟", category: "core" }
            ],
            items: [
                { pinyin: "miàn zhào", hanzi: "面罩", category: "items" },
                { pinyin: "yī fu", hanzi: "衣服", category: "items" },
                { pinyin: "shǒu tào", hanzi: "手套", category: "items" },
                { pinyin: "xié zi", hanzi: "鞋子", category: "items" },
                { pinyin: "yáo kòng", hanzi: "遥控", category: "items" },
                { pinyin: "tī", hanzi: "梯", category: "items" }
            ],
            environment: [
                { pinyin: "xiāo fáng jú", hanzi: "消防局", category: "environment" },
                { pinyin: "chē kù", hanzi: "车库", category: "environment" },
                { pinyin: "zhào liàng", hanzi: "照亮", category: "environment" },
                { pinyin: "lóu fáng", hanzi: "楼房", category: "environment" },
                { pinyin: "dēng", hanzi: "灯", category: "environment" }
            ]
        }
    }
};
