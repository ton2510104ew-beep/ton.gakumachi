'use strict';

// Restore the page-wide translucent bubble styling after the inline app loads.
const bubbleEnhancement = document.createElement('script');
bubbleEnhancement.src = './favorite-bubbles.js';
document.body.appendChild(bubbleEnhancement);

// Load this file after index.html's inline career-chat script.
// It expands the interview and adds choices to every question.
// A free-text entry remains available for all questions.
if (Array.isArray(careerQuestions)) {
  const choiceSets = {
    openExperience: ['学校で楽しかった経験', 'アルバイトで楽しかった経験', '趣味や部活動で夢中になった経験', '家族や友達と関わった経験', 'まだ思い出せない'],
    praised: ['人の役に立つこと', '物を作ったり直したりすること', '考えて工夫すること', 'チームで協力すること', '説明したり教えたりすること', '特に思い当たらない'],
    avoidTasks: ['接客・営業', '力仕事・重い作業', '長時間の立ち仕事', '細かい作業', '人との大勢の会話', '数字の計算', '特にない'],
    workConditions: ['通勤しやすさ', '高い収入', '安定した雇用', '休日・勤務時間', '在宅・柔軟な働き方', '職場の雰囲気', '成長できる環境'],
    priorities: ['収入', '安定', '成長', 'やりがい', '人間関係', '働きやすさ', '地域への貢献'],
    usableExperience: ['学校の授業・資格', 'アルバイト経験', '趣味・部活動', 'ボランティア', '家族から教わったこと', 'まだ整理できていない'],
    location: ['福井市', '敦賀市', '小浜市', '大野市', '勝山市', '鯖江市', 'あわら市', '越前市', '坂井市', '福井県内全域', '県外も検討'],
    workStart: ['できるだけ早く', '1か月以内', '3か月以内', '半年以内', '時期は決めていない'],
    interests: ['興味のある職種はある', '興味のある業界はある', '候補から外したいものがある', 'まだ何も決まっていない']
  };

  const expandedCareerQuestions = [
    {
      text: 'これまでに「楽しい」「夢中になれた」と感じた経験を教えてください。どんな場面でしたか？',
      choices: choiceSets.openExperience
    },
    {
      text: '人から褒められたり、頼られたりすることは何ですか？',
      choices: choiceSets.praised
    },
    {
      text: '仕事では、どんな進め方が自分に合いそうですか？',
      choices: ['一人で集中して進める', 'チームで相談しながら進める', '両方をバランスよく', 'まだわからない']
    },
    {
      text: '人と関わる仕事について、どのくらいが心地よいですか？',
      choices: ['多くの人と接したい', '少人数とじっくり関わりたい', '必要なときだけ関わりたい', 'できるだけ少なめがよい']
    },
    {
      text: 'できれば避けたい業務や負担に感じやすい状況はありますか？',
      choices: choiceSets.avoidTasks
    },
    {
      text: '働く環境について、譲れない条件や希望を選んでください。',
      choices: choiceSets.workConditions
    },
    {
      text: '仕事選びで特に大切にしたい条件は何ですか？',
      choices: choiceSets.priorities
    },
    {
      text: '仕事に活かせそうな経験やスキルはありますか？',
      choices: choiceSets.usableExperience
    },
    {
      text: '福井県内で希望する勤務地や通勤できる範囲を選んでください。',
      choices: choiceSets.location
    },
    {
      text: '働き始めたい時期の希望があれば教えてください。',
      choices: choiceSets.workStart
    },
    {
      text: '気になっている職種や業界、候補から外したいものはありますか？',
      choices: choiceSets.interests
    }
  ];

  const originalFreeChoiceMap = [
    ['頭を使って考える仕事', '手を動かして作る仕事', '人を支える仕事', '地域や社会を支える仕事', '自然や環境に関わる仕事', 'まだわからない'],
    ['地域や社会に貢献する', '安定して続けられる', '挑戦や成長がある', 'チームで協力する', '自分のペースで進める', '収入が高い', 'まだわからない'],
    ['自然・環境', 'IT・ものづくり', '人・医療・福祉', '販売・接客', '金融・事務', 'まだわからない']
  ];

  const originalShowCareerQuestion = showCareerQuestion;
  showCareerQuestion = function() {
    if (careerStep >= careerQuestions.length) return showCareerRecommendations();

    const question = careerQuestions[careerStep];
    if (careerStep < 3) {
      question.choices = originalFreeChoiceMap[careerStep];
    } else if (!Array.isArray(question.choices) || question.choices.length === 0) {
      question.choices = ['はい、希望がある', 'いいえ、特にない', 'まだ決めていない', 'その他（自由記述で回答）'];
    }
    return originalShowCareerQuestion();
  };

  // Keep free-text input always visible and enabled.
  chatInput.disabled = false;
  chatForm.querySelector('button').disabled = false;
  chatInput.placeholder = '自由に回答を入力（選択肢を選ぶこともできます）';

  careerQuestions.push(...expandedCareerQuestions);
}
