import type { Both } from '../../i18n'
import type { DoubtData, TodoData } from '../../tree/types'
import { OutsiderId, PersonId, SourceId, type Ids } from './ids'

export const questions: Both[] = [
  {
    ru: `Какие год и место рождения указаны в документах [Леонида Емельяновича](${PersonId.Leonid})? Известно ли в семье, что его отец служил связистом и дошёл до Берлина?`,
    en: `What year and place of birth do [Leonid Emelyanovich](${PersonId.Leonid})’s documents give? Does the family know that his father was a telephone operator who reached Berlin?`,
  },
  {
    ru: `Когда и где родилась [Тамара Константиновна](${PersonId.Tamara})? Звали ли её мать [Агриппиной Авдеевой](${PersonId.Agrippina})?`,
    en: `When and where was [Tamara Konstantinovna](${PersonId.Tamara}) born? Was her mother’s name [Agrippina Avdeeva](${PersonId.Agrippina})?`,
  },
  {
    ru: 'Известна ли в семье фамилия Кавалеридзе или рассказ о переезде предков из Курской губернии?',
    en: 'Does the family know the surname Kavaleridze, or a story of ancestors who moved from Kursk province?',
  },
  {
    ru: `Известны ли в семье братья и сёстры [Тамары](${PersonId.Tamara}): [Екатерина](${PersonId.Ekaterina1909}), [Надежда](${PersonId.Nadezhda}), [Мария](${PersonId.Maria1912}), [Александр](${PersonId.Aleksandr}), [Николай](${PersonId.Nikolay1915}) и Василий?`,
    en: `Does the family know of [Tamara](${PersonId.Tamara})’s brothers and sisters: [Ekaterina](${PersonId.Ekaterina1909}), [Nadezhda](${PersonId.Nadezhda}), [Maria](${PersonId.Maria1912}), [Aleksandr](${PersonId.Aleksandr}), [Nikolay](${PersonId.Nikolay1915}) and Vasily?`,
  },
  {
    ru: `Когда родились [Фёдор](${PersonId.FyodorZaryankin}) и [Евгений](${PersonId.EvgenyZaryankin}) Зарянкины? Какими были отчество и девичья фамилия [Софьи](${PersonId.SofyaZaryankina})? Сохранились ли фотографии могил в деревне Бель?`,
    en: `When were [Fyodor](${PersonId.FyodorZaryankin}) and [Evgeny](${PersonId.EvgenyZaryankin}) Zaryankin born? What were [Sofya](${PersonId.SofyaZaryankina})’s patronymic and maiden name? Are there any photographs of the graves in the village of Bel?`,
  },
  {
    ru: `Как звали брата [Марии Живжир](${PersonId.Maria}), который уехал в Петербург? Не [Алексей](${OutsiderId.AlekseyZhivzhir}) ли это или двоюродный брат [Михаил](${PersonId.MikhailZhivzhir}) из Ленинграда? Какой была девичья фамилия их матери, [Евдокии Ивановны](${PersonId.Evdokia})? Помнит ли семья, что дядя [Трофим](${PersonId.TrofimZhivzhir}) из Краснодара воевал и как звали его детей?`,
    en: `What was the name of [Maria Zhivzhir](${PersonId.Maria})’s brother who moved to St Petersburg? Could he be [Aleksey](${OutsiderId.AlekseyZhivzhir}), or the cousin [Mikhail](${PersonId.MikhailZhivzhir}) of Leningrad? What was the maiden name of their mother, [Evdokia Ivanovna](${PersonId.Evdokia})? Does the family remember uncle [Trofim](${PersonId.TrofimZhivzhir}) of Krasnodar serving in the war, and the names of his children?`,
  },
  {
    ru: `Какими были фамилия, отчество, год и место рождения [Дмитрия](${PersonId.DmitryLebedev}), отца [Елены](${PersonId.Elena}) и [Валентины](${PersonId.Valentina})? Был ли он женат на [Марии](${PersonId.Maria}) и когда она рассталась с [Михаилом Лебедевым](${PersonId.MikhailLebedev})? Ответ может быть в свидетельстве о рождении дочери.`,
    en: `What were the surname, patronymic, year and place of birth of [Dmitry](${PersonId.DmitryLebedev}), the father of [Elena](${PersonId.Elena}) and [Valentina](${PersonId.Valentina})? Was he married to [Maria](${PersonId.Maria}), and when did she part from [Mikhail Lebedev](${PersonId.MikhailLebedev})? A daughter’s birth certificate may give the answer.`,
  },
  {
    ru: `Звали ли Софьей и [жену](${PersonId.SofyaZaryankina}), и [сестру](${PersonId.SofyaArsentyevna}) [Евгения Зарянкина](${PersonId.EvgenyZaryankin}), или имя одной из них другое? Помнит ли семья фамилию Бареева, которую [Лидия](${PersonId.LidiaZaryankina}), вероятно, носила в Риге, и как звали её мужа и детей?`,
    en: `Were both the [wife](${PersonId.SofyaZaryankina}) and the [sister](${PersonId.SofyaArsentyevna}) of [Evgeny Zaryankin](${PersonId.EvgenyZaryankin}) called Sofya, or did one of them have another name? Does the family remember the surname Bareeva, which [Lidia](${PersonId.LidiaZaryankina}) probably had in Riga, and the names of her husband and children?`,
  },
  {
    ru: `Когда родилась и где похоронена [Прасковья Миланченко](${PersonId.Praskovya})? В каком храме она служила? Правильно ли записана фамилия Миланченко?`,
    en: `When was [Praskovya Milanchenko](${PersonId.Praskovya}) born and where is she buried? In which church did she serve? Is the surname Milanchenko written correctly?`,
  },
  {
    ru: `Чем занималась [Мария Ефремовна](${PersonId.Maria}) во время войны? Сохранились ли документы или награды?`,
    en: `What did [Maria Efremovna](${PersonId.Maria}) do during the war? Have any documents or awards survived?`,
  },
  {
    ru: `Какими были отчество, год и место рождения [Егора Тодорова](${PersonId.Egor})? Приехал он из самой Болгарии или из болгарских сёл Украины, Бессарабии или Крыма?`,
    en: `What were [Egor Todorov](${PersonId.Egor})’s patronymic, year and place of birth? Did he come from Bulgaria itself or from the Bulgarian villages of Ukraine, Bessarabia or Crimea?`,
  },
  {
    ru: `Какими были девичья фамилия и отчество [Натальи Тодоровой](${PersonId.NatalyaTodorova})? Родственники в Кривом Роге были с её стороны или со стороны [Егора](${PersonId.Egor}), и какие у них фамилии?`,
    en: `What were [Natalya Todorova](${PersonId.NatalyaTodorova})’s maiden name and patronymic? Were the relatives in Krivoy Rog on her side or on [Egor](${PersonId.Egor})’s, and what were their surnames?`,
  },
  {
    ru: 'Сохранилась ли газетная статья о Шипко, руководителе колхоза в районе Щёлкино? В каком году она вышла?',
    en: 'Has the newspaper article about a Shipko who headed a collective farm near Shcholkino survived? In which year was it published?',
  },
]

