const scenes = [
 {t:'Камень трёх дорог',s:'Перед витязем древний камень. От него расходятся три дороги.',q:'Какой вопрос помогает истинному ученику продвинуться в осознании ситуации?',a:['«За что мне всё это?»','«В чём смысл происходящего для меня?»','«Когда это всё закончится?»'],ok:[1],f:'Такой вопрос переводит внимание от жалобы и ожидания к поиску смысла и собственной позиции.',fatal:true},
 {
   t: 'Четыре головы Горыныча',
   s: 'Горыныч пропустит витязя, когда каждая голова получит свою шапку.',
   q: 'Соотнеси каждую реплику или ситуацию с тем, что в ней проявляется.',
   type: 'match',
   left: [
     'А. Человек утверждает: «Я духовный, потому что принадлежу к такой-то организации».',
     'Б. Кто-то возражает: «А где проявления этой духовности в делах? Пока это просто ярлык».',
     'В. Человек отвечает: «Моя духовность проявляется в том, как я отношусь к людям и решаю проблемы здесь и сейчас».',
     'Г. Люди спорят о словах и не слышат друг друга, потому что у каждого слово «духовность» означает своё.'
   ],
   right: [
     'Ложная теза: принадлежность к организации выдают за признак духовности',
     'Антитеза: утверждение проверяют по делам',
     'Синтез: смысл духовности раскрывается в отношении к людям и в поступках',
     'Подмена смысла формой: спор о слове мешает понять друг друга'
   ],
   map: [0, 1, 2, 3],
   f: 'А — ложная теза: человек принимает принадлежность к организации за доказательство духовности. Б — антитеза: возражение проверяет заявленное на деле. В — синтез: смысл духовности связан с конкретными поступками. Г — подмена смысла формой: спор о слове мешает собеседникам выяснить, что каждый имеет в виду.'
 },
 {t:'Испытание огнём',s:'На поляне витязь видит топор у дерева, костёр с золотом, зеркало и каменную стену.',q:'Какая метафора лучше передаёт взаимосвязь тезы и антитезы?',a:['Антитеза — топор, который рубит дерево тезы.','Антитеза — огонь, в котором проверяют золото тезы.','Антитеза — зеркало, которое отражает тезу.','Антитеза — стена на пути движения тезы.'],ok:[1],f:'Антитеза проверяет содержание тезы, как огонь — качество золота. Витязь проходит сквозь огонь невредимым.'},
 {t:'Торговые ряды',s:'Одни хвалят булаву, другие ругают рукоять; у кого-то она выдержала падение, у кого-то не пробила щит.',q:'Вы решили: «В целом, это средняя булава за свои деньги». Как сработали категории?',a:['«Средняя булава» — настоящая множественность уникальностей.','50 мнений — множественность, а итоговый вывод — единичность.','Обобщение помогло детально запомнить каждую историю.'],ok:[1],f:'Каждый отзыв — уникальный опыт. Ум стёр границы и создал одно ёмкое обобщение, чтобы облегчить решение.'},
 {t:'Семейный пир',s:'Один родственник спорит о политике, второй ест салат, третий играет с собакой, четвёртый обсуждает ремонт.',q:'Хозяин думает: «Моя семья опять устраивает балаган». Какая подмена произошла?',a:['Он уважил множественность состояний каждого.','Он обобщил людей словом «семья», а занятия — словом «балаган».','Слова «семья» и «балаган» доказывают объективность единичности.'],ok:[1],f:'Наблюдатель накрыл всех одним словом и лишил каждого индивидуального контекста. «Балаган» создал его обобщающий ум.'},
 {
   t: 'Под сводами храма',
   s: 'В тишине храма слова обретают вес. Нужно различить тезу, антитезу и их ложные формы.',
   q: 'Соотнеси понятия и утверждения.',
   type: 'match',
   targetKeys: '1234',
   tokenKeys: 'АБВГ',
   left: ['Ложная антитеза', 'Ложная теза', 'Антитеза', 'Теза'],
   right: [
     '«Я духовный, религия не обязательна»',
     '«Не верю авторитетам, пользуюсь разумом»',
     '«Без авторитета религии я не духовен»',
     '«Принимаю авторитет и не выясняю смыслы»'
   ],
   map: [1, 3, 2, 0],
   f: 'Верно: ложные формы закрывают исследование, а настоящая пара сохраняет пространство для осмысленной проверки.'
 },
 {t:'Беседа о вечном',s:'Священник предлагает отличить источник смысла от того, что получает смысл через него.',q:'Как описывается связь абсолютного и относительного в паре?',a:['Оба обретают смысл только через взаимное отрицание.','Относительное зависит от абсолютного, а абсолютное самодостаточно.','Первично то, что проще наблюдать.','Первичность меняется при изменении обстоятельств.'],ok:[1],f:'Абсолютное выступает смысловым основанием, относительное получает определённость в связи с ним.'},
 {
   t: 'Приходская школа',
   context: 'В образовательном проекте успех измеряли количеством пройденных уроков. После изменения программы выпускники стали лучше решать практические задачи, хотя прошли меньше уроков. Руководитель объявил, что программа стала хуже именно из-за снижения показателя.',
   q: 'Какая подмена произошла?',
   a: [
     'Качество практической работы приняли за причину сокращения программы.',
     'Изменение формата приняли за изменение цели проекта.',
     'Один способ обучения приняли за единственно возможный.',
     'Показатель, введённый для оценки работы, стал определять, что считать её смыслом и результатом.'
   ],
   ok: [3],
   f: 'Количество уроков было показателем, которым пытались измерить успех. Руководитель поставил его выше реального результата — умения выпускников решать практические задачи.'
 },
 {t:'Собрать дружину',s:'Витязю нужна команда. Один из основателей предлагает заранее утвердить единое мнение по спорным вопросам.',q:'Что соответствует пониманию пары «различие — единство»?',a:['Сначала согласовать позицию, затем подбирать аргументы.','Считать разные мнения достаточным свидетельством единства.','Найти общий смысл работы, где разные вклады дополняют друг друга.'],ok:[2],f:'Единство возникает не из одинаковости, а из общего смысла, который позволяет различиям стать взаимодополняющим вкладом.'},
 {t:'Договор с Водяным',s:'Водяной требует право решать, но заранее отказывается отвечать за переправу.',q:'Какое рассуждение следует из пары «обязанность — право»?',a:['Принятая ответственность может стать основанием полномочий.','Полномочия сами создают ответственное отношение.','Право и обязанность взаимозаменяемы.','Чем больше прав, тем ответственнее человек.'],ok:[0],f:'Право в соответствующей сфере вырастает из реально принятой и исполняемой ответственности.'},
 {t:'Курс через бурю',s:'После сложного обсуждения у команды появилось понимание, которого прежде не было ни у одного участника.',q:'Какие действия помогли проявиться коллективному разуму?',a:['Уточняли смысл чужих высказываний до оценки.','Усреднили позиции ради равного веса.','Пересматривали свои предпосылки, замечая упущенное.','Выбрали самую убедительную исходную позицию.'],ok:[0,2],multi:true,f:'Коллективный разум возникает через внимательное понимание другого и готовность пересматривать собственные слепые зоны.'},
 {t:'Распад дружины',s:'Рейтинг выступлений заставил выбирать популярные темы и избегать сложных. Предлагают поднять балл и ввести единый шаблон.',q:'Какие действия соответствуют разбору с позиции НД?',a:['Проверить, не стал ли рейтинг целью вместо развития.','Определить смысл по самым рейтинговым темам.','Устранить различия единым шаблоном.','Пересмотреть рейтинг по тому, помогает ли он учиться друг у друга.'],ok:[0,3],multi:true,f:'Нужно вернуть первичность смыслу сообщества и оценить инструменты по тому, служат ли они этому смыслу.'},
 {t:'Голова-великан',s:'Огромная голова сдула дружину. Один витязь, по пояс в земле, удерживается перед невозможным.',q:'Проект служит благу, но обстоятельства нельзя изменить. Как поступить?',a:['Сделать всё зависящее, а результат доверить Абсолюту.','Прекратить деятельность и ждать вмешательства.','Любой ценой добиться плана.'],ok:[0],f:'Ответственность требует сделать возможное, но не присваивать себе власть над всем результатом.'},
 {t:'Загадка великану',s:'Чтобы усмирить голову, витязь задаёт ей загадку о правах и обязанностях.',q:'Какая метафора точнее показывает, что права реализуются через обязанности?',a:['Деньги и налоги.','Свет в комнате и работа электросети.','Ключи и замки.','Билет и очередь.'],ok:[1],f:'Свет существует, пока работает питающая его сеть: реализация права опирается на исполнение обязанностей.'},
 {t:'Закон без совести',s:'Стража требует убить невинного: «Таков закон нашей страны». Витязь отказывается.',q:'Что остаётся неизменной обязанностью человека при любых обстоятельствах?',a:['Соблюдать действующие законы.','Осознавать смысл своей деятельности в любой ситуации.','Хорошо исполнять все социальные роли.','Балансировать личные и общественные интересы.'],ok:[1],f:'Норма не освобождает от смысловой ответственности. Человек обязан осознавать, чему служит его действие.'},
 {t:'Свет в темнице',s:'В тюрьме витязь поддерживает заключённых и возвращает им надежду.',q:'Какая метафора показывает, что права возникают как следствие осознанного служения?',a:['Права — урожай, обязанности — посев и уход за полем.','Права — подарок, обязанности — условия.','Права — трофей, обязанности — игра.','Права — билет, обязанности — касса.'],ok:[0],f:'Урожай естественно вырастает из труда и заботы — как возможность и доверие из осознанного служения.'},
 {t:'Восстание духа',s:'Витязь и сокамерники разрушили стены темницы. Теперь важнее всего не спутать призвание с прихотью.',q:'Как понять, что человек реализует истинное предназначение?',a:['Деятельность пробуждает вдохновение и благодарность: люди ценят её и следуют за ней.','Он никогда не сомневается.','Он строго действует по плану.','Он получает положенные блага.'],ok:[0],f:'Плод истинного призвания — реальная польза, вдохновение и свободный отклик других, а не самоуспокоенность или формальный успех.'},
 {
   t: 'Игла Кощея',
   s: 'Армия подошла к чёрному замку. Победа зависит от истинного мотива каждого действия.',
   q: 'Соотнеси мотив и наиболее вероятный результат.',
   type: 'match',
   targetKeys: 'АБВГ',
   tokenKeys: '1234',
   left: [
     'Призвание и желание принести пользу',
     'Желание выслужиться ради бонусов',
     '«Я имею право — пусть обеспечат»',
     'Обязанность переосмыслена как призвание'
   ],
   right: [
     'Доверие, признание и новые возможности',
     'Давление, недоверие, сокращение возможностей',
     'Дефицит взаимности, права перестают работать',
     'Внутренняя устойчивость и способность вдохновлять'
   ],
   map: [0, 1, 2, 3],
   f: 'Все мотивы раскрыты. Игла сломана, власть Кощея пала, а путь к спасению открыт.'
 }
];

