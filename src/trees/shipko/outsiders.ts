import type { OutsiderData } from '../../tree/types'
import { OutsiderId } from './ids'

// People who are named in the texts but have no place on the tree. The note says who they are.
export const outsiders: Record<OutsiderId, OutsiderData> = {
  [OutsiderId.KlavdiaShipka]: {
    name: { ru: 'Клавдия Николаевна Шипка', en: 'Klavdia Nikolaevna Shipka' },
    text: {
      ru: 'Дочь Николая Константиновича. Её матерью в записи названа Анастасия Михайловна.',
      en: 'Daughter of Nikolay Konstantinovich. The record names Anastasia Mikhailovna as her mother.',
    },
  },
  [OutsiderId.IvanFyodorovich]: {
    name: { ru: 'Иван Фёдорович Шипко', en: 'Ivan Fyodorovich Shipko' },
    text: {
      ru: '1921–2001, родом из Пташкина. Прошёл плен, с 1944 года снова в армии, шофёр. Вероятно, сын Фёдора Константиновича и младший брат Фёдора Фёдоровича. Документа о родителях нет.',
      en: '1921–2001, born in Ptashkino. Survived captivity, back in the army from 1944 as a driver. Probably a son of Fyodor Konstantinovich and a younger brother of Fyodor Fyodorovich. No document names his parents.',
    },
  },
  [OutsiderId.GrigoryFyodorovich]: {
    name: { ru: 'Григорий Фёдорович Шипка', en: 'Grigory Fyodorovich Shipka' },
    text: {
      ru: 'Сын Фёдора Константиновича, родился 4 апреля 1917 года. Возможно, это Григорий Фёдорович Шибко 1917 года рождения, раненный в 1944 году: он служил в 708-м полку и в июле был уволен по болезни.',
      en: 'Son of Fyodor Konstantinovich, born on 4 April 1917. He may be the Grigory Fyodorovich Shibko, born in 1917, who was wounded in 1944: he served in the 708th Regiment and was discharged for health reasons in July.',
    },
  },
  [OutsiderId.PyotrPopov]: {
    name: { ru: 'Пётр Попов', en: 'Pyotr Popov' },
    text: { ru: 'Муж Марии Ковалеридзе.', en: 'Husband of Maria Kovaleridze.' },
  },
  [OutsiderId.IvanAvdeev]: {
    name: { ru: 'Иван Евфимович Авдеев', en: 'Ivan Evfimovich Avdeev' },
    text: {
      ru: 'Житель села Салы, переселенец из Курской губернии. Возможно, отец Петра Авдеева.',
      en: 'A resident of the village of Saly, a settler from Kursk province. Possibly the father of Pyotr Avdeev.',
    },
  },
  [OutsiderId.YakovAvdeev]: {
    name: { ru: 'Яков Еверистиевич Авдеев', en: 'Yakov Everistievich Avdeev' },
    text: {
      ru: 'Крестьянин Корочанского уезда Курской губернии. Муж Ирины Соколовской. Родство с Иваном Авдеевым не доказано.',
      en: 'A peasant of Korocha district, Kursk province. Husband of Irina Sokolovskaya. Kinship with Ivan Avdeev is not proven.',
    },
  },
  [OutsiderId.PyotrIvanovichAvdeev]: {
    name: { ru: 'Пётр Иванович Авдеев', en: 'Pyotr Ivanovich Avdeev' },
    text: {
      ru: 'Муж Елены Черноморцевой. Либо это сам Пётр Авдеев в первом браке, либо его тёзка.',
      en: 'Husband of Elena Chernomortseva. Either this is Pyotr Avdeev himself in a first marriage or a namesake.',
    },
  },
  [OutsiderId.Trofim]: {
    name: { ru: 'Трофим', en: 'Trofim' },
    text: {
      ru: 'Дядя Марии Живжир, жил в Краснодаре. Брат её отца или матери, поэтому фамилия неизвестна.',
      en: 'An uncle of Maria Zhivzhir who lived in Krasnodar. He was a brother of either her father or her mother, so his surname is not known.',
    },
  },
  [OutsiderId.ArsenIpatovich]: {
    name: { ru: 'Арсен Ипатович Зарянкин', en: 'Arsen Ipatovich Zaryankin' },
    text: {
      ru: 'Родился в 1895 году, из деревни Бель. Пропал без вести в мае 1944 года. Возможно, это и есть Арсентий, отец Евгения Зарянкина.',
      en: 'Born in 1895, of the village of Bel. Went missing in May 1944. He may be Arsenty, the father of Evgeny Zaryankin.',
    },
  },
  [OutsiderId.AlekseyZhivzhir]: {
    name: { ru: 'Алексей Ефремович Живжир', en: 'Aleksey Efremovich Zhivzhir' },
    text: {
      ru: 'Родился в 1912 году в Гулькевичском районе. Возможно, старший брат Марии Живжир.',
      en: 'Born in 1912 in Gulkevichi district. Possibly the elder brother of Maria Zhivzhir.',
    },
  },
  [OutsiderId.TamaraTodorova]: {
    name: { ru: 'Тамара Тодорова', en: 'Tamara Todorova' },
    text: { ru: 'Двоюродная сестра Аллы Егоровны.', en: 'A cousin of Alla Egorovna.' },
  },
  [OutsiderId.KonstantinAntonovich]: {
    name: { ru: 'Константин Антонович Шинтябин', en: 'Konstantin Antonovich Shintyabin' },
    text: {
      ru: 'Родился в 1910 году, из Джанкойского района. Тёзка Константина Ермолаевича Шентябина.',
      en: 'Born in 1910, from Dzhankoi district. A namesake of Konstantin Ermolaevich Shentyabin.',
    },
  },
  [OutsiderId.FyodorPetrovich]: {
    name: { ru: 'Фёдор Петрович Шентябин', en: 'Fyodor Petrovich Shentyabin' },
    text: {
      ru: 'Мелитопольский мещанин. Родство с купцом Антоном Шентяпиным не установлено.',
      en: 'A townsman of Melitopol. No kinship with the merchant Anton Shentyapin has been established.',
    },
  },
  [OutsiderId.ArtemyAndreevich]: {
    name: { ru: 'Артемий Андреевич Шентябин', en: 'Artemy Andreevich Shentyabin' },
    text: {
      ru: 'Мелитопольский мещанин, женился в 1877 году. Родство с купцом Антоном Шентяпиным не установлено.',
      en: 'A townsman of Melitopol who married in 1877. No kinship with the merchant Anton Shentyapin has been established.',
    },
  },
  [OutsiderId.IlyaFyodorovich]: {
    name: { ru: 'Илья Фёдорович Шиндяпин', en: 'Ilya Fyodorovich Shindyapin' },
    text: {
      ru: 'Государственный крестьянин Мелитопольского уезда. Родство с купцом Антоном Шентяпиным не установлено.',
      en: 'A state peasant of Melitopol district. No kinship with the merchant Anton Shentyapin has been established.',
    },
  },
  [OutsiderId.IvanKavaleridze]: {
    name: { ru: 'Иван Петрович Кавалеридзе', en: 'Ivan Petrovich Kavaleridze' },
    text: {
      ru: 'Скульптор и режиссёр родом из Новопетровки. Родство с Корнилием Ковалеридзе не проверено.',
      en: 'A sculptor and film director born in Novopetrivka. Kinship with Kornily Kovaleridze has not been verified.',
    },
  },
}
