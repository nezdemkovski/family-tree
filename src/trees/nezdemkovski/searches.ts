import type { SearchData } from '../../tree/types'
import { OutsiderId, PersonId } from './ids'

const scan = (name: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(`ДАПО_Р-9126-20-${name}.pdf`)}`

/** Where we have looked. Read it before a new search and add to it afterwards, see AGENTS.md. */
export const searches: SearchData[] = [
  {
    where: {
      ru: 'Рождения 1935, Полтавский архив, ф. Р-9126, оп. 20, д. 1',
      en: 'Births, 1935, Poltava archives, fond R-9126, series 20, file 1',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Солошино, с. 135–141, четыре акта за январь. Озёры, с. 97–107. Григоро-Бригадировка, с. 7–11',
      en: 'The Nezdemkovskiy and Serooki families. Soloshyne, pp. 135–141, four records for January. Ozera, pp. 97–107. Hryhoro-Bryhadyrivka, pp. 7–11',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('1_Книга_реєстрації_актових_записів_про_народження_(1935)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Рождения 1938, Полтавский архив, ф. Р-9126, оп. 20, д. 8',
      en: 'Births, 1938, Poltava archives, fond R-9126, series 20, file 8',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Солошино, с. 308–380, 37 актов из номеров 1–62',
      en: 'The Nezdemkovskiy and Serooki families. Soloshyne, pp. 308–380, 37 records numbered between 1 and 62',
    },
    result: {
      ru: 'Не нашлись. Акт 40 на с. 352, неразборчивый в алфавите, оказался записью о Миколе Нескоромном',
      en: 'Not found. Record 40 on p. 352, illegible in the index, turned out to be that of Mykola Neskoromnyi',
    },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители. Около 25 актов Солошина в книге отсутствуют',
      en: 'The other village councils, and the reverse sides, which name the informants. About 25 Soloshyne records are missing from the register',
    },
    link: scan('8_Книга_реєстрації_актових_записів_про_народження_(1938)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Алфавит к актам 1935–1938, Полтавский архив, ф. Р-9126, оп. 20, д. 9',
      en: 'Index to the records, 1935–1938, Poltava archives, fond R-9126, series 20, file 9',
    },
    what: {
      ru: 'Нездемковские. Буква Н, с. 30–31',
      en: 'The Nezdemkovskiy family. The letter N, pp. 30–31',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Буква С, Сероокие не проверены',
      en: 'The letter S: the Serooki family has not been checked',
    },
    link: scan('9_Алфавітна_книга_(1935-1938)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Рождения 1941–1943, Полтавский архив, ф. Р-9126, оп. 20, д. 22',
      en: 'Births, 1941–1943, Poltava archives, fond R-9126, series 20, file 22',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Вся книга, по Солошину один акт, с. 4',
      en: 'The Nezdemkovskiy and Serooki families. The whole register, with one Soloshyne record, p. 4',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    link: scan('22_Книга_реєстрації_актових_записів_про_народження_(1941-1943)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Алфавит к актам 1941–1943, Полтавский архив, ф. Р-9126, оп. 20, д. 23',
      en: 'Index to the records, 1941–1943, Poltava archives, fond R-9126, series 20, file 23',
    },
    what: {
      ru: 'Нездемковские. Буква Н, с. 19, в основном сёла около Кобеляк',
      en: 'The Nezdemkovskiy family. The letter N, p. 19, mostly villages near Kobeliaky',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Буква С, Сероокие не проверены',
      en: 'The letter S: the Serooki family has not been checked',
    },
    link: scan('23_Алфавітна_книга_(1941-1943)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Алфавит к актам 1937–1943, Полтавский архив, ф. Р-9126, оп. 20, д. 25',
      en: 'Index to the records, 1937–1943, Poltava archives, fond R-9126, series 20, file 25',
    },
    what: {
      ru: 'Нездемковские. Буква Н, с. 17, в основном сёла около Кобеляк',
      en: 'The Nezdemkovskiy family. The letter N, p. 17, mostly villages near Kobeliaky',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Буква С, Сероокие не проверены',
      en: 'The letter S: the Serooki family has not been checked',
    },
    link: scan('25_Алфавітна_книга_(1937-1943)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Рождения 1941–1944, Полтавский архив, ф. Р-9126, оп. 20, д. 28',
      en: 'Births, 1941–1944, Poltava archives, fond R-9126, series 20, file 28',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Солошино, с. 191–198, акты 1–8 за 1943 год. Озёры, с. 54–72. Григоро-Бригадировка, с. 38–44',
      en: 'The Nezdemkovskiy and Serooki families. Soloshyne, pp. 191–198, records 1–8 of 1943. Ozera, pp. 54–72. Hryhoro-Bryhadyrivka, pp. 38–44',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Остальные сельсоветы',
      en: 'The other village councils',
    },
    link: scan('28_Книга_реєстрації_актових_записів_про_народження_(1941-1944)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Рождения 1943–1944, Полтавский архив, ф. Р-9126, оп. 20, д. 31',
      en: 'Births, 1943–1944, Poltava archives, fond R-9126, series 20, file 31',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Солошино, с. 246–292, акты 1 и 9–52',
      en: 'The Nezdemkovskiy and Serooki families. Soloshyne, pp. 246–292, records 1 and 9–52',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Остальные сельсоветы',
      en: 'The other village councils',
    },
    link: scan('31_Книга_реєстрації_актових_записів_про_народження_(1943-1944)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Смерти 1939–1944, Полтавский архив, ф. Р-9126, оп. 20, д. 39',
      en: 'Deaths, 1939–1944, Poltava archives, fond R-9126, series 20, file 39',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Лицевые стороны всей книги. Солошино, примерно с. 206–227, в основном октябрь–декабрь 1943 года',
      en: 'The Nezdemkovskiy and Serooki families. The front sides of the whole register. Soloshyne, about pp. 206–227, mostly October–December 1943',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Обороты. Страницы 82–118 тёмные, фамилии прочитаны неуверенно',
      en: 'The reverse sides. Pages 82–118 are dark, and the surnames on them were hard to read',
    },
    link: scan('39_Книга_реєстрації_актових_записів_про_смерть_(1939-1944)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Смерти 1943–1944, Полтавский архив, ф. Р-9126, оп. 20, д. 40',
      en: 'Deaths, 1943–1944, Poltava archives, fond R-9126, series 20, file 40',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Солошино, с. 338–377, акты 14–45',
      en: 'The Nezdemkovskiy and Serooki families. Soloshyne, pp. 338–377, records 14–45',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('40_Книга_реєстрації_актових_записів_про_смерть_(1943-1944)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Браки и разводы 1937–1944, Полтавский архив, ф. Р-9126, оп. 20, д. 47',
      en: 'Marriages and divorces, 1937–1944, Poltava archives, fond R-9126, series 20, file 47',
    },
    what: {
      ru: 'Нездемковские и Сероокие. Супруги во всей книге. Солошино, с. 82–87, три брака',
      en: 'The Nezdemkovskiy and Serooki families. The spouses in the whole register. Soloshyne, pp. 82–87, three marriages',
    },
    result: {
      ru: 'Не нашлись',
      en: 'Not found',
    },
    link: scan('47_Книга_реєстрації_актових_записів_про_шлюб_і_про_розлучення_Сокільський_лісовий..._(1937-1944)'),
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Рождения 1945, Полтавский архив, ф. Р-9126, оп. 20, д. 50',
      en: 'Births, 1945, Poltava archives, fond R-9126, series 20, file 50',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 292–340, акты 1–25, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 292–340, records 1–25, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('50_Книга_реєстрації_актових_записів_про_народження_Старо-Орлицький,_Ново-Орлицький,..._(1945)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Смерти 1944–1945, Полтавский архив, ф. Р-9126, оп. 20, д. 63',
      en: 'Deaths, 1944–1945, Poltava archives, fond R-9126, series 20, file 63',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 197–229, акты 1–17 за 1945 год, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 197–229, records 1–17 of 1945, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('63_Книга_реєстрації_актових_записів_про_смерть_(1944-1945)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Браки 1945, Полтавский архив, ф. Р-9126, оп. 20, д. 67',
      en: 'Marriages, 1945, Poltava archives, fond R-9126, series 20, file 67',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 202–216, все восемь браков, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 202–216, all eight marriages, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('67_Книга_реєстрації_актових_записів_про_шлюб_(1945)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Рождения 1946, Полтавский архив, ф. Р-9126, оп. 20, д. 72',
      en: 'Births, 1946, Poltava archives, fond R-9126, series 20, file 72',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 244–306, акты 1–32, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 244–306, records 1–32, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('72_Книга_реєстрації_актових_записів_про_народження_(1946)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Смерти 1946, Полтавский архив, ф. Р-9126, оп. 20, д. 90',
      en: 'Deaths, 1946, Poltava archives, fond R-9126, series 20, file 90',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 282–304, акты 1–12, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 282–304, records 1–12, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('90_Книга_реєстрації_актових_записів_про_смерть_(1946)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Браки 1946, Полтавский архив, ф. Р-9126, оп. 20, д. 93',
      en: 'Marriages, 1946, Poltava archives, fond R-9126, series 20, file 93',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 384–416, акты 1–17, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 384–416, records 1–17, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('93_Книга_реєстрації_актових_записів_про_шлюб_(1946)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Рождения 1947, Полтавский архив, ф. Р-9126, оп. 20, д. 98',
      en: 'Births, 1947, Poltava archives, fond R-9126, series 20, file 98',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 274–316, акты 1–22, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 274–316, records 1–22, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('98_Книга_реєстрації_актових_записів_про_народження_Ст.-Орлицький,_Н.-Орлицький,..._(1947)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Смерти 1947, Полтавский архив, ф. Р-9126, оп. 20, д. 109',
      en: 'Deaths, 1947, Poltava archives, fond R-9126, series 20, file 109',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 182–258, акты 1–39, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 182–258, records 1–39, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('109_Книга_реєстрації_актових_записів_про_смерть_(1947)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Браки 1947, Полтавский архив, ф. Р-9126, оп. 20, д. 115',
      en: 'Marriages, 1947, Poltava archives, fond R-9126, series 20, file 115',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 540–587, акты 1–20 и 22–25, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 540–587, records 1–20 and 22–25, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Акт 21: первой страницы нет в скане, есть только вторая, фамилии на ней видны лишь в подписях. Остальные сельсоветы и обороты, где записаны заявители',
      en: 'Record 21: its first page is missing from the scan, and the second shows the surnames only as signatures. The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('115_Книга_реєстрації_актових_записів_про_шлюб_(1947)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Рождения 1948, Полтавский архив, ф. Р-9126, оп. 20, д. 120',
      en: 'Births, 1948, Poltava archives, fond R-9126, series 20, file 120',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 348–392, акты 1–23, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 348–392, records 1–23, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('120_Книга_реєстрації_актів_про_народження_Кобеляцький_район_(1948)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Смерти 1948, Полтавский архив, ф. Р-9126, оп. 20, д. 133',
      en: 'Deaths, 1948, Poltava archives, fond R-9126, series 20, file 133',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 262–288, акты 1–14, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 262–288, records 1–14, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('133_Книга_реєстрації_актів_про_смерть_Кобеляцький_район_(1948)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Браки 1948, Полтавский архив, ф. Р-9126, оп. 20, д. 136',
      en: 'Marriages, 1948, Poltava archives, fond R-9126, series 20, file 136',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 546–586, акты 1–21, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 546–586, records 1–21, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('136_Книга_реєстрації_актів_про_шлюб_Кобеляцький_район_(1948)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Рождения 1949, Полтавский архив, ф. Р-9126, оп. 20, д. 141',
      en: 'Births, 1949, Poltava archives, fond R-9126, series 20, file 141',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 318–366, акты 1–25, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 318–366, records 1–25, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('141_Книга_реєстрації_актів_про_народження_Кишеньківський_район_(1949)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Смерти 1949, Полтавский архив, ф. Р-9126, оп. 20, д. 169',
      en: 'Deaths, 1949, Poltava archives, fond R-9126, series 20, file 169',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 490–528, акты 1–20, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 490–528, records 1–20, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('169_Книга_реєстрації_актів_про_смерть_Кишеньківський_район_(1949)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Браки 1949, Полтавский архив, ф. Р-9126, оп. 20, д. 172',
      en: 'Marriages, 1949, Poltava archives, fond R-9126, series 20, file 172',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 562–578, акты 1–9, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 562–578, records 1–9, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('172_Книга_реєстрації_актів_про_шлюб_Кишеньківський_район_(1949)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Рождения 1950, Полтавский архив, ф. Р-9126, оп. 20, д. 177',
      en: 'Births, 1950, Poltava archives, fond R-9126, series 20, file 177',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 284–328, акты 1–23, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 284–328, records 1–23, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('177_Книга_реєстрації_актових_записів_про_народження_Н.-Орлицька,_Переволочанська…_(1950)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Смерти 1950, Полтавский архив, ф. Р-9126, оп. 20, д. 202',
      en: 'Deaths, 1950, Poltava archives, fond R-9126, series 20, file 202',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 536–558, акты 1–12, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 536–558, records 1–12, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('202_Книга_реєстрації_поновлених_актових_записів_про_смерть_та_актових_записів_про_смерть…_(1950)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Браки 1950, Полтавский архив, ф. Р-9126, оп. 20, д. 205',
      en: 'Marriages, 1950, Poltava archives, fond R-9126, series 20, file 205',
    },
    what: {
      ru: 'Нездемковские, Нездийковские и Сероокие. Солошино, с. 538–556, акты 1–10, лицевые стороны',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families. Soloshyne, pp. 538–556, records 1–10, front sides',
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Остальные сельсоветы и обороты, где записаны заявители',
      en: 'The other village councils, and the reverse sides, which name the informants',
    },
    link: scan('205_Книга_реєстрації_актів_про_шлюб_Кишеньківське_районне_бюро_ЗАГС,_Вільховатська…_(1950)'),
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Картотека Первой мировой войны',
      en: 'First World War card index',
    },
    what: {
      ru: 'Нездемковские и Сероокие, все 1638 карточек Озерской волости',
      en: 'The Nezdemkovskiy and Serooki families, all 1,638 cards of Ozera volost',
    },
    result: {
      ru: `Только те, кто уже учтён: [Яков Нездемковский](${PersonId.Yakov}) и трое Сирооких. В РГВИА, ящик 2416-Н, сверена целиком карточка Якова от 4 октября 1915 года, файл 00002147.jpg.`,
      en: `Only those already recorded: [Yakov Nezdemkovskiy](${PersonId.Yakov}) and three of the Serooki family. The complete hospital card dated 4 October 1915 was checked against RGVIA box 2416-N, image 00002147.jpg.`,
    },
    left: {
      ru: 'Другие волости. Примерно в 600 карточках село не указано',
      en: 'Other volosts. About 600 cards do not name the village',
    },
    link: 'https://gwar.mil.ru',
    date: '2026-12-30',
  },
  {
    where: {
      ru: '«Память народа»',
      en: 'Memory of the People database',
    },
    what: {
      ru: 'Написания Нездемковский, Нездымковский, Нездамковский, Нездимковский и Нездийковский',
      en: 'The spellings Nezdemkovskiy, Nezdymkovski, Nezdamkovski, Nezdimkovski and Nezdiykovski',
    },
    result: {
      ru: `Кроме уже учтённых документов [Василия](${PersonId.Vasily}), нашёлся «Нездымковский» 1925 года рождения без имени. Он выбыл 2 мая 1945 года из того же 235-го запасного полка. Нашёлся и офицер связи [Виктор Яковлевич Нездийковский](${PersonId.ViktorYakovlevich}), уроженец Солошина 1919 года рождения. [Наталья Яковлева](${PersonId.NatalyaYakovleva}) узнала в нём брата отца. Прочитаны письмо 1950 года и приказ об исключении из списков, родители в них не названы. Остальные в выдаче носят другие фамилии: Нездымовский, Недамковский.`,
      en: `Besides the documents of [Vasily](${PersonId.Vasily}) already recorded, there is a “Нездымковский” (Nezdymkovski) born in 1925, with no first name. He left the same 235th Reserve Regiment on 2 May 1945. The signals officer [Viktor Yakovlevich Nezdiykovski](${PersonId.ViktorYakovlevich}), born in Soloshyne in 1919, was also found. [Natalya Yakovleva](${PersonId.NatalyaYakovleva}) recognised him as her father’s brother. A letter of 1950 and the order striking him off the rolls were read, and neither names his parents. The others in the results have different surnames: Nezdymovski, Nedamkovski.`,
    },
    left: {
      ru: 'Другие листы дела 9, где могло быть записано имя. Учётно-послужные карточки Виктора: на сайте их снимков нет, они хранятся в ЦАМО',
      en: 'The other pages of file 9, which may give his first name. Viktor’s service record cards: the website has no images of them, they are held at TsAMO',
    },
    link: 'https://pamyat-naroda.ru/heroes/?last_name=Нездымковский',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Электронный каталог Полтавского архива',
      en: 'Online catalogue of the Poltava archives',
    },
    what: {
      ru: 'Нездемковские',
      en: 'The Nezdemkovskiy family',
    },
    result: {
      ru: 'Не нашлись. Поиск идёт по заголовкам дел, а не по именам внутри',
      en: 'Not found. The search covers file titles, not the names inside',
    },
    link: 'https://e-resource.poltava.archives.gov.ua',
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Списки угнанных в Германию и вернувшихся, Полтавский архив, ф. Р-3891',
      en: 'Lists of people deported to Germany and of those who returned, Poltava archives, fond R-3891',
    },
    what: {
      ru: 'Нездемковские и Сероокие, Кишеньковский район',
      en: 'The Nezdemkovskiy and Serooki families, Kyshenky district',
    },
    result: {
      ru: 'Списки есть в описи, сканов не видно',
      en: 'The lists are in the inventory, but no scans were seen',
    },
    left: {
      ru: 'Сами списки не читали',
      en: 'The lists themselves have not been read',
    },
    link: 'https://e-resource.poltava.archives.gov.ua/inventories/5296/',
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Книги Солошинского сельсовета 1943–1959, Полтавский архив, ф. Р-5237',
      en: 'Books of the Soloshyne village council, 1943–1959, Poltava archives, fond R-5237',
    },
    what: {
      ru: 'Нездемковские и Сероокие',
      en: 'The Nezdemkovskiy and Serooki families',
    },
    result: {
      ru: 'Книги есть в описи',
      en: 'The books are in the inventory',
    },
    left: {
      ru: 'Сами книги не читали',
      en: 'The books themselves have not been read',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Страница о приходе на histpol.pl.ua',
      en: 'A page about the parish on histpol.pl.ua',
    },
    what: {
      ru: 'Сведения о приходе Солошина',
      en: 'Information about the parish of Soloshyne',
    },
    result: {
      ru: 'Сначала страница открылась пустой, потом браузер не пустил на сайт из-за недействительного сертификата',
      en: 'The page first came up empty, then the browser blocked the website because of an invalid certificate',
    },
    left: {
      ru: 'Открыть её, когда сайт обновит сертификат',
      en: 'Open it once the website renews its certificate',
    },
    date: '2026-12-30',
  },
  {
    where: { ru: 'Книги Верблюжки 1889–1916', en: 'Verbliuzhka registers, 1889–1916' },
    what: {
      ru: `Рождение [Павла](${PersonId.Pavel}), другие дети [Родиона](${PersonId.Rodion}) и [Павла](${PersonId.Pavel})`,
      en: `Birth of [Pavel](${PersonId.Pavel}), other children of [Rodion](${PersonId.Rodion}) and [Pavel](${PersonId.Pavel})`,
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Часть книг прочитана не полностью. Книг за 1865–1888, 1911, 1915 и 1917 годы в сети не нашлось',
      en: 'Some of the registers have not been read in full. None for 1865–1888, 1911, 1915 and 1917 were found online',
    },
  },
  {
    where: { ru: 'Книги Верблюжки 1780–1835', en: 'Verbliuzhka registers, 1780–1835' },
    what: {
      ru: `Смерть [Гаврилы](${PersonId.Gavrilo}), рождение [Феодосии](${PersonId.Feodosia})`,
      en: `Death of [Gavrilo](${PersonId.Gavrilo}), birth of [Feodosia](${PersonId.Feodosia})`,
    },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Несколько выцветших страниц. Книги сохранились за часть лет',
      en: 'Several faded pages. The registers survive for only some of the years',
    },
  },
  {
    where: {
      ru: 'Перечень метрических книг Кобелякского района на genealogia.com.ua',
      en: 'List of the registers of Kobeliaky district on genealogia.com.ua',
    },
    what: {
      ru: `Книги Солошина с рождением [Виктора Нездийковского](${PersonId.ViktorYakovlevich}) в 1919 году`,
      en: `Soloshyne registers covering the birth of [Viktor Nezdiykovski](${PersonId.ViktorYakovlevich}) in 1919`,
    },
    result: {
      ru: 'Книг Солошина старше 1935 года в перечне нет, есть 27 дел за 1935–1950 годы',
      en: 'The list has no Soloshyne registers earlier than 1935, only 27 files for 1935–1950',
    },
    link: 'https://genealogia.com.ua/metrychni-knyhy/poltavska-oblast/kobeliatskyi-raion/',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Метрики Солошина, Озёр и Григоро-Бригадировки',
      en: 'Parish registers of Soloshyne, Ozera and Hryhoro-Bryhadyrivka',
    },
    what: {
      ru: `Рождения [Якова](${PersonId.Yakov}), [Натальи Васильевны](${PersonId.Natalya}) и [Василия](${PersonId.Vasily})`,
      en: `Births of [Yakov](${PersonId.Yakov}), [Natalya Vasilievna](${PersonId.Natalya}) and [Vasily](${PersonId.Vasily})`,
    },
    result: { ru: 'Церковных книг в сети нет', en: 'There are no church registers online' },
    left: {
      ru: 'Вернуться, если появятся сканы',
      en: 'Return if scans appear',
    },
  },
  {
    where: { ru: 'Акты об ущербе 1944 года, 20 сельсоветов', en: 'War damage reports of 1944, 20 village councils' },
    what: { ru: 'Дворы Нездемковских', en: 'Nezdemkovskiy households' },
    result: {
      ru: 'Среди хозяев их нет. Солошино прочитали дважды',
      en: 'They are not among the householders. The Soloshyne reports were read twice',
    },
  },
  {
    where: {
      ru: 'Списки лишённых прав и протоколы 1920–1930',
      en: 'Minutes and lists of people deprived of voting rights, 1920–1930',
    },
    what: { ru: 'Нездемковские', en: 'The Nezdemkovskiy family' },
    result: { ru: 'Не нашлись', en: 'Not found' },
    left: {
      ru: 'Протоколы, которые проверило только машинное распознавание',
      en: 'The minutes checked only by machine text recognition',
    },
  },
  {
    where: {
      ru: 'Арользен и дрезденская база пленных',
      en: 'The Arolsen Archives and the Dresden prisoner-of-war database',
    },
    what: { ru: `[Василий Яковлевич](${PersonId.Vasily})`, en: `[Vasily Yakovlevich](${PersonId.Vasily})` },
    result: {
      ru: 'Проверили почти 99 тысяч записей, его там нет',
      en: 'Almost 99,000 records were checked, and he is not among them',
    },
    left: {
      ru: 'В сеть выложена только часть архива',
      en: 'Only part of the archive is available online',
    },
  },
  {
    where: { ru: 'Книга памяти жертв голодомора', en: 'Holodomor Victims Memorial Book' },
    what: { ru: 'Солошино и Григоро-Бригадировка', en: 'Soloshyne and Hryhoro-Bryhadyrivka' },
    result: { ru: 'Сайты с книгой были недоступны', en: 'The websites hosting the book were unavailable' },
    left: {
      ru: 'Весь поиск',
      en: 'The whole search',
    },
  },
  {
    where: {
      ru: 'Омские книги памяти: репрессированные и фронтовики, 32 района и город',
      en: 'Omsk memorial books: victims of repression and soldiers, 32 districts and the city',
    },
    what: {
      ru: `[Александр Павлович Яковлев](${PersonId.AleksandrPavlovich})`,
      en: `[Aleksandr Pavlovich Yakovlev](${PersonId.AleksandrPavlovich})`,
    },
    result: { ru: 'Не нашёлся, искали по тексту', en: 'Not found, only the text was searched' },
    left: {
      ru: 'Книги составлены не полностью',
      en: 'The books are incomplete',
    },
  },
  {
    where: {
      ru: '«Память народа»',
      en: 'Memory of the People database',
    },
    what: {
      ru: `[Степан Есин](${OutsiderId.StepanEsin}), отец [Валентины Степановны](${PersonId.Valentina}), все 7 страниц выдачи`,
      en: `[Stepan Esin](${OutsiderId.StepanEsin}), father of [Valentina Stepanovna](${PersonId.Valentina}), all 7 pages of results`,
    },
    result: {
      ru: 'Надёжного кандидата нет, уроженцев Украины среди записей с местом рождения нет',
      en: 'No reliable candidate, and nobody born in Ukraine among the entries that give a birthplace',
    },
    left: {
      ru: 'Карточки не открывали. Искать «Єсін» нельзя: сайт отбрасывает украинские буквы',
      en: 'The cards were not opened. The Ukrainian spelling “Єсін” cannot be searched: the website drops Ukrainian letters',
    },
    link: 'https://pamyat-naroda.ru/heroes/?last_name=Есин&first_name=Степан',
    date: '2026-12-30',
  },
  {
    where: {
      ru: '«Память народа»',
      en: 'Memory of the People database',
    },
    what: {
      ru: `[Клавдия Павловна](${PersonId.Klavdia}), фамилии Скриница, Скрыница и Нездемковская`,
      en: `[Klavdia Pavlovna](${PersonId.Klavdia}), under the surnames Skrynytsia (two Russian spellings) and Nezdemkovskaya`,
    },
    result: {
      ru: `Записей нет. Клавдия Васильевна Нездийковская из письма 1950 года — жена [Виктора Нездийковского](${PersonId.ViktorYakovlevich}), это другой человек`,
      en: `No entries. Klavdia Vasilievna Nezdiykovskaya in the letter of 1950 is the wife of [Viktor Nezdiykovski](${PersonId.ViktorYakovlevich}), a different person`,
    },
    link: 'https://pamyat-naroda.ru/heroes/?last_name=Скриница&first_name=Клавдия',
    date: '2026-12-30',
  },
  {
    where: {
      ru: '«Память народа»',
      en: 'Memory of the People database',
    },
    what: {
      ru: `Возможные братья [Валентины Степановны](${PersonId.Valentina}): Есины Степановичи, призванные в Казахстане или родившиеся в Казахстане и на Украине`,
      en: `Possible brothers of [Valentina Stepanovna](${PersonId.Valentina}): Esins with the patronymic Stepanovich, called up in Kazakhstan or born in Kazakhstan or Ukraine`,
    },
    result: {
      ru: 'Подходящих нет. Из Алматинской области не призван ни один. Владимир Степанович, 1920 года рождения, с хутора Солнцева в Днепропетровской области, не подходит: его мать жила в Донбассе',
      en: 'No match. None was called up in Almaty region. Vladimir Stepanovich, born in 1920 at the Solntsev khutor in Dnipropetrovsk region, does not fit: his mother lived in the Donbas',
    },
    left: {
      ru: 'Записи, где место рождения или призыва не указано',
      en: 'Entries that give no place of birth or call-up',
    },
    link: 'https://pamyat-naroda.ru/heroes/?last_name=Есин&middle_name=Степанович',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Открытый список',
      en: 'The Open List of victims of repression',
    },
    what: {
      ru: `[Степан Есин](${OutsiderId.StepanEsin}), заголовки всех 275 статей на «Есин» и «Есина»`,
      en: `[Stepan Esin](${OutsiderId.StepanEsin}), the titles of all 275 articles for “Esin” and “Esina”`,
    },
    result: {
      ru: 'В заголовках один Степан: Степан Григорьевич, 1906 года рождения. Среди первых 100 записей, прочитанных раньше, был Степан из Рязанской области. Связи не видно',
      en: 'The titles include one Stepan: Stepan Grigorievich, born in 1906. The first 100 entries, read earlier, included a Stepan from Ryazan region. No visible connection',
    },
    left: {
      ru: 'Сами статьи: сайт временно ограничил чтение. В них могут быть Есины, высланные в Казахстан',
      en: 'The articles themselves: the website has temporarily limited reading. They may include Esins exiled to Kazakhstan',
    },
    link: 'https://ru.openlist.wiki',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Могилы на Pomnim.kz',
      en: 'Graves on Pomnim.kz',
    },
    what: {
      ru: `[Николай Александрович Яковлев](${PersonId.Nikolai}), Алматы`,
      en: `[Nikolai Aleksandrovich Yakovlev](${PersonId.Nikolai}), Almaty`,
    },
    result: {
      ru: 'Среди 13 просмотренных захоронений могилы нет. На сайте их всего 15',
      en: 'No grave among the 13 burials viewed. The site has only 15',
    },
    left: {
      ru: 'Вернуться, если база вырастет',
      en: 'Return if the database grows',
    },
    link: 'https://pomnim.kz/search',
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Кладбища Алматы на Orynai',
      en: 'Almaty cemeteries on Orynai',
    },
    what: {
      ru: `[Николай Александрович Яковлев](${PersonId.Nikolai})`,
      en: `[Nikolai Aleksandrovich Yakovlev](${PersonId.Nikolai})`,
    },
    result: {
      ru: 'Поиска по имени не нашли, есть только форма заявки',
      en: 'No search by name was found, only a request form',
    },
    left: {
      ru: 'Заявку не отправляли',
      en: 'No request has been sent',
    },
    link: 'https://orynai.kz/search',
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'FamilySearch, указатель метрик, все страны',
      en: 'FamilySearch, index of parish registers, all countries',
    },
    what: {
      ru: `Рождение [Александра Павловича Яковлева](${PersonId.AleksandrPavlovich}) в 1899 году и [Варвары Сергеевны Мельниковой](${PersonId.Varvara}) в 1900 году, начало первой страницы выдачи`,
      en: `The births of [Aleksandr Pavlovich Yakovlev](${PersonId.AleksandrPavlovich}) in 1899 and [Varvara Sergeevna Melnikova](${PersonId.Varvara}) in 1900, the top of the first page of results`,
    },
    result: {
      ru: 'Записей с этими датами нет. Тёзки 1899 года родились в Тверской губернии в другие дни',
      en: 'No entries with these dates. The namesakes of 1899 were born in Tver province on other days',
    },
    left: {
      ru: 'Остальная выдача и книги без указателя. Искать надёжнее, когда станет известна губерния',
      en: 'The rest of the results and the registers that are not indexed. The search will be more reliable once the province is known',
    },
    link: 'https://www.familysearch.org/en/search/record/results?q.givenName=Александр&q.surname=Яковлев&q.fatherGivenName=Павел&q.birthLikeDate.from=1899&q.birthLikeDate.to=1899',
    date: '2026-12-29',
  },
  {
    where: {
      ru: `ДАОО, ф. 37, оп. 3, д. 59. Метрики Верблюжки за 1796 год`,
      en: `Odesa State Archives, fond 37, opis 3, file 59. Verbliuzhka registers for 1796`,
    },
    what: {
      ru: `Крещение Евдокии, дочери Гаврилы и Марии`,
      en: `Baptism of Evdokia, daughter of Gavrilo and Maria`,
    },
    result: {
      ru: `Запись № 12 от 31 января найдена на л. 286 об., слева внизу на странице 297 PDF. Для поиска сопоставлены изображения 279–300.`,
      en: `Entry no. 12 dated 31 January is at the lower left of PDF page 297, folio 286v. Images 279–300 were compared to locate it.`,
    },
    left: {
      ru: `Другие записи не разбирались. Кадр 298 на плёнке FamilySearch 005683338 отдельно не проверялся.`,
      en: `Other entries were not transcribed. Frame 298 of FamilySearch film 005683338 was not checked separately.`,
    },
    link: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/%D0%94%D0%90%D0%9E%D0%9E_37-3-59._1796._%D0%9C%D0%B5%D1%82%D1%80%D0%B8%D1%87%D0%BD%D1%96_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B8_%D0%BF%D1%80%D0%B0%D0%B2%D0%BE%D1%81%D0%BB%D0%B0%D0%B2%D0%BD%D0%B8%D1%85_%D1%86%D0%B5%D1%80%D0%BA%D0%BE%D0%B2_%D0%84%D0%BB%D0%B8%D1%81%D0%B0%D0%B2%D0%B5%D1%82%D0%B3%D1%80%D0%B0%D0%B4%D1%81%D1%8C%D0%BA%D0%BE%D0%B3%D0%BE_%D0%BF%D0%BE%D0%B2%D1%96%D1%82%D1%83.pdf#page=297',
    date: '2026-12-30',
  },
  {
    where: {
      ru: `ОБД «Мемориал», ЦАМО, ф. 58, оп. 977520, д. 677`,
      en: `OBD Memorial, TsAMO, fond 58, opis 977520, file 677`,
    },
    what: {
      ru: `Григорий Васильевич Сероокий в уточнении потерь по Кривому Рогу`,
      en: `Grigory Vasilyevich Serooki in the supplementary Kryvyi Rih casualty report`,
    },
    result: {
      ru: `Строка № 75 сверена со снимком 370, запись 64252401.`,
      en: `Row no. 75 was checked against image 370, record 64252401.`,
    },
    left: {
      ru: `Другие строки донесения не разбирались.`,
      en: `Other entries in the report were not transcribed.`,
    },
    link: 'https://obd-memorial.ru/html/info.htm?id=64252401',
    date: '2026-12-30',
  },
  {
    where: {
      ru: `«Подвиг народа», ЦАМО, ф. 122, оп. 485181, д. 4`,
      en: `Podvig Naroda, TsAMO, fond 122, opis 485181, file 4`,
    },
    what: {
      ru: `Василий Яковлевич Нездамковский, медаль «За победу над Германией»`,
      en: `Vasily Yakovlevich Nezdamkovsky, Medal for Victory over Germany`,
    },
    result: {
      ru: `В акте № 276 от 20 мая 1946 года сверена строка № 100, снимок 256. Написание фамилии подтверждено, тождество с Василием из дерева остаётся предположением.`,
      en: `Row no. 100 was verified on image 256 of act no. 276 dated 20 May 1946. The surname spelling is confirmed. Identification with Vasily in the tree remains tentative.`,
    },
    left: {
      ru: `Другие строки акта не разбирались.`,
      en: `Other entries in the act were not transcribed.`,
    },
    link: 'https://podvignaroda.ru/#id=1535052742&tab=navDetailManAward',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Национальный банк репрессированных Украины',
      en: 'National Bank of the Repressed, Ukraine',
    },
    what: {
      ru: `[Степан Есин](${OutsiderId.StepanEsin}), Нездемковские, Сероокие и Скриницы. Написания «Єсін», «Єсіна», «Нездемковський», «Нездимковський», «Сероокий», «Сіроокий», «Скриниця»`,
      en: `[Stepan Esin](${OutsiderId.StepanEsin}), the Nezdemkovskiy, Serooki and Skrynytsia families, in Ukrainian spellings`,
    },
    result: {
      ru: 'Пять записей на «Єсін». Среди них Степан Захарович, 1896 года рождения, из Богдановки в Днепропетровской области. В 1937 году он жил в Донбассе и получил 10 лет лагерей, так что в казахстанскую ссылку не попадает. Семья в карточке не указана. Нездемковских, Серооких и Скриниц нет, единственный Сіроокий из Винницкой области',
      en: 'Five entries for “Єсін”. One is Stepan Zakharovich, born in 1896, from Bohdanivka in Dnipropetrovsk region. In 1937 he was living in the Donbas and was sentenced to 10 years in the camps, which does not fit exile in Kazakhstan. The card says nothing about his family. There are no Nezdemkovskiy, Serooki or Skrynytsia entries, and the only “Сіроокий” is from Vinnytsia region',
    },
    left: {
      ru: 'База неполная. Родство с Есиными из Богдановки не проверено',
      en: 'The database is incomplete. A link to the Esins of Bohdanivka has not been checked',
    },
    link: 'https://www.reabit.org.ua/nbr/?ID=228359',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'FamilySearch, указатель и поиск по тексту',
      en: 'FamilySearch, index and full-text search',
    },
    what: {
      ru: 'Нездемковские, Нездийковские, Сероокие и Есины из Богдановки',
      en: 'The Nezdemkovskiy, Nezdiykovski and Serooki families, and the Esins of Bohdanivka',
    },
    result: {
      ru: 'Нездемковских и Нездийковских нет. На «Сероокий» и «Сероокая» 50 записей: Минская, Николаевская, Черниговская, Харьковская, Донецкая, Запорожская и Одесская области. Наших среди них не видно. Есины с пометкой «Богдановка» только из Томской и Олонецкой губерний',
      en: 'No Nezdemkovskiy or Nezdiykovski entries. There are 50 for Serooki, from the Minsk, Mykolaiv, Chernihiv, Kharkiv, Donetsk, Zaporizhzhia and Odesa regions, with none recognisable as ours. The Esins found with “Bohdanivka” are only from Tomsk and Olonets provinces',
    },
    left: {
      ru: 'Написания Нездымковский и Нездамковский, книги без указателя',
      en: 'The spellings Nezdymkovski and Nezdamkovski, and registers that are not indexed',
    },
    link: 'https://www.familysearch.org/en/search/record/results?q.surname=Сероокий&q.surname.exact=on',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Поисковые системы',
      en: 'Web search engines',
    },
    what: {
      ru: `Ссылка семьи [Степана Есина](${OutsiderId.StepanEsin}), [Яков](${PersonId.Yakov}) и [Наталья](${PersonId.Natalya}) в Кривом Роге, [Василий](${PersonId.Vasily}) в Пахтаарале и Сарыагаше, Нездийковские в Солошине`,
      en: `The exile of [Stepan Esin](${OutsiderId.StepanEsin})’s family, [Yakov](${PersonId.Yakov}) and [Natalya](${PersonId.Natalya}) in Kryvyi Rih, [Vasily](${PersonId.Vasily}) in Pakhtaaral and Saryagash, the Nezdiykovski family in Soloshyne`,
    },
    result: {
      ru: 'Упоминаний о них нет',
      en: 'No mention of them',
    },
    date: '2026-12-30',
  },
]