const sceneArtwork = [
  ['01-crossroads', 'Витязь на коне, вид со спины. Перед древним камнем расходятся три дороги.'],
  ['02-dragon', 'Витязь на коне стоит спиной к игроку перед четырёхголовым Горынычем.'],
  ['03-fire', 'На лесной поляне — топор у дерева, раскалённое золото в огне, зеркало и стена.'],
  ['04-market', 'На многолюдном рынке торговец показывает булаву.'],
  ['05-feast', 'За семейным столом один гость спорит, пока другие едят и играют с собакой.'],
  ['06-church', 'Витязь стоит среди свечей под расписными сводами храма.'],
  ['07-priest', 'Витязь и священник беседуют за столом в лучах солнца.'],
  ['08-school', 'Ученики приходской школы решают практическую задачу в мастерской.'],
  ['09-company', 'Витязь и его новые спутники обсуждают путь вокруг костра.'],
  ['10-water', 'Водяной появляется из волн рядом с лодкой и дружиной.'],
  ['11-voyage', 'Дружина держит курс на деревянной ладье среди волн.'],
  ['12-quarrel', 'Спутники спорят над записями о рейтинге на палубе.'],
  ['13-giant', 'Огромная голова в скале встречает витязя порывом ветра.'],
  ['14-riddle', 'Витязь загадывает великану загадку, подняв светильник.'],
  ['15-guard', 'Витязь разговаривает со стражей у ворот крепости.'],
  ['16-prison', 'Витязь делится хлебом с узниками в тёмной темнице.'],
  ['17-freedom', 'Витязь и его товарищи выходят из темницы на рассвете.'],
  ['18-koschei', 'Витязь и дружина стоят перед замком Кощея.']
];

