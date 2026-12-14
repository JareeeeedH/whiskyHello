/**
 * Homepage whisky news.
 * Static dataset of real articles. Swap for GET /api/v1/news/latest
 * when the News backend is ready.
 */
import type { WhiskyNews } from '../types/news'

export const whiskyNews: WhiskyNews[] = [
  {
    id: 'news-are-heavy-scotch-whisky-bottles-getting-cheaper-for-producer',
    title: 'Are Heavy Scotch Whisky Bottles Getting Cheaper for Producers?',
    source: 'The Whiskey Wash',
    url: 'https://thewhiskeywash.com/whiskey-news/are-heavy-scotch-whisky-bottles-getting-cheaper-for-producers/',
    publishedAt: '2026-12-14T14:30:52.000Z',
    imageUrl: 'https://thewhiskeywash.com/wp-content/uploads/2026/12/are-heavy-scotch-whisky-bottles-getting-cheaper-for-producers_.png',
    category: 'industry',
  },
  {
    id: 'news-kings-county-releases-12-year-bottled-in-bond',
    title: 'Kings County Releases 12-Year Bottled in Bond',
    source: 'Fred Minnick',
    url: 'https://www.fredminnick.com/2026/12/14/kings-county-releases-12-year-bottled-in-bond/',
    publishedAt: '2026-12-14T14:00:00.000Z',
    imageUrl: 'https://www.fredminnick.com/wp-content/uploads/2026/12/Kings-County-12-Year-bottled-in-bond-Silver-Label-bottle.jpeg',
    category: 'release',
  },
  {
    id: 'news-the-dalmore-introduce-new-limited-edition-whisky-the-dalmore',
    title: 'THE DALMORE INTRODUCE NEW LIMITED-EDITION WHISKY: THE DALMORE 102 PROOF AGED 12 YEARS – Scotch Whisky News',
    source: 'Whisky Intelligence',
    url: 'https://www.whiskyintelligence.com/2026/12/the-dalmore-introduce-new-limited-edition-whisky-the-dalmore-102-proof-aged-12-years-scotch-whisky-news/',
    publishedAt: '2026-12-14T07:04:03.000Z',
    imageUrl: 'https://www.whiskyintelligence.com/wp-content/uploads/2025/05/dalmore-logo.png',
    category: 'release',
  },
  {
    id: 'news-longmorn-18-year-old-2008-unicorn-for-the-whisky-barrel-scot',
    title: 'Longmorn 18 Year Old 2008 Unicorn for The Whisky Barrel – Scotch Whisky News',
    source: 'Whisky Intelligence',
    url: 'https://www.whiskyintelligence.com/2026/12/longmorn-18-year-old-2008-unicorn-for-the-whisky-barrel-scotch-whisky-news/',
    publishedAt: '2026-12-14T07:03:17.000Z',
    imageUrl: 'https://www.whiskyintelligence.com/wp-content/uploads/2026/01/TWB-2026.png',
    category: 'release',
  },
  {
    id: 'news-awards-for-glenfarclas-scotch-whisky-news',
    title: 'Awards For Glenfarclas! – Scotch Whisky News',
    source: 'Whisky Intelligence',
    url: 'https://www.whiskyintelligence.com/2026/12/awards-for-glenfarclas-scotch-whisky-news/',
    publishedAt: '2026-12-14T07:02:05.000Z',
    imageUrl: 'https://www.whiskyintelligence.com/wp-content/uploads/2026/08/glenfarclas-logo.png',
    category: 'community',
  },
  {
    id: 'news-florentis-whisky',
    title: '托斯卡尼葡萄酒變威士忌？義大利「FLORENTIS」登台，酒標藏百花大教堂設計',
    source: 'ELLE Taiwan',
    url: 'https://www.elle.com/tw/life/foodie/g74430383/florentis-whisky/',
    publishedAt: '2026-11-15T12:59:00.000Z',
    imageUrl: 'https://hips.hearstapps.com/hmg-prod/images/e97d6d06-5790-402a-834f-1e5cbd7fc6c0.jpg',
    category: 'release',
  },
  {
    id: 'news-38carta-nautica',
    title: '麥卡倫38年威士忌亮相！全新Carta Nautica系列，首席釀酒師來台揭雙桶熟成秘密',
    source: 'ELLE Taiwan',
    url: 'https://www.elle.com/tw/life/foodie/g74339703/38carta-nautica/',
    publishedAt: '2026-11-05T11:53:00.000Z',
    imageUrl: 'https://hips.hearstapps.com/hmg-prod/images/b61188b1-c6f8-463f-8fa5-da450f22672c.jpg',
    category: 'release',
  },
  {
    id: 'news-kavalan-choi-si-won',
    title: '崔始源×噶瑪蘭聯名「FINO雪莉桶」11/5開賣！親筆簽名酒標、售價及通路一次看',
    source: 'ELLE Taiwan',
    url: 'https://www.elle.com/tw/life/hot-news/g74318874/kavalan-choi-si-won/',
    publishedAt: '2026-11-03T08:08:00.000Z',
    imageUrl: 'https://hips.hearstapps.com/hmg-prod/images/3195b43a-42e0-41c6-a83c-6e40da67c876.jpg',
    category: 'release',
  },
  {
    id: 'news-stufftaiwan-royal-salute-21-polo-desert',
    title: '奢選PX雪莉桶過桶18個月！皇家禮炮21年馬球系列第八代「流金沙漠限定版」上市',
    source: 'Stuff Taiwan',
    url: 'https://www.stufftaiwan.com/2026/10/22/%E5%A5%A2%E9%81%B8px%E9%9B%AA%E8%8E%89%E6%A1%B6%E9%81%8E%E6%A1%B618%E5%80%8B%E6%9C%88%EF%BC%81%E7%9A%87%E5%AE%B6%E7%A6%AE%E7%82%AE21%E5%B9%B4%E9%A6%AC%E7%90%83%E7%B3%BB%E5%88%97%E7%AC%AC%E5%85%AB/',
    publishedAt: '2026-10-21T16:07:58.000Z',
    imageUrl: 'https://media.stufftaiwan.com/wp-content/uploads/2026/10/20185329/royalsalute1021-0a.jpg',
    category: 'release',
  },
  {
    id: 'news-marieclaire-autumn-whisky-2026',
    title: '2026秋季酒款推薦｜威士忌們大展身手的季節：軒尼詩Artistry重返臺北、皇家禮炮全新流金沙漠、林宥嘉代言蘇格登',
    source: 'Marie Claire 美麗佳人',
    url: 'https://www.marieclaire.com.tw/lifestyle/taste/95610',
    publishedAt: '2026-10-20T12:47:00.000Z',
    imageUrl: 'https://ia.marieclaire.com.tw/assets/mc/202610/6AD7610E704331792499982.jpeg',
    category: 'release',
  },
]

/** Full static pool. Homepage draws a random subset with getRandomNews. */
export const newsItems: WhiskyNews[] = [...whiskyNews]

/** Pick `limit` distinct items at random from the news pool. */
export function getRandomNews(limit = 3): WhiskyNews[] {
  const pool = [...newsItems]
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, Math.min(limit, pool.length))
}
