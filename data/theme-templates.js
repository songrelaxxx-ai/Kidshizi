// 预制主题模板
// 包含场景、推荐标题和完整的词汇列表（拼音+汉字）
const THEME_TEMPLATES = [
    {
        id: "supermarket",
        name: "超市",
        icon: "🛒",
        titles: [
            "走进超市",
            "快乐购物",
            "超市探索",
            "小小购物员",
            "超市寻宝"
        ],
        vocabulary: {
            core: [
                { pinyin: "shōu yín yuán", hanzi: "收银员" },
                { pinyin: "huò jià", hanzi: "货架" },
                { pinyin: "tuī chē", hanzi: "推车" },
                { pinyin: "gòu wù lán", hanzi: "购物篮" },
                { pinyin: "bǎo ān", hanzi: "保安" }
            ],
            items: [
                { pinyin: "píng guǒ", hanzi: "苹果" },
                { pinyin: "niú nǎi", hanzi: "牛奶" },
                { pinyin: "miàn bāo", hanzi: "面包" },
                { pinyin: "shuǐ guǒ", hanzi: "水果" },
                { pinyin: "shū cài", hanzi: "蔬菜" },
                { pinyin: "ròu lèi", hanzi: "肉类" },
                { pinyin: "yá gāo", hanzi: "牙膏" },
                { pinyin: "wèi shēng zhǐ", hanzi: "卫生纸" },
                { pinyin: "qiān bǐ", hanzi: "铅笔" },
                { pinyin: "wán jù", hanzi: "玩具" },
                { pinyin: "guǒ zhī", hanzi: "果汁" },
                { pinyin: "miàn tiáo", hanzi: "面条" },
                { pinyin: "jī dàn", hanzi: "鸡蛋" },
                { pinyin: "qiāo kè lì", hanzi: "巧克力" },
                { pinyin: "bǐng gān", hanzi: "饼干" }
            ],
            environment: [
                { pinyin: "chū kǒu", hanzi: "出口" },
                { pinyin: "rù kǒu", hanzi: "入口" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "bāo zhuāng tái", hanzi: "包装台" },
                { pinyin: "cùn yī guì", hanzi: "储物柜" },
                { pinyin: "jià mǎ pái", hanzi: "价码牌" },
                { pinyin: "bīng xiāng", hanzi: "冰箱" }
            ]
        }
    },
    {
        id: "hospital",
        name: "医院",
        icon: "🏥",
        titles: [
            "小小医生",
            "快乐医院",
            "医院探秘",
            "健康小卫士",
            "白衣天使"
        ],
        vocabulary: {
            core: [
                { pinyin: "yī shēng", hanzi: "医生" },
                { pinyin: "hù shi", hanzi: "护士" },
                { pinyin: "bìng chuáng", hanzi: "病床" },
                { pinyin: "yī liáo qì xiè", hanzi: "医疗器械" },
                { pinyin: "jiǔ zhèn shì", hanzi: "就诊室" }
            ],
            items: [
                { pinyin: "tǐ wēn jì", hanzi: "体温计" },
                { pinyin: "yào", hanzi: "药" },
                { pinyin: "tīng zhěn qì", hanzi: "听诊器" },
                { pinyin: "kǒu zhào", hanzi: "口罩" },
                { pinyin: "xiāo dú yè", hanzi: "消毒液" },
                { pinyin: "mián qiú", hanzi: "棉球" },
                { pinyin: "yào piàn", hanzi: "药片" },
                { pinyin: "zhēn tóu", hanzi: "针头" },
                { pinyin: "yào shuǐ", hanzi: "药水" },
                { pinyin: "bēng dài", hanzi: "绷带" }
            ],
            environment: [
                { pinyin: "guà hào chù", hanzi: "挂号处" },
                { pinyin: "yào fáng", hanzi: "药房" },
                { pinyin: "shǒu shù shì", hanzi: "手术室" },
                { pinyin: "jí zhèn", hanzi: "急诊" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "zǒu láng", hanzi: "走廊" },
                { pinyin: "yǐ zì", hanzi: "椅子" }
            ]
        }
    },
    {
        id: "park",
        name: "公园",
        icon: "🌳",
        titles: [
            "公园游玩",
            "快乐公园",
            "公园探险",
            "美丽公园",
            "公园趣事"
        ],
        vocabulary: {
            core: [
                { pinyin: "huā", hanzi: "花" },
                { pinyin: "shù", hanzi: "树" },
                { pinyin: "cǎo dì", hanzi: "草地" },
                { pinyin: "cháng yǐ", hanzi: "长椅" },
                { pinyin: "xiǎo lù", hanzi: "小路" }
            ],
            items: [
                { pinyin: "qiū qiān", hanzi: "秋千" },
                { pinyin: "huá tǐ", hanzi: "滑梯" },
                { pinyin: "niǎo", hanzi: "鸟" },
                { pinyin: "hú dié", hanzi: "蝴蝶" },
                { pinyin: "qīng wā", hanzi: "青蛙" },
                { pinyin: "yú", hanzi: "鱼" },
                { pinyin: "shuǐ chí", hanzi: "水池" },
                { pinyin: "pěn quán", hanzi: "喷泉" },
                { pinyin: "qiáo", hanzi: "桥" },
                { pinyin: "huā tán", hanzi: "花坛" }
            ],
            environment: [
                { pinyin: "tài yáng", hanzi: "太阳" },
                { pinyin: "yún", hanzi: "云" },
                { pinyin: "lán tiān", hanzi: "蓝天" },
                { pinyin: "shān", hanzi: "山" },
                { pinyin: "hé", hanzi: "河" },
                { pinyin: "luò yè", hanzi: "落叶" },
                { pinyin: "cǎi hóng", hanzi: "彩虹" }
            ]
        }
    },
    {
        id: "school",
        name: "学校",
        icon: "🏫",
        titles: [
            "快乐校园",
            "我爱学校",
            "校园生活",
            "小小学生",
            "书香校园"
        ],
        vocabulary: {
            core: [
                { pinyin: "lǎo shī", hanzi: "老师" },
                { pinyin: "jiào shì", hanzi: "教室" },
                { pinyin: "hēi bǎn", hanzi: "黑板" },
                { pinyin: "zhuō yǐ", hanzi: "桌椅" },
                { pinyin: "xiào mén", hanzi: "校门" }
            ],
            items: [
                { pinyin: "shū bāo", hanzi: "书包" },
                { pinyin: "qiān bǐ", hanzi: "铅笔" },
                { pinyin: "shū", hanzi: "书" },
                { pinyin: "běn zi", hanzi: "本子" },
                { pinyin: "chǐ zi", hanzi: "尺子" },
                { pinyin: "xiàng pí", hanzi: "橡皮" },
                { pinyin: "wén jù hé", hanzi: "文具盒" },
                { pinyin: "cí tiě", hanzi: "磁铁" },
                { pinyin: "dì qiú yí", hanzi: "地球仪" },
                { pinyin: "guà zhōng", hanzi: "挂钟" }
            ],
            environment: [
                { pinyin: "cāo chǎng", hanzi: "操场" },
                { pinyin: "tú shū guǎn", hanzi: "图书馆" },
                { pinyin: "zǒu láng", hanzi: "走廊" },
                { pinyin: "qí gān", hanzi: "旗杆" },
                { pinyin: "wǔ dǐng", hanzi: "屋顶" },
                { pinyin: "chuāng hu", hanzi: "窗户" }
            ]
        }
    },
    {
        id: "zoo",
        name: "动物园",
        icon: "🦁",
        titles: [
            "动物园之旅",
            "动物世界",
            "可爱动物",
            "动物朋友",
            "探秘动物园"
        ],
        vocabulary: {
            core: [
                { pinyin: "lǎo hǔ", hanzi: "老虎" },
                { pinyin: "shī zi", hanzi: "狮子" },
                { pinyin: "dà xiàng", hanzi: "大象" },
                { pinyin: "cháng jǐng lù", hanzi: "长颈鹿" },
                { pinyin: "hóu zi", hanzi: "猴子" }
            ],
            items: [
                { pinyin: "xióng māo", hanzi: "熊猫" },
                { pinyin: "kǒng què", hanzi: "孔雀" },
                { pinyin: "tù zi", hanzi: "兔子" },
                { pinyin: "sōng shǔ", hanzi: "松鼠" },
                { pinyin: "niǎo", hanzi: "鸟" },
                { pinyin: "hǎi bào", hanzi: "海豹" }
            ],
            environment: [
                { pinyin: "lóng zi", hanzi: "笼子" },
                { pinyin: "shuǐ chí", hanzi: "水池" },
                { pinyin: "cǎo dì", hanzi: "草地" },
                { pinyin: "shù lín", hanzi: "树林" },
                { pinyin: "qiáo", hanzi: "桥" },
                { pinyin: "lù pái", hanzi: "路牌" },
                { pinyin: "dēng", hanzi: "灯" }
            ]
        }
    },
    {
        id: "kitchen",
        name: "厨房",
        icon: "🍳",
        titles: [
            "小小厨师",
            "厨房探秘",
            "美味厨房",
            "快乐烹饪",
            "厨房小当家"
        ],
        vocabulary: {
            core: [
                { pinyin: "guō", hanzi: "锅" },
                { pinyin: "chǎo guō", hanzi: "炒锅" },
                { pinyin: "dāo", hanzi: "刀" },
                { pinyin: "cái bǎn", hanzi: "菜板" },
                { pinyin: "zào tái", hanzi: "灶台" }
            ],
            items: [
                { pinyin: "wǎn", hanzi: "碗" },
                { pinyin: "kuài zi", hanzi: "筷子" },
                { pinyin: "shāo zi", hanzi: "勺子" },
                { pinyin: "pán zi", hanzi: "盘子" },
                { pinyin: "bēi zi", hanzi: "杯子" },
                { pinyin: "guō chǎn", hanzi: "锅铲" },
                { pinyin: "yóng chí", hanzi: "汤匙" }
            ],
            environment: [
                { pinyin: "chú gui", hanzi: "橱柜" },
                { pinyin: "shuǐ cáo", hanzi: "水槽" },
                { pinyin: "bīng xiāng", hanzi: "冰箱" },
                { pinyin: "wēi bō lú", hanzi: "微波炉" },
                { pinyin: "chú yīn jī", hanzi: "抽油烟机" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "chuāng hu", hanzi: "窗户" }
            ]
        }
    },
    {
        id: "playground",
        name: "游乐场",
        icon: "🎠",
        titles: [
            "快乐游乐场",
            "游乐时光",
            "趣玩游乐场",
            "童年乐园",
            "开心游乐场"
        ],
        vocabulary: {
            core: [
                { pinyin: "huá tǐ", hanzi: "滑梯" },
                { pinyin: "qiū qiān", hanzi: "秋千" },
                { pinyin: "dàn gāng", hanzi: "单杠" },
                { pinyin: "qiáo qiáo bǎn", hanzi: "跷跷板" },
                { pinyin: "pá gān", hanzi: "爬杆" }
            ],
            items: [
                { pinyin: "zhuàn mǎ", hanzi: "转马" },
                { pinyin: "mó tiān lún", hanzi: "摩天轮" },
                { pinyin: "xiǎo huǒ chē", hanzi: "小火车" },
                { pinyin: "qì qiú", hanzi: "气球" },
                { pinyin: "wán jù", hanzi: "玩具" }
            ],
            environment: [
                { pinyin: "cǎo dì", hanzi: "草地" },
                { pinyin: "shù", hanzi: "树" },
                { pinyin: "huā", hanzi: "花" },
                { pinyin: "lán tiān", hanzi: "蓝天" },
                { pinyin: "tài yáng", hanzi: "太阳" },
                { pinyin: "dēng", hanzi: "灯" }
            ]
        }
    },
    {
        id: "library",
        name: "图书馆",
        icon: "📚",
        titles: [
            "书香图书馆",
            "我爱读书",
            "知识的海洋",
            "小小书虫",
            "图书馆奇遇"
        ],
        vocabulary: {
            core: [
                { pinyin: "shū jià", hanzi: "书架" },
                { pinyin: "shū", hanzi: "书" },
                { pinyin: "yǐ zi", hanzi: "椅子" },
                { pinyin: "zhuō zi", hanzi: "桌子" },
                { pinyin: "tú shū guǎn", hanzi: "图书馆" }
            ],
            items: [
                { pinyin: "cí diǎn", hanzi: "词典" },
                { pinyin: "zá zhì", hanzi: "杂志" },
                { pinyin: "bào zhǐ", hanzi: "报纸" },
                { pinyin: "huà cè", hanzi: "画册" },
                { pinyin: "qiān bǐ", hanzi: "铅笔" },
                { pinyin: "shū qiān", hanzi: "书签" }
            ],
            environment: [
                { pinyin: "mén", hanzi: "门" },
                { pinyin: "chuāng hu", hanzi: "窗户" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "zǒu láng", hanzi: "走廊" },
                { pinyin: "qiáng", hanzi: "墙" }
            ]
        }
    },
    {
        id: "garden",
        name: "花园",
        icon: "🌸",
        titles: [
            "美丽的花园",
            "花园探秘",
            "花儿朵朵",
            "花园小卫士",
            "春天花园"
        ],
        vocabulary: {
            core: [
                { pinyin: "huā", hanzi: "花" },
                { pinyin: "shù", hanzi: "树" },
                { pinyin: "cǎo", hanzi: "草" },
                { pinyin: "cǎo dì", hanzi: "草地" },
                { pinyin: "huā tán", hanzi: "花坛" }
            ],
            items: [
                { pinyin: "hú dié", hanzi: "蝴蝶" },
                { pinyin: "mì fēng", hanzi: "蜜蜂" },
                { pinyin: "niǎo", hanzi: "鸟" },
                { pinyin: "qīng tíng", hanzi: "蜻蜓" },
                { pinyin: "wū guī", hanzi: "乌龟" },
                { pinyin: "jīn yú", hanzi: "金鱼" },
                { pinyin: "qiān niú huā", hanzi: "牵牛花" },
                { pinyin: "méi gui", hanzi: "玫瑰" },
                { pinyin: "xiàng rì kuí", hanzi: "向日葵" }
            ],
            environment: [
                { pinyin: "tài yáng", hanzi: "太阳" },
                { pinyin: "lán tiān", hanzi: "蓝天" },
                { pinyin: "yún", hanzi: "云" },
                { pinyin: "cǎi hóng", hanzi: "彩虹" },
                { pinyin: "zhà lan", hanzi: "栅栏" },
                { pinyin: "qiáo", hanzi: "桥" }
            ]
        }
    },
    {
        id: "bus",
        name: "公交车",
        icon: "🚌",
        titles: [
            "小小公交车",
            "快乐出行",
            "文明乘车",
            "公交探险",
            "城市公交"
        ],
        vocabulary: {
            core: [
                { pinyin: "sī jī", hanzi: "司机" },
                { pinyin: "gōng jiāo chē", hanzi: "公交车" },
                { pinyin: "zuò wèi", hanzi: "座位" },
                { pinyin: "shǒu fú", hanzi: "手扶" },
                { pinyin: "chē mén", hanzi: "车门" }
            ],
            items: [
                { pinyin: "lǚ kè", hanzi: "旅客" },
                { pinyin: "lā shǒu", hanzi: "拉手" },
                { pinyin: "zhàn pái", hanzi: "站牌" },
                { pinyin: "piào", hanzi: "票" }
            ],
            environment: [
                { pinyin: "zhàn tái", hanzi: "站台" },
                { pinyin: "mǎ lù", hanzi: "马路" },
                { pinyin: "jiāo tōng dēng", hanzi: "交通灯" },
                { pinyin: "lóu fáng", hanzi: "楼房" },
                { pinyin: "shù", hanzi: "树" },
                { pinyin: "lán tiān", hanzi: "蓝天" },
                { pinyin: "tài yáng", hanzi: "太阳" }
            ]
        }
    },
    {
        id: "farm",
        name: "农场",
        icon: "🌾",
        titles: [
            "快乐农场",
            "农场体验",
            "小小农夫",
            "农场的一天",
            "丰收农场"
        ],
        vocabulary: {
            core: [
                { pinyin: "nóng mín", hanzi: "农民" },
                { pinyin: "tián dì", hanzi: "田地" },
                { pinyin: "cǎo péng", hanzi: "草棚" },
                { pinyin: "jī wō", hanzi: "鸡窝" },
                { pinyin: "zhù juàn", hanzi: "猪圈" }
            ],
            items: [
                { pinyin: "niú", hanzi: "牛" },
                { pinyin: "jī", hanzi: "鸡" },
                { pinyin: "zhū", hanzi: "猪" },
                { pinyin: "yáng", hanzi: "羊" },
                { pinyin: "yā", hanzi: "鸭" },
                { pinyin: "gǒu", hanzi: "狗" },
                { pinyin: "māo", hanzi: "猫" },
                { pinyin: "jī dàn", hanzi: "鸡蛋" },
                { pinyin: "niú nǎi", hanzi: "牛奶" },
                { pinyin: "shuǐ guǒ", hanzi: "水果" },
                { pinyin: "shū cài", hanzi: "蔬菜" },
                { pinyin: "liáng shi", hanzi: "粮食" }
            ],
            environment: [
                { pinyin: "cǎo dì", hanzi: "草地" },
                { pinyin: "shù lín", hanzi: "树林" },
                { pinyin: "hé", hanzi: "河" },
                { pinyin: "shān", hanzi: "山" },
                { pinyin: "tài yáng", hanzi: "太阳" },
                { pinyin: "lán tiān", hanzi: "蓝天" },
                { pinyin: "yún", hanzi: "云" }
            ]
        }
    },
    {
        id: "station",
        name: "火车站",
        icon: "🚂",
        titles: [
            "火车站之旅",
            "快乐出发",
            "火车探险",
            "小小旅行家",
            "火车站奇遇"
        ],
        vocabulary: {
            core: [
                { pinyin: "huǒ chē", hanzi: "火车" },
                { pinyin: "sī jī", hanzi: "司机" },
                { pinyin: "liè chē yuán", hanzi: "列车员" },
                { pinyin: "chē xiāng", hanzi: "车厢" },
                { pinyin: "huǒ chē tóu", hanzi: "火车头" }
            ],
            items: [
                { pinyin: "piào", hanzi: "票" },
                { pinyin: "xíng lǐ", hanzi: "行李" },
                { pinyin: "bāo guǒ", hanzi: "包裹" },
                { pinyin: "zuò wèi", hanzi: "座位" },
                { pinyin: "chuāng hu", hanzi: "窗户" },
                { pinyin: "zhuō zi", hanzi: "桌子" }
            ],
            environment: [
                { pinyin: "zhàn tái", hanzi: "站台" },
                { pinyin: "hòu chē shì", hanzi: "候车室" },
                { pinyin: "guà dǎo", hanzi: "轨道" },
                { pinyin: "tiě guǐ", hanzi: "铁轨" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "qiáo", hanzi: "桥" }
            ]
        }
    },
    {
        id: "postoffice",
        name: "邮局",
        icon: "📮",
        titles: [
            "小小邮递员",
            "邮局探秘",
            "信的旅行",
            "快乐邮局",
            "传递温暖"
        ],
        vocabulary: {
            core: [
                { pinyin: "yóu dì yuán", hanzi: "邮递员" },
                { pinyin: "yóu jú", hanzi: "邮局" },
                { pinyin: "xìn xiāng", hanzi: "信箱" },
                { pinyin: "guì tái", hanzi: "柜台" },
                { pinyin: "yóu piào", hanzi: "邮票" }
            ],
            items: [
                { pinyin: "xìn", hanzi: "信" },
                { pinyin: "xìn fēng", hanzi: "信封" },
                { pinyin: "bāo guǒ", hanzi: "包裹" },
                { pinyin: "míng xìn piàn", hanzi: "明信片" },
                { pinyin: "bǐ", hanzi: "笔" },
                { pinyin: "jiān dāo", hanzi: "剪刀" },
                { pinyin: "jiāo shuǐ", hanzi: "胶水" }
            ],
            environment: [
                { pinyin: "mén", hanzi: "门" },
                { pinyin: "chuāng hu", hanzi: "窗户" },
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "zhǎo pái", hanzi: "招牌" },
                { pinyin: "zǒu láng", hanzi: "走廊" }
            ]
        }
    },
    {
        id: "airport",
        name: "机场",
        icon: "✈️",
        titles: [
            "机场探险",
            "小小飞行员",
            "快乐飞行",
            "机场的一天",
            "蓝天梦想"
        ],
        vocabulary: {
            core: [
                { pinyin: "fēi jī", hanzi: "飞机" },
                { pinyin: "fēi xíng yuán", hanzi: "飞行员" },
                { pinyin: "kōng jiě", hanzi: "空姐" },
                { pinyin: "jī chǎng", hanzi: "机场" },
                { pinyin: "pǎo dào", hanzi: "跑道" }
            ],
            items: [
                { pinyin: "piào", hanzi: "票" },
                { pinyin: "xíng lǐ", hanzi: "行李" },
                { pinyin: "bāo guǒ", hanzi: "包裹" },
                { pinyin: "an jian", hanzi: "安检" },
                { pinyin: "dēng jī pái", hanzi: "登机牌" },
                { pinyin: "hù zhào", hanzi: "护照" }
            ],
            environment: [
                { pinyin: "hòu jī lóu", hanzi: "候机楼" },
                { pinyin: "zhàn tái", hanzi: "站台" },
                { pinyin: "lán tiān", hanzi: "蓝天" },
                { pinyin: "tài yáng", hanzi: "太阳" },
                { pinyin: "yún", hanzi: "云" },
                { pinyin: "dēng", hanzi: "灯" }
            ]
        }
    },
    {
        id: "police",
        name: "警察局",
        icon: "👮",
        titles: [
            "小小警察",
            "正义守护",
            "警察局探秘",
            "平安城市",
            "勇敢的小警察"
        ],
        vocabulary: {
            core: [
                { pinyin: "jǐng chá", hanzi: "警察" },
                { pinyin: "jǐng chē", hanzi: "警车" },
                { pinyin: "jǐng guān", hanzi: "警官" },
                { pinyin: "jǐng zhàng", hanzi: "警长" },
                { pinyin: "pái suǒ", hanzi: "派出所" }
            ],
            items: [
                { pinyin: "jǐng gào", hanzi: "警告" },
                { pinyin: "jǐng dēng", hanzi: "警灯" },
                { pinyin: "shǒu kào", hanzi: "手铐" },
                { pinyin: "duì jiǎng", hanzi: "对讲机" },
                { pinyin: "zǐ dàn", hanzi: "子弹" },
                { pinyin: "fáng dào fú", hanzi: "防盗服" }
            ],
            environment: [
                { pinyin: "shěn shì", hanzi: "审室" },
                { pinyin: "bàn gōng shì", hanzi: "办公室" },
                { pinyin: "zǒu láng", hanzi: "走廊" },
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "mén", hanzi: "门" },
                { pinyin: "dēng", hanzi: "灯" }
            ]
        }
    },
    {
        id: "firestation",
        name: "消防局",
        icon: "🚒",
        titles: [
            "小小消防员",
            "消防安全",
            "勇敢消防员",
            "守护城市",
            "消防英雄"
        ],
        vocabulary: {
            core: [
                { pinyin: "xiāo fáng yuán", hanzi: "消防员" },
                { pinyin: "xiāo fáng chē", hanzi: "消防车" },
                { pinyin: "shuǐ guǎn", hanzi: "水管" },
                { pinyin: "xiāo fáng", hanzi: "消防" },
                { pinyin: "yán", hanzi: "烟" }
            ],
            items: [
                { pinyin: "miàn zhào", hanzi: "面罩" },
                { pinyin: "yī fu", hanzi: "衣服" },
                { pinyin: "shǒu tào", hanzi: "手套" },
                { pinyin: "xié zi", hanzi: "鞋子" },
                { pinyin: "yáo kòng", hanzi: "遥控" },
                { pinyin: "tí", hanzi: "梯" }
            ],
            environment: [
                { pinyin: "xiāo fáng jú", hanzi: "消防局" },
                { pinyin: "chē kù", hanzi: "车库" },
                { pinyin: "zhào liàng", hanzi: "照亮" },
                { pinyin: "lóu fáng", hanzi: "楼房" },
                { pinyin: "dēng", hanzi: "灯" }
            ]
        }
    }
];
