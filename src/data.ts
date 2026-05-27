import { Pet } from './types';

export const INITIAL_PETS: Pet[] = [
  {
    id: '1',
    name: '麻糬 (Mochi)',
    type: 'dog',
    breed: '黃金獵犬 (Golden Retriever)',
    age: '1 歲 2 個月',
    gender: 'BOY',
    personality: ['超級親人', '精力充沛', '溫順體貼', '愛玩接球'],
    description: '麻糬是一個無可救藥的陽光大男孩！對人類和其他狗狗都極度友善。他已經學會了坐下、握手和定點小便，最喜歡玩接水球和抓蝴蝶。希望能找到一個每天能帶他出去盡情奔跑的溫馨家庭。',
    healthStatus: '已完成三劑幼犬疫苗、定期體內外驅蟲、已絕育、晶片登記，健康狀況良好。',
    images: [
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=800&q=80'
    ],
    size: '大型',
    shelterLocation: '台北暖心收容所'
  },
  {
    id: '2',
    name: '嚕嚕 (Lulu)',
    type: 'cat',
    breed: '英國短毛貓 (British Shorthair)',
    age: '8 個月',
    gender: 'GIRL',
    personality: ['安靜乖巧', '慢熟撒嬌', '好奇心旺盛', '愛打呼嚕'],
    description: '嚕嚕有著圓滾滾的雙頰與無辜的大眼睛。一開始對陌生人會有一點點害羞，但只要你拿出肉泥，她就會變身成呼嚕怪，貼著你的手撒嬌。非常適合陪伴上班族或安靜的家庭環境。',
    healthStatus: '已施打第一、二劑貓三合一疫苗、已絕育、白血病毒與貓愛滋檢測均為陰性（健康）。',
    images: [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80'
    ],
    size: '小型',
    shelterLocation: '台中溫馨貓閣'
  },
  {
    id: '3',
    name: '可樂 (Cola)',
    type: 'dog',
    breed: '彭布羅克柯基犬 (Corgi)',
    age: '2 歲',
    gender: 'BOY',
    personality: ['聰明機靈', '固執小可愛', '吃貨代表', '愛裝無辜'],
    description: '可樂是個標準的短腿小鋼砲！非常聰明，學習指令速度極快，只要有零食萬事好談。個性帶點傲嬌但十分貼心，晚上睡覺時會默默當你的溫暖腳墊。',
    healthStatus: '已絕育、完成年度核心疫苗施打。髖關節發育有些微不對稱，需注意體重控制，避免過度跳躍。',
    images: [
      'https://images.unsplash.com/photo-1597633425046-08f5110420b5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=800&q=80'
    ],
    size: '中型',
    shelterLocation: '高雄快樂犬之家'
  },
  {
    id: '4',
    name: '芝麻 (Sesame)',
    type: 'cat',
    breed: '暹羅混血 (Siamese Mix)',
    age: '1 歲 5 個月',
    gender: 'BOY',
    personality: ['超級多話', '極度黏人', '像隻小狗', '精力充沛'],
    description: '芝麻是一隻擁有漂亮天藍色眼眸的男孩。他會在你回家時熱情地叫個不停跟你對話，也會跟在你的腳邊像影子一樣。他非常需要關注，如果不想家裡太安靜，芝麻絕對是你的完美伴侶！',
    healthStatus: '白血/愛滋檢測安全。已經完成節育與晶片植入，耳疥蟲已治癒，目前健康狀況極佳。',
    images: [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80'
    ],
    size: '中型',
    shelterLocation: '台北暖心收容所'
  },
  {
    id: '5',
    name: '棉花糖 (Marshmallow)',
    type: 'cat',
    breed: '波斯貓混血 (Persian Mix)',
    age: '3 歲',
    gender: 'GIRL',
    personality: ['高雅淡定', '不愛爭搶', '愛吹風曬太陽', '慢性子'],
    description: '棉花糖就像她的名字一樣，整隻貓蓬蓬軟軟的，帶著高雅又慵懶的氣質。她非常安靜，平時最高興的就是在窗邊曬太陽、看小鳥。需要飼主定期細心幫她梳理這一身美麗的長毛唷。',
    healthStatus: '已絕育，定期做血檢，腎臟功能指標正常。建議多補充水分，預防長毛貓常見的尿路結石問題。',
    images: [
      'https://images.unsplash.com/photo-1618826411640-d6df44dd3f7a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=800&q=80'
    ],
    size: '小型',
    shelterLocation: '台南貓咪樂園'
  },
  {
    id: '6',
    name: '糖糖 (Candy)',
    type: 'dog',
    breed: '邊境牧羊犬混血 (Border Collie Mix)',
    age: '1 歲',
    gender: 'GIRL',
    personality: ['超級忠誠', '指令通', '細心敏感', '熱愛運動'],
    description: '糖糖是一隻眼神很有靈性的美少女。她對主人的指令反應非常快，而且渴望得到讚美。她需要大量的精神刺激與運動，例如藏食玩具、飛盤或敏捷課。期待有訓犬熱情的主人帶她一起學習。',
    healthStatus: '四合一檢測完成（皆過關），已施打核心疫苗及絕育。精力充沛、食慾極佳。',
    images: [
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&w=800&q=80'
    ],
    size: '中型',
    shelterLocation: '新竹守護流浪動物園'
  }
];