const letters = 'АБВГ';
const directions = ['Налево', 'Прямо', 'Направо'];
const dragonHeads = [
  {x: 15, y: 45, hat: 23, callout: 14},
  {x: 38, y: 45, hat: 21, callout: 34},
  {x: 62, y: 45, hat: 21, callout: 66},
  {x: 86, y: 45, hat: 23, callout: 86}
];

const screen = document.querySelector('#screen');
const topbar = document.querySelector('.topbar');
let current = 0;
let toastTimer;
const state = {
  music: localStorage.getItem('music') !== 'off',
  sfx: localStorage.getItem('sfx') !== 'off'
};

class AudioEngine {
  init() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    this.ctx ??= new Context();
    this.ctx.resume().catch(() => {});
    this.updateMusic();
  }

  tone(frequency, duration = .12, type = 'triangle', volume = .05) {
    if (state.sfx) this.play(frequency, duration, type, volume);
  }

  play(frequency, duration, type, volume) {
    if (!this.ctx) return;
    const oscillator = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const time = this.ctx.currentTime;
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(.001, time + duration);
    oscillator.connect(gain).connect(this.ctx.destination);
    oscillator.start(time);
    oscillator.stop(time + duration);
  }

  success() {
    [392, 523, 659, 784].forEach((note, i) => {
      setTimeout(() => this.tone(note, .3, 'triangle', .07), i * 75);
    });
  }

  fail() {
    this.tone(150, .35, 'sawtooth', .045);
  }

  click() {
    this.tone(330, .08, 'triangle', .025);
  }

  updateMusic() {
    if (!state.music) {
      clearInterval(this.timer);
      this.timer = null;
    } else if (this.ctx && !this.timer) {
      const notes = [110, 165, 196, 147, 123, 185, 220, 165];
      let i = 0;
      this.timer = setInterval(() => {
        this.play(notes[i++ % notes.length], 1.8, 'sine', .018);
      }, 900);
    }
  }
}

