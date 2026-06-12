// Controller responsavel pelas paginas principais da experiencia.
const CORRECT_CHAPTER_ONE_ANSWER = 'jigsaw';
const CHAPTER_TWO_PUZZLE = [
  {
    id: 'firstMovie',
    question: 'Primeiro filme que vimos juntos',
    word: 'PANICO'
  },
  {
    id: 'ourSong',
    question: 'Uma das nossas musicas',
    word: 'IWONTGIVEUP'
  },
  {
    id: 'firstTrip',
    question: 'Primeira viagem juntos',
    word: 'CHACARA'
  },
  {
    id: 'firstKiss',
    question: 'Onde aconteceu nosso primeiro beijo',
    word: 'FESTAFANTASIA'
  },
  {
    id: 'datingAsk',
    question: 'Local onde te pedi em namoro',
    word: 'QUERMESSE'
  },
  {
    id: 'snack',
    question: 'Lanche que te apresentei e voce gosta ate hoje',
    word: 'BIGTASTY'
  },
  {
    id: 'charm',
    question: 'Parte de voce que me encanta desde sempre',
    word: 'OLHAR'
  },
  {
    id: 'bestTrip',
    question: 'Nossa viagem mais legal',
    word: 'CAMPOSDOJORDAO'
  },
  {
    id: 'different',
    question: 'Quando voce perguntava por que eu me interessei por voce, eu sempre dizia que voce era ______ das outras',
    word: 'DIFERENTE'
  },
  {
    id: 'costume',
    question: 'Qual era a fantasia que eu estava usando quando nos conhecemos?',
    word: 'JIGSAW'
  }
];
const CHAPTER_TWO_GRID = [
  'ESSEMREUQZYJKJN',
  'GMPANICORASVBMO',
  'WASGIJHNQHYSQJA',
  'NOEYRKZUOBYFTRD',
  'ACBIWONTGIVEUPR',
  'FFESTAFANTASIAO',
  'KLPTZBZERIHQWZJ',
  'TDWZXAVZRIIPTEO',
  'UVEOYBZLZSJWKJD',
  'SRRVIQXUXNTRXBS',
  'IBIGTASTYAPKSJO',
  'BSDVWARACAHCKJP',
  'LVPPWGZRVSPYDUM',
  'GXJWVOLHARSAPQA',
  'PJQDIFERENTEXXC'
];
const CHAPTER_THREE_PHOTOS = Array.from({ length: 10 }, (_, index) => {
  const number = index + 1;

  return {
    id: `foto${number}`,
    src: `/img/foto${number}.jpeg`
  };
});

function normalizeAnswer(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

const pageController = {
  showHome(req, res) {
    res.render('pages/home', {
      pageTitle: 'Nossa Historia'
    });
  },

  showInicio(req, res) {
    res.render('pages/inicio', {
      pageTitle: 'Inicio | Nossa Historia'
    });
  },

  showCapituloUm(req, res) {
    res.render('pages/capitulo-1', {
      pageTitle: 'Capitulo 1 | Nossa Historia',
      result: null
    });
  },

  validateCapituloUm(req, res) {
    const answer = req.body.answer;
    const isCorrect = normalizeAnswer(answer) === normalizeAnswer(CORRECT_CHAPTER_ONE_ANSWER);

    if (isCorrect) {
      return res.redirect('/capitulo-2');
    }

    res.render('pages/capitulo-1', {
      pageTitle: 'Capitulo 1 | Nossa Historia',
      result: 'almost'
    });
  },

  showCapituloDois(req, res) {
    res.render('pages/capitulo-2', {
      pageTitle: 'Capitulo 2 | Nossa Historia',
      puzzle: CHAPTER_TWO_PUZZLE,
      grid: CHAPTER_TWO_GRID,
      result: null
    });
  },

  validateCapituloDois(req, res) {
    const foundWords = String(req.body.foundWords || '').split(',').filter(Boolean);
    const requiredWords = CHAPTER_TWO_PUZZLE.map((item) => item.word);
    const foundSet = new Set(foundWords);
    const hasFoundEveryWord = requiredWords.every((word) => foundSet.has(word));

    if (hasFoundEveryWord) {
      return res.redirect('/capitulo-3');
    }

    res.render('pages/capitulo-2', {
      pageTitle: 'Capitulo 2 | Nossa Historia',
      puzzle: CHAPTER_TWO_PUZZLE,
      grid: CHAPTER_TWO_GRID,
      result: 'almost'
    });
  },

  showCapituloTres(req, res) {
    res.render('pages/capitulo-3', {
      pageTitle: 'Linha do Tempo | Nossa Historia',
      photos: CHAPTER_THREE_PHOTOS
    });
  }
};

module.exports = pageController;