export const todos: TodoData[] = [
  {
    title: { ru: 'Зональный государственный архив в Орше', en: 'Zonal State Archives in Orsha' },
    text: {
      ru: `Похозяйственные книги Бельского сельсовета за 1944–1960 годы, фонд 763. В них семьи записаны по дворам, с годами рождения. Там могут быть [Евфимия](${PersonId.EvfimiaZaryankina}), [Евгений](${PersonId.EvgenyZaryankin}) и [Фёдор Зарянкин](${PersonId.FyodorZaryankin}).`,
      en: `Household books of the Bel village council for 1944–1960, fond 763. They list families by household with years of birth, and may include [Evfimia](${PersonId.EvfimiaZaryankina}), [Evgeny](${PersonId.EvgenyZaryankin}) and [Fyodor Zaryankin](${PersonId.FyodorZaryankin}).`,
    },
    link: { href: 'https://fk.archives.gov.by/fond/15460/', label: { ru: 'Фонд 763:', en: 'Fond 763:' } },
  },
  {
    title: { ru: 'Метрические книги Хоминской церкви', en: 'Parish registers of the Khomino church' },
    text: {
      ru: `Сами страницы о семье [Ипатия](${PersonId.IpatZaryankin}) за 1886–1915 годы лежат в архиве Яндекса, для просмотра нужен вход в аккаунт. На них есть имя ребёнка 1886 года, точный день рождения [Тимофея](${PersonId.TimofeyZaryankin}) и имя его жены. Книг за 1894, 1895 и 1897 годы, где может быть рождение [Арсентия](${PersonId.ArsentyZaryankin}), нет ни в перечне Смоленского архива, ни в описях Национального исторического архива Беларуси. Зато в Минске есть более ранние книги прихода, фонд 2301, опись 2: браки за 1825–1860 годы (дело 178), рождения за 1849–1859 годы (дело 179) и книги 1875–1885 годов (дела 32–35, 147 и 148). В них нужно искать рождение и брак [Ипатия](${PersonId.IpatZaryankin}) и записи о [Порфирии](${PersonId.PorfiryZaryankin}). Снимков этих дел в сети не нашлось, читать их можно в архиве.`,
      en: `The pages about the family of [Ipaty](${PersonId.IpatZaryankin}) for 1886–1915 are in the Yandex archive, which requires an account to view them. They give the name of the child of 1886, the exact birthday of [Timofey](${PersonId.TimofeyZaryankin}) and his wife’s name. The registers for 1894, 1895 and 1897, which may hold the birth of [Arsenty](${PersonId.ArsentyZaryankin}), are neither in the list of the Smolensk archives nor in the inventories of the National Historical Archives of Belarus. Minsk does have earlier registers of the parish, fond 2301, opis 2: marriages for 1825–1860 (file 178), births for 1849–1859 (file 179) and the registers of 1875–1885 (files 32–35, 147 and 148). The birth and marriage of [Ipaty](${PersonId.IpatZaryankin}) and records of [Porfiry](${PersonId.PorfiryZaryankin}) should be looked for there. No images of these files were found online; they can be read at the archives.`,
    },
    link: {
      href: 'https://yandex.ru/archive/catalog/55fead46-3552-4cf3-89da-eb4b914704aa/794',
      label: { ru: 'Книга 1891 года:', en: 'Register of 1891:' },
    },
  },
  {
    title: { ru: 'Подворная перепись деревни Бель, 1925 год', en: 'Household census of the village of Bel, 1925' },
    text: {
      ru: `На странице Бели на Radzima.net одна из участниц пишет, что у неё есть копия переписи, и предлагает поделиться. Там может быть двор [Арсентия](${PersonId.ArsentyZaryankin}) и [Евфимии](${PersonId.EvfimiaZaryankina}) с детьми и их возрастом.`,
      en: `On the Radzima.net page of Bel a member writes that she has a copy of the census and offers to share it. It may list the household of [Arsenty](${PersonId.ArsentyZaryankin}) and [Evfimia](${PersonId.EvfimiaZaryankina}) with the ages of their children.`,
    },
    link: {
      href: 'https://www.radzima.net/ru/miejsce/bel_1.html',
      label: { ru: 'Страница деревни:', en: 'Village page:' },
    },
  },
  {
    title: { ru: 'Архивный отдел Ленинского района Крыма', en: 'Archives of the Leninsky district of Crimea' },
    text: {
      ru: `Сведения о Шипко, руководителе колхоза, и похозяйственные книги с семьёй [Емельяна](${PersonId.Emelyan}) и [Леонида](${PersonId.Leonid}).`,
      en: `Information about a Shipko who headed a collective farm, and household books with the family of [Emelyan](${PersonId.Emelyan}) and [Leonid](${PersonId.Leonid}).`,
    },
  },
  {
    title: { ru: 'Государственный архив Республики Крым', en: 'State Archives of the Republic of Crimea' },
    text: {
      ru: `Метрические книги села Петровское Феодосийского уезда за 1879 и 1880 годы, фонд 142. В них может быть запись о браке [Петра Авдеева](${PersonId.PyotrAvdeev}) с девичьей фамилией [Анны](${PersonId.AnnaAvdeeva}). На FamilySearch эти годы не найдены.`,
      en: `Parish registers of the village of Petrovskoye, Feodosia district, for 1879 and 1880, fond 142. They may hold the marriage record of [Pyotr Avdeev](${PersonId.PyotrAvdeev}) with [Anna](${PersonId.AnnaAvdeeva})’s maiden name. These years have not been found on FamilySearch.`,
    },
  },
  {
    title: { ru: 'Таврическая казённая палата', en: 'Taurida Treasury Chamber' },
    text: {
      ru: `Государственный архив Республики Крым, фонд 68. Казённые палаты вели ревизии и учёт купцов, поэтому здесь могут быть сведения об [Антоне Шентяпине](${PersonId.AntonShentyapin}): ревизские сказки Мелитополя за 1850 и 1858 годы и списки купцов. Фондов мелитопольской думы, ратуши и мещанской управы нет в перечнях ни крымского, ни запорожского архива.`,
      en: `State Archives of the Republic of Crimea, fond 68. Treasury chambers kept the tax censuses and the registers of merchants, so it may hold information about [Anton Shentyapin](${PersonId.AntonShentyapin}): the census lists of Melitopol for 1850 and 1858 and lists of merchants. Neither the Crimean nor the Zaporizhzhia archives list a fond of the Melitopol town council or of its board of townsmen.`,
    },
  },
  {
    title: { ru: 'Государственный архив Запорожской области', en: 'State Archives of Zaporizhzhia Region' },
    text: {
      ru: `Фонд 262, мелитопольский уездный землемер, 1790–1905 годы: дела о городских участках. Фонды 241 и 246: метрические книги Мелитополя, где могут быть брак [Ермолая](${PersonId.Ermolay}) и смерть [Антона](${PersonId.AntonShentyapin}).`,
      en: `Fond 262, the Melitopol district land surveyor, 1790–1905: files on town plots. Fonds 241 and 246: parish registers of Melitopol, which may hold the marriage of [Ermolay](${PersonId.Ermolay}) and the death of [Anton](${PersonId.AntonShentyapin}).`,
    },
    link: {
      href: 'https://archivzp.gov.ua/?option=com_content&view=article&id=789',
      label: { ru: 'Описи:', en: 'Inventories:' },
    },
  },
  {
    title: { ru: 'ЗАГС', en: 'Civil registry' },
    text: {
      ru: `Записи о смерти [Тамары](${PersonId.Tamara}) (1994) и [Леонида](${PersonId.Leonid}) (около 2006, Смоленская область). В них обычно указаны год и место рождения.`,
      en: `Death records of [Tamara](${PersonId.Tamara}) (1994) and [Leonid](${PersonId.Leonid}) (around 2006, Smolensk region). They usually give the year and place of birth.`,
    },
  },
]

