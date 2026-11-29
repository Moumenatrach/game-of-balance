export interface Source {
  id: string;
  short: string; // in-text citation
  apa: string; // APA 7 reference (plain text, italics marked with *)
  url: string;
  note?: string;
}

export const SOURCES: Record<string, Source> = {
  who: {
    id: 'who',
    short: 'World Health Organization (n.d.)',
    apa: 'World Health Organization. (n.d.). *Gaming disorder* [Frequently asked questions]. Retrieved November 29, 2026, from https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder/',
    url: 'https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder/',
  },
  whoPA: {
    id: 'whoPA',
    short: 'World Health Organization (2026)',
    apa: 'World Health Organization. (2026, November 4). *Physical activity* [Fact sheet]. https://www.who.int/news-room/fact-sheets/detail/physical-activity',
    url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
  },
  chaarani: {
    id: 'chaarani',
    short: 'Chaarani et al. (2022)',
    apa: 'Chaarani, B., Ortigara, J., Yuan, D., Loso, H., Potter, A., & Garavan, H. P. (2022). Association of video gaming with cognitive performance among children. *JAMA Network Open, 5*(10), Article e2235721. https://doi.org/10.1001/jamanetworkopen.2022.35721',
    url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2797596',
    note: 'The journal retracted and replaced this article in 2023 because of analysis errors. All numbers used here come from the corrected (replacement) version.',
  },
  kristensen: {
    id: 'kristensen',
    short: 'Kristensen et al. (2021)',
    apa: 'Kristensen, J. H., Pallesen, S., King, D. L., Hysing, M., & Erevik, E. K. (2021). Problematic gaming and sleep: A systematic review and meta-analysis. *Frontiers in Psychiatry, 12*, Article 675237. https://doi.org/10.3389/fpsyt.2021.675237',
    url: 'https://doi.org/10.3389/fpsyt.2021.675237',
  },
  stevens: {
    id: 'stevens',
    short: 'Stevens et al. (2021)',
    apa: 'Stevens, M. W., Dorstyn, D., Delfabbro, P. H., & King, D. L. (2021). Global prevalence of gaming disorder: A systematic review and meta-analysis. *Australian & New Zealand Journal of Psychiatry, 55*(6), 553–568. https://doi.org/10.1177/0004867420962851',
    url: 'https://doi.org/10.1177/0004867420962851',
  },
  vuorre: {
    id: 'vuorre',
    short: 'Vuorre et al. (2022)',
    apa: 'Vuorre, M., Johannes, N., Magnusson, K., & Przybylski, A. K. (2022). Time spent playing video games is unlikely to impact well-being. *Royal Society Open Science, 9*(7), Article 220411. https://doi.org/10.1098/rsos.220411',
    url: 'https://doi.org/10.1098/rsos.220411',
  },
  adelantado: {
    id: 'adelantado',
    short: 'Adelantado-Renau et al. (2019)',
    apa: 'Adelantado-Renau, M., Moliner-Urdiales, D., Cavero-Redondo, I., Beltran-Valls, M. R., Martínez-Vizcaíno, V., & Álvarez-Bueno, C. (2019). Association between screen media use and academic performance among children and adolescents: A systematic review and meta-analysis. *JAMA Pediatrics, 173*(11), 1058–1067. https://doi.org/10.1001/jamapediatrics.2019.3176',
    url: 'https://doi.org/10.1001/jamapediatrics.2019.3176',
  },
  bediou: {
    id: 'bediou',
    short: 'Bediou et al. (2018)',
    apa: 'Bediou, B., Adams, D. M., Mayer, R. E., Tipton, E., Green, C. S., & Bavelier, D. (2018). Meta-analysis of action video game impact on perceptual, attentional, and cognitive skills. *Psychological Bulletin, 144*(1), 77–110. https://doi.org/10.1037/bul0000130',
    url: 'https://doi.org/10.1037/bul0000130',
  },
  granic: {
    id: 'granic',
    short: 'Granic et al. (2014)',
    apa: 'Granic, I., Lobel, A., & Engels, R. C. M. E. (2014). The benefits of playing video games. *American Psychologist, 69*(1), 66–78. https://doi.org/10.1037/a0034857',
    url: 'https://doi.org/10.1037/a0034857',
  },
  watson: {
    id: 'watson',
    short: 'Watson et al. (2015)',
    apa: 'Watson, N. F., Badr, M. S., Belenky, G., Bliwise, D. L., Buxton, O. M., Buysse, D., Dinges, D. F., Gangwisch, J., Grandner, M. A., Kushida, C., Malhotra, R. K., Martin, J. L., Patel, S. R., Quan, S. F., & Tasali, E. (2015). Recommended amount of sleep for a healthy adult: A joint consensus statement of the American Academy of Sleep Medicine and Sleep Research Society. *Sleep, 38*(6), 843–844. https://doi.org/10.5665/sleep.4716',
    url: 'https://doi.org/10.5665/sleep.4716',
  },
  rockstar: {
    id: 'rockstar',
    short: 'Rockstar Games (n.d.)',
    apa: 'Rockstar Games. (n.d.). *Grand Theft Auto VI*. Retrieved November 29, 2026, from https://www.rockstargames.com/VI',
    url: 'https://www.rockstargames.com/VI',
  },
  rockstarLaunch: {
    id: 'rockstarLaunch',
    short: 'Rockstar Games (2026)',
    apa: 'Rockstar Games. (2026, November 19). *Grand Theft Auto VI now available* [Newswire post]. https://www.rockstargames.com/newswire/article/39akk424a9oo53',
    url: 'https://www.rockstargames.com/newswire/article/39akk424a9oo53',
  },
  esrb: {
    id: 'esrb',
    short: 'ESRB (n.d.)',
    apa: 'Entertainment Software Rating Board. (n.d.). *Grand Theft Auto VI* [Rating summary]. Retrieved November 29, 2026, from https://www.esrb.org/search/?searchKeyword=grand%20theft%20auto%20vi',
    url: 'https://www.esrb.org/search/?searchKeyword=grand%20theft%20auto%20vi',
  },
};

export const REFERENCE_ORDER = [
  'adelantado',
  'bediou',
  'chaarani',
  'esrb',
  'granic',
  'kristensen',
  'rockstar',
  'rockstarLaunch',
  'stevens',
  'vuorre',
  'watson',
  'who',
  'whoPA',
];
