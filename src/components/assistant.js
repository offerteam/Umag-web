import { whatsappUrl } from '../data/catalog.js';

const answers = {
  differences: {
    question: 'Жиынтықтардың айырмашылығы неде?',
    answer: 'BASE — шағын бизнеске қажет негізгі жабдықтар. STANDART — киім дүкеніне ыңғайлы. PRO — минимаркетке арналған толық шешім, ал ULTRA үлкен супермаркетке таразы мен кеңейтілген қолдауды қамтиды. Бизнесіңізге сәйкестігін бірге анықтай аламыз.',
  },
  webkassa: {
    question: 'Webkassa қажет пе?',
    answer: 'Webkassa — онлайн бақылау-касса машинасы қызметі. Оның қажеттілігі бизнесіңіздің қызмет түрі мен қолданыстағы талаптарға байланысты. Нақты жағдайыңызды айтып берсеңіз, қолайлы касса нұсқасын түсіндіреміз.',
  },
  installment: {
    question: 'Бөліп төлеу бар ма?',
    answer: 'Төлем тәсілдері мен бөліп төлеу мүмкіндігі туралы өзекті ақпаратты менеджерімізден біліңіз. WhatsApp-қа жазсаңыз, қолжетімді шарттарды нақтылап береміз.',
  },
};

function appendMessage(container, question, answer) {
  const row = document.createElement('div');
  row.className = 'message-row user-message-row';
  const userBubble = document.createElement('div');
  userBubble.className = 'chat-bubble user-bubble';
  const userText = document.createElement('p');
  userText.textContent = question;
  userBubble.append(userText);
  row.append(userBubble);
  container.append(row);

  const replyRow = document.createElement('div');
  replyRow.className = 'message-row';
  const avatar = document.createElement('span');
  avatar.className = 'message-avatar';
  avatar.textContent = 'u';
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  const meta = document.createElement('small');
  meta.textContent = 'UMAG көмекшісі · жаңа ғана';
  const paragraph = document.createElement('p');
  paragraph.textContent = answer;
  bubble.append(meta, paragraph);
  replyRow.append(avatar, bubble);
  container.append(replyRow);
  container.scrollTop = container.scrollHeight;
}

function recommendedPackage(business, problem, turnover) {
  if (turnover >= 20000000 || business.includes('Құрылыс')) return 'ULTRA';
  if (business.includes('Минимаркет') || business.includes('Азық-түлік') || business.includes('Дәріхана')) return 'PRO';
  if (business.includes('Киім') || business.includes('Кафе')) return 'STANDART';
  if (problem.includes('Ұрлық') && turnover >= 5000000) return 'PRO';
  return 'BASE';
}

function formatAmount(amount) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function buildAudit(business, problem, turnover) {
  const packageName = recommendedPackage(business, problem, turnover);
  const risks = {
    'Ұрлық және жетіспеушілік': 'Тауар мен касса қалдығының тұрақты салыстырылмауы шығынды кеш анықтатуы мүмкін.',
    'Кассадағы ұзын кезектер': 'Қарбалас уақытта қолмен есептеу клиенттердің күту уақытын ұзартады.',
    'Тауар есебінің жоқтығы': 'Қоймадағы нақты қалдықты білмеу сұранысы жоғары тауарлардың таусылуына әкелуі ықтимал.',
    'Бақылаудың нашарлығы': 'Сатылым мен ауысым есебін бір жерден көрмеу жедел шешім қабылдауды қиындатады.',
  };
  const steps = [
    'Сатылым мен тауар қозғалысын бірыңғай касса жүйесіне біріктіру.',
    `${problem.toLowerCase()} бойынша күнделікті есеп пен бақылау орнату.`,
    'Қызметкерлерге жүйені үйретіп, бастапқы баптауды маманмен жүргізу.',
  ];
  return { packageName, risks: risks[problem], steps };
}

export function initAssistant() {
  const tabs = [...document.querySelectorAll('.assistant-tab')];
  const panels = {
    'chat-tab': document.querySelector('#chat-panel'),
    'audit-tab': document.querySelector('#audit-panel'),
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((current) => {
      const active = current === tab;
      current.classList.toggle('active', active);
      current.setAttribute('aria-selected', String(active));
      panels[current.id].hidden = !active;
    });
  }));

  const messages = document.querySelector('#chat-messages');
  document.querySelectorAll('[data-prompt]').forEach((button) => {
    button.addEventListener('click', () => {
      const response = answers[button.dataset.prompt];
      appendMessage(messages, response.question, response.answer);
    });
  });

  const form = document.querySelector('#audit-form');
  const result = document.querySelector('#audit-result');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const business = data.get('business');
    const problem = data.get('problem');
    const turnover = Number(data.get('turnover'));
    const audit = buildAudit(business, problem, turnover);
    const summary = `UMAG бизнес аудиті\nБағыты: ${business}\nАйлық айналым: ${formatAmount(turnover)} ₸\nМәселе: ${problem}\nҰсынылатын жиынтық: ${audit.packageName}`;
    result.innerHTML = `
      <div class="audit-result-heading"><span>✳</span><div><small>AI ТАЛДАУ НӘТИЖЕСІ</small><h3>Бизнесіңізге ұсыныс</h3></div></div>
      <div class="audit-result-block audit-risk"><strong>Басты тәуекел</strong><p>${audit.risks}</p></div>
      <div class="audit-result-block"><strong>Өсуге арналған қадамдар</strong><ul>${audit.steps.map((step) => `<li>${step}</li>`).join('')}</ul></div>
      <div class="audit-recommendation"><span>СІЗГЕ ҰСЫНЫЛАДЫ</span><strong>${audit.packageName}</strong>      <small>Жиынтық бағасы: ${({ BASE: '189 990', STANDART: '239 900', PRO: '379 990', ULTRA: '409 990' })[audit.packageName]} ₸</small></div>
      <a class="button button-primary bg-umag-green text-umag-white audit-share" href="${whatsappUrl(summary)}" target="_blank" rel="noreferrer">Талдауды WhatsApp-пен жіберу <span>↗</span></a>
      <button class="audit-again" type="button">← Деректерді өзгерту</button>
    `;
    result.hidden = false;
    form.hidden = true;
    result.querySelector('.audit-again').addEventListener('click', () => {
      result.hidden = true;
      form.hidden = false;
    });
  });
}