export const doubts: DoubtData<Ids>[] = [
  {
    title: { ru: 'Живжир, Живжирова или Живжиронко.', en: 'Zhivzhir, Zhivzhirova or Zhivzhironko.' },
    text: {
      ru: `Девичья фамилия [Марии](${PersonId.Maria}) записана в документах по-разному: в свидетельстве о рождении Живжиронко, в свидетельстве о браке Живжирова. В семье говорят Живжир. Год, место, имя и отчество указывают на одного человека. В метриках Бересняг, откуда родом её отец [Ефрем](${PersonId.Efrem}), стоит Живжир, реже Жевжир и Жавжир.`,
      en: `Documents record [Maria](${PersonId.Maria})’s maiden name differently: Zhivzhironko in the birth certificate and Zhivzhirova in the marriage certificate. The family says Zhivzhir. The year, place, first name and patronymic point to one person. The registers of Beresnyagi, the home village of her father [Efrem](${PersonId.Efrem}), have Zhivzhir and less often Zhevzhir and Zhavzhir.`,
    },
    sources: [SourceId.Birth1924Maria, SourceId.Marriage1946Maria, SourceId.Birth1889Efrem, SourceId.FamilyAccount],
  },
  {
    title: { ru: 'Сословие Шентябиных.', en: 'The estate of the Shentyabins.' },
    text: {
      ru: `По рассказам семьи, они были дворянами. В метриках [Ермолай](${PersonId.Ermolay}) записан купеческим сыном, затем мещанином, [Константин](${PersonId.Konstantin}) мещанином, его жена крестьянкой. В списке дворянских родов Таврической губернии фамилии нет.`,
      en: `According to family accounts, they were nobles. Parish registers record [Ermolay](${PersonId.Ermolay}) as a merchant’s son and then as a townsman, [Konstantin](${PersonId.Konstantin}) as a townsman and his wife as a peasant. The surname is absent from the list of noble families of Taurida province.`,
    },
    sources: [SourceId.Birth1873Anna, SourceId.Birth1881Konstantin, SourceId.Marriage1909, SourceId.NobleFamilies],
  },
  {
    title: { ru: 'Родство с Натальей Гончаровой.', en: 'Kinship with Natalia Goncharova.' },
    text: {
      ru: `По семейному преданию, Шентябины связаны с Евфросинией Ульрикой фон Липхарт, бабушкой жены Пушкина, через её дочь Жаннет. Подтверждения не найдено. Жаннет, Иоганна Вильгельмина фон Поссе, вышла замуж за генерала Фёдора Левиза. Взрослыми стали пятеро их детей, и среди известных супругов этих детей Шентябиных нет. Предание могло вырасти из совпадений: жену [Ермолая](${PersonId.Ermolay}) звали [Евфросинией](${PersonId.Evfrosinia}), а его сын [Георгий](${PersonId.GeorgyErmolaevich}) женился на Домнике Гончаровой. Это лишь догадка.`,
      en: `According to a family legend, the Shentyabins are connected with Euphrosyne Ulrike von Liphart, grandmother of Pushkin’s wife, through her daughter Jeannette. No confirmation has been found. Jeannette, Johanna Wilhelmine von Posse, married General Friedrich von Löwis of Menar. Five of their children reached adulthood, and there are no Shentyabins among the known spouses of these children. The legend may have grown out of coincidences: the wife of [Ermolay](${PersonId.Ermolay}) was called [Evfrosinia](${PersonId.Evfrosinia}), and his son [Georgy](${PersonId.GeorgyErmolaevich}) married Domnika Goncharova. This is only a guess.`,
    },
    sources: [SourceId.FamilyAccount, SourceId.LowisWikipedia, SourceId.LowisForum, SourceId.IndexShentyapin],
  },
  {
    title: { ru: 'Другие Шентяпины.', en: 'Other Shentyapins.' },
    text: {
      ru: `К Мелитополю были приписаны и мещане [Фёдор Петрович](${OutsiderId.FyodorPetrovich}) и [Артемий Андреевич](${OutsiderId.ArtemyAndreevich}) Шентябины. В Мелитопольском уезде жил государственный крестьянин [Илья Фёдорович](${OutsiderId.IlyaFyodorovich}), записанный в 1844 году Шиндяпиным, а в 1857 году Шинтяпиным. Фамилия редкая, но родство с купцом [Антоном](${PersonId.AntonShentyapin}) не установлено.`,
      en: `The townsmen [Fyodor Petrovich](${OutsiderId.FyodorPetrovich}) and [Artemy Andreevich](${OutsiderId.ArtemyAndreevich}) Shentyabin were registered in Melitopol too. A state peasant of Melitopol district, [Ilya Fyodorovich](${OutsiderId.IlyaFyodorovich}), was recorded as Shindyapin in 1844 and as Shintyapin in 1857. The surname is rare, but no kinship with the merchant [Anton](${PersonId.AntonShentyapin}) has been established.`,
    },
    sources: [
      SourceId.Birth1844Yakov,
      SourceId.Birth1857Agafia,
      SourceId.Birth1875Agrippina,
      SourceId.Marriage1877Artemy,
      SourceId.IndexShentyapinMelitopol,
    ],
  },
  {
    title: { ru: 'Другой Константин.', en: 'Another Konstantin.' },
    text: {
      ru: `Известен и [Константин Антонович Шинтябин](${OutsiderId.KonstantinAntonovich}), 1910 года рождения, из Джанкойского района. Он мог быть отцом [Тамары](${PersonId.Tamara}), если она родилась около 1930 года или позже. Ответит год её рождения.`,
      en: `There was also a [Konstantin Antonovich Shintyabin](${OutsiderId.KonstantinAntonovich}), born in 1910, of Dzhankoi district. He could be [Tamara](${PersonId.Tamara})’s father if she was born around 1930 or later. The year of her birth will settle this.`,
    },
    sources: [SourceId.KonstantinAntonovich],
  },
  {
    title: { ru: 'Два Петра Авдеевых.', en: 'Two men named Pyotr Avdeev.' },
    text: {
      ru: `В 1878 году [Пётр Иванович Авдеев](${OutsiderId.PyotrIvanovichAvdeev}) из той же Салынской волости, 18 лет, женился на Елене Черноморцевой, а в 1879 году у них родился сын. Дальше этой пары в указателе нет, а с 1881 года в нём появляются дети [Петра](${PersonId.PyotrAvdeev}) и [Анны](${PersonId.AnnaAvdeeva}). Это мог быть первый брак того же человека или его тёзка.`,
      en: `In 1878 a [Pyotr Ivanovich Avdeev](${OutsiderId.PyotrIvanovichAvdeev}) of the same Saly volost, aged 18, married Elena Chernomortseva, and in 1879 they had a son. The couple then disappears from the index, and from 1881 it lists the children of [Pyotr](${PersonId.PyotrAvdeev}) and [Anna](${PersonId.AnnaAvdeeva}). This could be an earlier marriage of the same man, or a namesake.`,
    },
    sources: [SourceId.Marriage1878Pyotr, SourceId.Birth1879Ioann, SourceId.Birth1881Lyubov],
  },
  {
    title: { ru: 'Откуда пришли Авдеевы.', en: 'Where the Avdeevs came from.' },
    text: {
      ru: `[Иван Евфимович Авдеев](${OutsiderId.IvanAvdeev}) из Салов в 1863 году записан переселенцем из Курской губернии. [Яков Еверистиевич](${OutsiderId.YakovAvdeev}) в 1871 году записан крестьянином Корочанского уезда той же губернии. Отчества у них разные. Родство обоих с [Петром](${PersonId.PyotrAvdeev}) предстоит доказать.`,
      en: `[Ivan Evfimovich Avdeev](${OutsiderId.IvanAvdeev}) of Saly was recorded in 1863 as a settler from Kursk province. [Yakov Everistievich](${OutsiderId.YakovAvdeev}) was recorded in 1871 as a peasant of Korocha district in the same province. Their patronymics differ. The kinship of both with [Pyotr](${PersonId.PyotrAvdeev}) has yet to be proved.`,
    },
    sources: [SourceId.Birth1863Lyubov, SourceId.Birth1878Konstantin, SourceId.Marriage1871Yakov],
  },
  {
    title: { ru: 'Скульптор Кавалеридзе.', en: 'The sculptor Kavaleridze.' },
    text: {
      ru: `[Иван Кавалеридзе](${OutsiderId.IvanKavaleridze}) родился в 1887 году на хуторе Ладанском, нынешней Новопетровке, и крещён в Перекоповке. [Корнилий](${PersonId.Kornily}) записан крестьянином Новопетровки Перекоповской волости. Фамилия и место совпадают, родство не проверено.`,
      en: `[Ivan Kavaleridze](${OutsiderId.IvanKavaleridze}) was born in 1887 in the hamlet of Ladansky, now Novopetrivka, and baptised in Perekopivka. [Kornily](${PersonId.Kornily}) was recorded as a peasant of Novopetrovka, Perekopovka volost. The surname and the place agree, but the kinship has not been checked.`,
    },
    sources: [SourceId.SculptorKavaleridze, SourceId.Birth1888Georgy],
  },
  {
    title: { ru: `Ранение [Емельяна](${PersonId.Emelyan}).`, en: `[Emelyan](${PersonId.Emelyan})’s wound.` },
    text: {
      ru: 'В приказе июля 1943 года сказано, что ранений он не имеет. В листе 1944 года он записан раненым, в листе 1945 года тяжело раненным в Крыму 16 января 1942 года.',
      en: 'The order of July 1943 says that he had no wounds. The recommendation of 1944 lists him as wounded, and that of 1945 as severely wounded in Crimea on 16 January 1942.',
    },
    sources: [SourceId.Order1943, SourceId.Award1944, SourceId.Award1945],
  },
  {
    title: { ru: 'Шипко или Шибко.', en: 'Shipko or Shibko.' },
    text: {
      ru: `В метриках фамилия написана «Шипка», а в записях о детях [Николая](${PersonId.Nikolay}) чаще «Шибка». В военных документах [Емельяна](${PersonId.Emelyan}) и [Андрея Федотовича](${PersonId.AndreyFedotovich}) стоит «Шибко». Имя, отчество, год рождения и район совпадают. Так же, «Шибко», в 1942 году записан, вероятно, и [Дмитрий](${PersonId.Dmitry}). По рассказам семьи, раньше фамилия встречалась и в этом виде.`,
      en: `Parish registers spell the surname “Шипка” (Shipka) and, in most records of [Nikolay](${PersonId.Nikolay})’s children, “Шибка” (Shibka). The military documents of [Emelyan](${PersonId.Emelyan}) and [Andrey Fedotovich](${PersonId.AndreyFedotovich}) have “Шибко” (Shibko). The first name, patronymic, year of birth and district agree. [Dmitry](${PersonId.Dmitry}) was probably recorded as Shibko too, in 1942. According to family accounts, the surname used to occur in this form as well.`,
    },
    sources: [
      SourceId.Birth1902Emelyan,
      SourceId.IndexShibka,
      SourceId.Award1945,
      SourceId.EmelyanRoadOfMemory,
      SourceId.DmitryCaptivity,
      SourceId.FamilyAccount,
    ],
  },
  {
    title: {
      ru: `Когда пропал [Фёдор Фёдорович](${PersonId.FyodorFyodorovich}).`,
      en: `When [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich}) went missing.`,
    },
    text: {
      ru: 'В Книге Памяти указан август 1941 года, в списке военкомата 27 августа, в донесении и офицерской карточке сентябрь, в базе офицеров 1 сентября. В Книге Памяти он лейтенант, в военных документах младший лейтенант.',
      en: 'The Book of Memory gives August 1941, the list of the military office 27 August, a loss report and the officer’s card September and the database of officers 1 September. The Book of Memory calls him a lieutenant, the military documents a junior lieutenant.',
    },
    sources: [SourceId.CrimeaMemoryBook, SourceId.FyodorLosses, SourceId.FyodorOfficerCard],
  },
  {
    title: {
      ru: `Где родился [Фёдор Фёдорович](${PersonId.FyodorFyodorovich}).`,
      en: `Where [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich}) was born.`,
    },
    text: {
      ru: 'В Книге Памяти указана деревня Каялы-Сарт, в офицерской карточке Элькуджиэли, нынешнее Пташкино. Обе в Маяк-Салынском районе. Метрика деревню не называет.',
      en: 'The Book of Memory gives the village of Kayaly-Sart, the officer’s card Elkudzhieli, now Ptashkino. Both are in Mayak-Salyn district. The parish record does not name the village.',
    },
    sources: [SourceId.CrimeaMemoryBook, SourceId.FyodorOfficerCard, SourceId.Birth1912Fyodor],
  },
  {
    title: { ru: 'Аким и Иван Шипко.', en: 'Akim and Ivan Shipko.' },
    text: {
      ru: `Аким Николаевич, 1918 года рождения, из Ленинского района мог быть сыном [Николая Константиновича](${PersonId.Nikolay}). [Иван Фёдорович](${OutsiderId.IvanFyodorovich}), 1921 года рождения, вероятно, был сыном [Фёдора Константиновича](${PersonId.Fyodor}): он из того же села, что и [Фёдор Фёдорович](${PersonId.FyodorFyodorovich}). Родителей обоих документы не называют, а записей о рождении в указателе нет. В Крыму жили и другие Шипко.`,
      en: `Akim Nikolaevich, born in 1918, of Leninsky district, could be a son of [Nikolay Konstantinovich](${PersonId.Nikolay}). [Ivan Fyodorovich](${OutsiderId.IvanFyodorovich}), born in 1921, was probably a son of [Fyodor Konstantinovich](${PersonId.Fyodor}): he came from the same village as [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich}). The documents do not name the parents of either man, and the index has no birth records. Other Shipko families lived in Crimea too.`,
    },
    sources: [
      SourceId.CrimeaMemoryBook,
      SourceId.AkimLosses,
      SourceId.IvanLosses,
      SourceId.IvanPortrait,
      SourceId.IndexShipka,
    ],
  },
]