const audio = new AudioEngine();

const audioButtons = {
  music: ['#musicBtn', '#menuMusic'],
  sfx: ['#sfxBtn', '#menuSfx']
};

function bindAudio() {
  for (const [setting, selectors] of Object.entries(audioButtons)) {
    for (const selector of selectors) {
      const button = document.querySelector(selector);
      if (!button) continue;
      button.classList.toggle('off', !state[setting]);
      button.setAttribute('aria-pressed', String(state[setting]));
      button.onclick = () => {
        state[setting] = !state[setting];
        localStorage.setItem(setting, state[setting] ? 'on' : 'off');
        audio.init();
        bindAudio();
      };
    }
  }
}

function menu() {
  topbar.hidden = true;
  screen.replaceChildren(document.querySelector('#menuTemplate').content.cloneNode(true));
  const saved = Number(localStorage.getItem('questScene'));
  const resume = document.querySelector('#continueBtn');
  if (Number.isInteger(saved) && saved > 0 && saved < scenes.length) {
    resume.hidden = false;
    resume.querySelector('span').textContent = saved + 1;
    resume.onclick = () => start(saved);
  }
  document.querySelector('#startBtn').onclick = () => start(0);
  bindAudio();
  window.scrollTo(0, 0);
}

function start(sceneIndex) {
  current = sceneIndex;
  audio.init();
  topbar.hidden = false;
  render();
}

function render() {
  const sc = scenes[current];
  const [filename, description] = sceneArtwork[current];
  const layout = current === 0 ? 'crossroads' : current === 1 ? 'dragon' : 'standard';
  localStorage.setItem('questScene', String(current));
  screen.replaceChildren(document.querySelector('#sceneTemplate').content.cloneNode(true));
  screen.firstElementChild.classList.add('quest-screen--' + layout);
  const title = document.querySelector('#sceneTitle');
  const image = document.querySelector('#sceneImage');
  title.textContent = sc.t;
  image.alt = description;
  image.src = 'assets/scenes/' + filename + '.webp';
  document.querySelector('#questionNumber').textContent = 'Испытание ' + (current + 1) + ' из ' + scenes.length;
  const story = document.querySelector('#storyText');
  story.textContent = sc.s || '';
  story.hidden = !sc.s;
  const context = document.querySelector('#questionContext');
  context.textContent = sc.context || '';
  context.hidden = !sc.context;
  document.querySelector('#questionText').textContent = sc.q;
  document.querySelector('#counter').textContent = String(current + 1).padStart(2, '0') + ' / ' + scenes.length;
  document.querySelector('#progressFill').style.width = current / scenes.length * 100 + '%';

  if (sc.type === 'match') renderMatch(sc, layout === 'dragon');
  else renderChoices(sc, layout === 'crossroads');

  window.scrollTo(0, 0);
  title.focus({preventScroll: true});
}

function renderChoices(sc, crossroads) {
  const area = document.querySelector('#answerArea');
  const box = document.createElement('div');
  box.className = 'answers';
  const selected = new Set();
  const buttons = sc.a.map((text, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';

    const badge = document.createElement('span');
    badge.className = 'letter';
    if (crossroads) {
      const arrow = document.createElement('span');
      arrow.className = 'road-arrow';
      badge.append(arrow);
    } else {
      badge.textContent = letters[i];
    }
    badge.setAttribute('aria-hidden', 'true');

    const textBlock = document.createElement('span');
    if (crossroads) {
      const direction = document.createElement('b');
      direction.className = 'direction';
      direction.textContent = directions[i];
      textBlock.append(direction);
    }
    textBlock.append(text);
    button.append(badge, textBlock);

    if (sc.multi) {
      button.setAttribute('aria-pressed', 'false');
      button.onclick = () => {
        audio.click();
        if (selected.has(i)) selected.delete(i);
        else selected.add(i);
        button.setAttribute('aria-pressed', String(selected.has(i)));
      };
    } else {
      button.onclick = () => {
        audio.click();
        selected.add(i);
        check();
      };
    }
    box.append(button);
    return button;
  });
  area.append(box);

  let submit;
  if (sc.multi) {
    submit = document.createElement('button');
    submit.type = 'button';
    submit.className = 'primary submit';
    submit.textContent = 'Проверить выбранное';
    submit.onclick = check;
    area.append(submit);
  }

  function check() {
    if (!selected.size) return toast('Выбери ответ');
    const good = sc.ok.length === selected.size && sc.ok.every(i => selected.has(i));
    for (const [i, button] of buttons.entries()) {
      button.disabled = true;
      if (good || selected.has(i)) {
        button.classList.add(sc.ok.includes(i) ? 'correct' : 'wrong');
      }
    }
    if (submit) submit.disabled = true;

    if (good) {
      audio.success();
      feedback(true, sc.f);
    } else {
      audio.fail();
      if (sc.fatal) return defeat();
      feedback(false, 'Подумай, что в ситуации является смыслом, а что — формой или автоматической реакцией.', () => {
        selected.clear();
        for (const button of buttons) {
          button.disabled = false;
          button.classList.remove('correct', 'wrong');
          if (sc.multi) button.setAttribute('aria-pressed', 'false');
        }
        if (submit) submit.disabled = false;
        buttons[0].focus();
      });
    }
  }
}

function renderMatch(sc, dragon) {
  const answerArea = document.querySelector('#answerArea');
  const stage = document.querySelector('#sceneStage');
  const board = document.createElement('div');
  board.className = dragon ? 'match-board' : 'match-board match-board--pairs';
  const targets = document.createElement('div');
  targets.className = dragon ? 'targets dragon-targets' : 'targets';
  const tokens = document.createElement('div');
  tokens.className = dragon ? 'tokens hat-rack' : 'tokens';
  const instructions = document.createElement('p');
  instructions.className = 'match-instructions';
  instructions.textContent = dragon
    ? 'Перетащи шапку к голове или выбери шапку, затем нажми на утверждение.'
    : 'Перетащи вариант в строку или нажми сначала на вариант, затем на строку.';
  const submit = document.createElement('button');
  submit.type = 'button';
  submit.className = 'primary submit';
  submit.textContent = 'Проверить соответствия';

  const placements = new Map();
  let activeToken = null;
  let locked = false;
  let dragging = null;
  const markers = [];
  const wornHats = [];
  const targetValues = [];
  const tokenStatuses = [];
  const removeButtons = [];
  const progress = document.createElement('p');
  progress.className = 'match-progress';
  progress.setAttribute('role', 'status');

  const tokenButtons = sc.right.map((label, index) => {
    const token = document.createElement('button');
    token.type = 'button';
    token.className = 'token';
    token.draggable = true;
    if (dragon) {
      token.append(hatImage(index), (index + 1) + '. ' + label);
    } else {
      const status = document.createElement('span');
      status.className = 'token-destination';
      tokenStatuses.push(status);
      token.append(pairLabel(sc.tokenKeys[index], label), status);
    }
    token.onclick = () => {
      audio.click();
      activeToken = activeToken === index ? null : index;
      update();
    };
    token.ondragstart = event => {
      dragging = index;
      event.dataTransfer.setData('text/plain', String(index));
      event.dataTransfer.effectAllowed = 'move';
    };
    token.ondragend = () => {
      dragging = null;
      targets.querySelectorAll('.over').forEach(el => el.classList.remove('over'));
      markers.forEach(el => el.classList.remove('over'));
    };
    tokens.append(token);
    return token;
  });

  const targetButtons = sc.left.map((label, index) => {
    const target = document.createElement('button');
    target.type = 'button';
    target.className = 'target';
    const name = document.createElement('strong');
    if (dragon) name.textContent = label;
    else name.append(pairLabel(sc.targetKeys[index], label));
    const value = document.createElement('span');
    value.className = 'target-value';
    targetValues.push(value);
    target.append(name, value);
    connectTarget(target, index);
    if (dragon) {
      targets.append(target);
      const head = dragonHeads[index];
      target.style.setProperty('--callout-x', head.callout + '%');
      const picture = stage.querySelector('.scene-picture');
      const marker = document.createElement('button');
      marker.type = 'button';
      marker.className = 'dragon-marker';
      marker.textContent = letters[index];
      marker.setAttribute('aria-label', label);
      marker.tabIndex = -1;
      connectTarget(marker, index);
      picture.append(marker);
      markers.push(marker);

      const hat = document.createElement('img');
      hat.className = 'worn-hat';
      hat.alt = '';
      hat.hidden = true;
      hat.style.top = head.hat + '%';
      picture.append(hat);
      wornHats.push(hat);
      for (const element of [target, marker, hat]) {
        element.style.setProperty('--head-x', head.x + '%');
        element.style.setProperty('--head-y', head.y + '%');
      }
    } else {
      const row = document.createElement('div');
      row.className = 'pair-row';
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'pair-remove';
      remove.textContent = 'Снять';
      remove.setAttribute('aria-label', 'Снять вариант со строки ' + sc.targetKeys[index]);
      remove.onclick = () => {
        placements.delete(index);
        activeToken = null;
        audio.click();
        update();
        target.focus();
      };
      removeButtons.push(remove);
      row.append(target, remove);
      targets.append(row);
    }
    return target;
  });

  answerArea.append(instructions, board);
  if (dragon) {
    board.append(tokens);
    stage.append(targets);
    document.querySelector('#feedback').before(submit);
    submit.classList.add('dragon-submit');
  } else {
    board.append(tokens, progress, targets);
    answerArea.append(submit);
  }
  submit.onclick = check;
  update();

  function connectTarget(target, index) {
    target.onclick = () => {
      if (locked) return;
      if (activeToken !== null) place(index, activeToken);
      else if (dragon && placements.delete(index)) {
        audio.click();
        update();
      } else {
        toast(dragon ? 'Сначала выбери шапку' : 'Сначала выбери карточку');
      }
    };
    target.ondragover = event => {
      if (locked || dragging === null) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      target.classList.add('over');
    };
    target.ondragleave = event => {
      if (!target.contains(event.relatedTarget)) target.classList.remove('over');
    };
    target.ondrop = event => {
      event.preventDefault();
      target.classList.remove('over');
      if (!locked && dragging !== null) place(index, dragging);
    };
  }

  function place(target, token) {
    const previous = [...placements].find(([, assigned]) => assigned === token)?.[0];
    const displaced = placements.get(target);
    if (previous !== undefined && previous !== target) {
      if (displaced === undefined) placements.delete(previous);
      else placements.set(previous, displaced);
    }
    placements.set(target, token);
    activeToken = null;
    audio.click();
    update();
  }

  function update() {
    tokenButtons.forEach((token, index) => {
      const target = [...placements].find(([, assigned]) => assigned === index)?.[0];
      token.setAttribute('aria-pressed', String(activeToken === index));
      token.classList.toggle('assigned', target !== undefined);
      token.disabled = locked;
      token.draggable = !locked;
      if (!dragon) {
        tokenStatuses[index].textContent = target === undefined ? '' : 'В паре со строкой ' + sc.targetKeys[target];
      }
    });
    targetButtons.forEach((target, index) => {
      const token = placements.get(index);
      target.classList.toggle('assigned', token !== undefined);
      target.disabled = locked;
      if (dragon) {
        targetValues[index].textContent = token === undefined ? 'Без шапки' : 'Шапка № ' + (token + 1);
        const hat = wornHats[index];
        hat.hidden = token === undefined;
        if (token !== undefined) hat.src = hatPath(token);
        markers[index].classList.toggle('assigned', token !== undefined);
        markers[index].disabled = locked;
        markers[index].setAttribute('aria-label', sc.left[index] + '. ' + targetValues[index].textContent);
      } else {
        targetValues[index].replaceChildren(token === undefined
          ? 'Вариант не выбран'
          : pairLabel(sc.tokenKeys[token], sc.right[token]));
        removeButtons[index].hidden = token === undefined || locked;
      }
    });
    if (!dragon) {
      board.classList.toggle('choosing', activeToken !== null);
      progress.textContent = 'Составлено пар: ' + placements.size + ' из ' + sc.left.length;
    }
    submit.disabled = locked;
  }

  function check() {
    if (placements.size < sc.left.length) return toast('Заполни все соответствия');
    locked = true;
    activeToken = null;
    update();
    const good = sc.map.every((token, index) => placements.get(index) === token);
    if (good) {
      audio.success();
      feedback(true, sc.f);
    } else {
      audio.fail();
      const hint = dragon
        ? 'Некоторые пары не совпали. Попробуй переставить шапки.'
        : 'Некоторые пары не совпали. Выбери другой вариант для строки или сними текущий.';
      feedback(false, hint, () => {
        locked = false;
        update();
        tokenButtons[0].focus();
      });
    }
  }
}

function pairLabel(key, text) {
  const label = document.createElement('span');
  label.className = 'pair-label';
  const badge = document.createElement('span');
  badge.className = 'pair-key';
  badge.textContent = key;
  const description = document.createElement('span');
  description.textContent = text;
  label.append(badge, description);
  return label;
}

function hatPath(index) {
  return 'assets/scenes/hat-' + (index + 1) + '.webp';
}

function hatImage(index) {
  const hat = document.createElement('img');
  hat.src = hatPath(index);
  hat.alt = '';
  hat.draggable = false;
  return hat;
}

function feedback(good, message, retry) {
  const box = document.querySelector('#feedback');
  const status = box.querySelector('[role="status"]');
  const action = box.querySelector('button');
  const heading = document.createElement('strong');
  heading.textContent = good ? 'Верный путь' : 'Путь закрыт';
  status.replaceChildren(heading, message);
  box.hidden = false;
  box.classList.toggle('good', good);
  box.classList.toggle('bad', !good);
  action.textContent = good
    ? (current === scenes.length - 1 ? 'Завершить путь' : 'Продолжить путь')
    : 'Попробовать снова';
  action.onclick = () => {
    if (good) {
      current++;
      if (current === scenes.length) finale();
      else render();
    } else {
      box.hidden = true;
      retry();
    }
  };
  action.focus({preventScroll: true});
  box.scrollIntoView({block: 'nearest'});
}

function defeat() {
  screen.innerHTML = '<section class="defeat" aria-labelledby="defeatTitle"><div class="defeat-card"><div class="eyebrow">Дорога сомкнулась</div><h2 id="defeatTitle">Витязь заблудился в тоске</h2><p>Вопрос, обращённый к обвинению или пассивному ожиданию, не открывает смысл происходящего. Но любой путь можно начать заново.</p><button class="primary">Начать сначала <span aria-hidden="true">↻</span></button></div></section>';
  const restart = screen.querySelector('button');
  restart.onclick = () => start(0);
  window.scrollTo(0, 0);
  restart.focus({preventScroll: true});
}

function finale() {
  localStorage.removeItem('questScene');
  topbar.hidden = true;
  screen.innerHTML = '<section class="final-screen"><div class="final-bg"></div><div class="final-content"><div class="eyebrow">Кощей повержен</div><h1 tabindex="-1">Вы мыслите несимметрично. <em>Действуйте!</em></h1><p>Витязь спас возлюбленную. Вместе они возвращают стране нравственность через осознанное служение, ответственность и живой смысл.</p><div class="final-actions"><button class="primary" id="again">Пройти путь снова</button><button class="secondary" id="homeFinal">В главное меню</button></div></div></section>';
  audio.success();
  setTimeout(() => audio.success(), 500);
  document.querySelector('#again').onclick = () => start(0);
  document.querySelector('#homeFinal').onclick = menu;
  window.scrollTo(0, 0);
  screen.querySelector('h1').focus({preventScroll: true});
}

function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2200);
}

document.querySelector('#homeBtn').onclick = menu;
menu();
