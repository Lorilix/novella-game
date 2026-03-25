// novel-block2.js - Стиль общения в корпоративной культуре
window.addEventListener('load', () => {
    console.log('=== БЛОК 2: СТИЛЬ ОБЩЕНИЯ ===');
    
    try {
        const game = new CommunicationBlock();
        window.game = game;
        console.log('✅ Блок 2 успешно запущен!');
    } catch (error) {
        console.error('❌ Ошибка запуска:', error);
    }
});

class CommunicationBlock {
    constructor() {
        this.currentSceneId = null;
        this.currentSceneIndex = 0;
        this.currentDialogIndex = 0;
        this.isTyping = false;
        this.autoMode = false;
        this.skipMode = false;
        this.dialogSpeed = 30;
        this.dialogHistory = [];
        this.typingInterval = null;
        
        // Счетчик правильных ответов
        this.score = {
            professional: 0,
            friendly: 0,
            inappropriate: 0,
            total: 0
        };
        
        // Находим все DOM элементы
        this.elements = {
            background: document.getElementById('background'),
            charactersContainer: document.querySelector('.characters'),
            speakerName: document.getElementById('speaker-name'),
            dialogText: document.querySelector('.text-content'),
            typingIndicator: document.querySelector('.text-typing-indicator'),
            choicesContainer: document.getElementById('choices'),
            pauseMenu: document.getElementById('pause-menu'),
            dialogLog: document.getElementById('dialog-log'),
            logContent: document.getElementById('log-content'),
            menuBtn: document.getElementById('menu-btn'),
            continueBtn: document.getElementById('continue-btn'),
            mainmenuBtn: document.getElementById('mainmenu-btn'),
            restartBtn: document.getElementById('restart-btn'),
            closeLog: document.getElementById('close-log'),
            logBtn: document.getElementById('log-btn'),
            skipBtn: document.getElementById('skip-btn'),
            autoBtn: document.getElementById('auto-btn')
        };
        
        // Изображения
        this.images = {
            backgrounds: {
                office: 'assets/backgrounds/office.png',
                chat: 'assets/backgrounds/chat.png',
                meeting: 'assets/backgrounds/meeting.png'
            },
            characters: {
                nova: { normal: 'assets/characters/nova-normal.png' },
                timlid: { normal: 'assets/characters/timlid-normal.png' },
                hr: { normal: 'assets/characters/hr-normal.png' },
                sysadmin: { normal: 'assets/characters/sysadmin-normal.png' },
                senior_dev: { normal: 'assets/characters/senior_dev-normal.png' }
            }
        };
        
        // Сюжет для блока 2
        this.story = this.createStory();
        
        // Инициализация
        this.init();
    }
    
    init() {
        console.log('💬 Блок "Стиль общения" инициализирован');
        this.addStyles();
        this.preloadImages();
        this.loadSceneById('intro');
        this.setupEventListeners();
        this.showInitialAnimations();
    }
    
    createStory() {
        return [
            // === ВСТУПЛЕНИЕ ===
            {
                id: 'intro',
                background: 'office',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Привет! Добро пожаловать в блок "Стиль общения".',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Здесь ты научишься правильно коммуницировать с коллегами в разных ситуациях.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'В нашей компании принят профессиональный, уважительный стиль общения. Никакого токсичного поведения.',
                        emotion: 'serious',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Сейчас я покажу тебе несколько ситуаций из рабочего чата. Выбери, как лучше ответить.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Понял, начинаем!',
                                nextScene: 'task1_bug_report'
                            },
                            {
                                text: 'Расскажи подробнее про правила',
                                nextScene: 'rules_explanation'
                            }
                        ]
                    }
                ]
            },
            
            // === ПРАВИЛА ОБЩЕНИЯ ===
            {
                id: 'rules_explanation',
                background: 'office',
                characters: ['nova', 'hr'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'София из HR лучше расскажет о правилах.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'София',
                        text: 'Привет! В нашей компании мы придерживаемся нескольких простых правил:',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'София',
                        text: '1. Уважение к коллегам\n2. Конструктивность в обсуждениях\n3. Четкость формулировок\n4. Доброжелательность',
                        emotion: 'official',
                        choices: null
                    },
                    {
                        speaker: 'София',
                        text: 'Помни: мы одна команда. То, как мы общаемся, влияет на результат.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Спасибо, понятно!',
                                nextScene: 'task1_bug_report'
                            }
                        ]
                    }
                ]
            },
            
            // === ЗАДАНИЕ 1: Сообщение о баге ===
            {
                id: 'task1_bug_report',
                background: 'chat',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Задание 1. Ситуация: Ты нашел критический баг в платежном модуле.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Задача',
                        text: 'Напиши сообщение в общий чат. Выбери лучший вариант:',
                        choices: [
                            {
                                text: '😠 "Опять ваш код кривой, всё падает! Срочно фиксите!"',
                                nextScene: 'task1_result_bad',
                                type: 'inappropriate',
                                feedback: 'Такой тон неприемлем. Это звучит агрессивно и демотивирует.'
                            },
                            {
                                text: '🤔 "Кажется, нашел проблему в модуле платежей. При оплате возникает ошибка. Можем посмотреть?"',
                                nextScene: 'task1_result_good',
                                type: 'professional',
                                feedback: 'Отлично! Конструктивно, с описанием проблемы и предложением помощи.'
                            },
                            {
                                text: '👔 "Уважаемые коллеги, обнаружен критический инцидент в продакшене. Прошу принять меры."',
                                nextScene: 'task1_result_ok',
                                type: 'formal',
                                feedback: 'Слишком официально для рабочего чата, но в целом приемлемо.'
                            },
                            {
                                text: '😅 "Платежка упала, я не при чем! Кто отвечает за этот модуль?"',
                                nextScene: 'task1_result_bad',
                                type: 'inappropriate',
                                feedback: 'Не снимай с себя ответственность. Лучше предложить помощь.'
                            }
                        ]
                    }
                ]
            },
            
            // Результаты задания 1
            {
                id: 'task1_result_good',
                background: 'chat',
                characters: ['nova', 'timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: 'Спасибо, что заметил! Посмотрю сейчас. Молодец, что скинул детали.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Отличный ответ! Конструктивный подход ценят в любой компании.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Дальше',
                                nextScene: 'task2_code_review'
                            }
                        ]
                    }
                ]
            },
            {
                id: 'task1_result_ok',
                background: 'chat',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Неплохо, но можно проще. В рабочем чате не обязательно быть таким официальным.',
                        emotion: 'normal',
                        choices: [
                            {
                                text: 'Понял',
                                nextScene: 'task2_code_review'
                            }
                        ]
                    }
                ]
            },
            {
                id: 'task1_result_bad',
                background: 'chat',
                characters: ['nova', 'timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: 'Давай без обвинений. Лучше просто опиши проблему, разберемся.',
                        emotion: 'serious',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Агрессия в чате только создает напряжение. В следующий раз будь конструктивнее.',
                        emotion: 'compassion',
                        choices: [
                            {
                                text: 'Извиниться',
                                nextScene: 'task2_code_review'
                            }
                        ]
                    }
                ]
            },
            
            // === ЗАДАНИЕ 2: Просьба о code review ===
            {
                id: 'task2_code_review',
                background: 'chat',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Задание 2. Ты сделал PR (pull request) и хочешь, чтобы его проверили.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Задача',
                        text: 'Как попросить о code review?',
                        choices: [
                            {
                                text: '😅 "Эй, кто-нибудь, гляньте мой код, а?"',
                                nextScene: 'task2_result_bad',
                                type: 'inappropriate',
                                feedback: 'Слишком панибратски и неконкретно.'
                            },
                            {
                                text: '📝 "@тимлид, готов PR по фиче авторизации, проверь, пожалуйста, когда будет время"',
                                nextScene: 'task2_result_good',
                                type: 'professional',
                                feedback: 'Идеально! Конкретно, вежливо, с указанием задачи.'
                            },
                            {
                                text: '🚀 "ВСЕМ СРОЧНО ПРОВЕРИТЬ МОЙ ГЕНИАЛЬНЫЙ КОД!"',
                                nextScene: 'task2_result_bad',
                                type: 'inappropriate',
                                feedback: 'Крик и самовосхваление неуместны.'
                            },
                            {
                                text: '👔 "Прошу осуществить ревью кода в ближайшее время"',
                                nextScene: 'task2_result_ok',
                                type: 'formal',
                                feedback: 'Слишком официально для команды.'
                            }
                        ]
                    }
                ]
            },
            
            // Результаты задания 2
            {
                id: 'task2_result_good',
                background: 'chat',
                characters: ['nova', 'senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: 'Привет! Посмотрю сегодня после обеда. Молодец, что сделал PR!',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Спасибо!',
                                nextScene: 'task3_progress_report'
                            }
                        ]
                    }
                ]
            },
            
            // === ЗАДАНИЕ 3: Отчет о прогрессе ===
            {
                id: 'task3_progress_report',
                background: 'chat',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Задание 3. Тимлид спрашивает, как продвигаются задачи.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Задача',
                        text: 'Как ответить?',
                        choices: [
                            {
                                text: '😎 "Всё сделал, можно расходиться"',
                                nextScene: 'task3_result_bad',
                                type: 'inappropriate',
                                feedback: 'Неконкретно и легкомысленно.'
                            },
                            {
                                text: '📊 "Выполнено: 3 из 5 задач. Сложности с интеграцией API, нужна помощь"',
                                nextScene: 'task3_result_good',
                                type: 'professional',
                                feedback: 'Отличный отчет: конкретно, с проблемами и запросом помощи.'
                            },
                            {
                                text: '😰 "Ничего не успеваю, всё очень сложно..."',
                                nextScene: 'task3_result_bad',
                                type: 'inappropriate',
                                feedback: 'Нытье без конкретики не поможет.'
                            },
                            {
                                text: '📝 "Отчет: задача1 - 100%, задача2 - 50%, задача3 - 0%"',
                                nextScene: 'task3_result_ok',
                                type: 'formal',
                                feedback: 'Нормально, но хорошо бы добавить комментарии.'
                            }
                        ]
                    }
                ]
            },
            
            // === ЗАДАНИЕ 4: Конфликтная ситуация ===
            {
                id: 'task4_conflict',
                background: 'chat',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Задание 4. Коллега ошибся в коде, из-за чего у тебя все сломалось.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Задача',
                        text: 'Твоя реакция?',
                        choices: [
                            {
                                text: '😠 "Ты сломал продакшен! Как так можно?!"',
                                nextScene: 'task4_result_bad',
                                type: 'inappropriate',
                                feedback: 'Агрессия только усугубит ситуацию.'
                            },
                            {
                                text: '🤝 "Слушай, у меня упало после твоего коммита. Давай вместе посмотрим, что пошло не так?"',
                                nextScene: 'task4_result_good',
                                type: 'professional',
                                feedback: 'Идеально! Командный подход и желание помочь.'
                            },
                            {
                                text: '😶 Промолчать и самому всё чинить',
                                nextScene: 'task4_result_ok',
                                type: 'inappropriate',
                                feedback: 'Молчание не решит проблему, а коллега может повторить ошибку.'
                            }
                        ]
                    }
                ]
            },
            
            // === ЗАДАНИЕ 5: Обратная связь ===
            {
                id: 'task5_feedback',
                background: 'chat',
                characters: ['nova', 'hr'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Задание 5. HR просит дать обратную связь о прошедшем спринте.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'София',
                        text: 'Как тебе работалось в этом спринте?',
                        choices: [
                            {
                                text: '😎 "Всё супер, ребята молодцы!"',
                                nextScene: 'task5_result_ok',
                                type: 'friendly',
                                feedback: 'Позитивно, но неконструктивно.'
                            },
                            {
                                text: '📋 "Хорошо поработали. Из проблем: не хватило времени на тесты. Предлагаю закладывать больше времени на QA"',
                                nextScene: 'task5_result_good',
                                type: 'professional',
                                feedback: 'Конструктивная обратная связь с предложением.'
                            },
                            {
                                text: '😠 "Всё ужасно, ничего не успели из-за плохой организации"',
                                nextScene: 'task5_result_bad',
                                type: 'inappropriate',
                                feedback: 'Негатив без предложений бесполезен.'
                            }
                        ]
                    }
                ]
            },
            
            // === ЗАДАНИЕ 6: Помощь новичку ===
            {
                id: 'task6_help_newbie',
                background: 'chat',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Задание 6. К тебе в чат пришел новый стажер с вопросом.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Стажер',
                        text: 'Извините, я тут первый день... Ничего не понимаю. Как настроить окружение?',
                        choices: [
                            {
                                text: '👨‍🏫 "Привет! Загляни в README, там всё описано. Если будут вопросы после этого - пиши"',
                                nextScene: 'task6_result_good',
                                type: 'professional',
                                feedback: 'Дружелюбно и с направлением к документации.'
                            },
                            {
                                text: '😤 "Читай документацию, там всё есть"',
                                nextScene: 'task6_result_bad',
                                type: 'inappropriate',
                                feedback: 'Грубовато. Стажер может испугаться.'
                            },
                            {
                                text: '😊 "О, привет! Давай созвонимся, покажу"',
                                nextScene: 'task6_result_ok',
                                type: 'friendly',
                                feedback: 'Очень дружелюбно, но лучше сначала отправить к документации - так стажер научится самостоятельности.'
                            }
                        ]
                    }
                ]
            },
            
            // === ЗАДАНИЕ 7: Критика идеи ===
            {
                id: 'task7_critique',
                background: 'chat',
                characters: ['nova', 'timlid'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Задание 7. Максим предложил идею, которая тебе кажется не очень.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Максим',
                        text: 'Предлагаю переписать весь легаси на новом стеке за месяц!',
                        choices: [
                            {
                                text: '😕 "Идея так себе. Это нереально за месяц"',
                                nextScene: 'task7_result_bad',
                                type: 'inappropriate',
                                feedback: 'Критика без аргументов.'
                            },
                            {
                                text: '📊 "Максим, идея интересная. Давай прикинем риски: месяц очень сжатый срок, может упасть качество. Может, начнем с ключевых модулей?"',
                                nextScene: 'task7_result_good',
                                type: 'professional',
                                feedback: 'Конструктивная критика с альтернативой!'
                            },
                            {
                                text: '😶 Промолчать, но потом сделать по-своему',
                                nextScene: 'task7_result_ok',
                                type: 'inappropriate',
                                feedback: 'Лучше обсудить открыто.'
                            }
                        ]
                    }
                ]
            },
            
            // === ИТОГИ ===
            {
                id: 'final_results',
                background: 'office',
                characters: ['nova', 'hr', 'timlid'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Поздравляю! Ты прошел все задания блока "Стиль общения"!',
                        emotion: 'laugh',
                        choices: null
                    },
                    {
                        speaker: 'София',
                        text: 'Давай посмотрим, как ты справился.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Итоги',
                        text: this.getResultsText.bind(this),
                        choices: [
                            {
                                text: 'Пройти заново',
                                nextScene: 'intro'
                            },
                            {
                                text: 'Вернуться в главное меню',
                                nextScene: 'back_to_menu',
                                action: 'menu'
                            }
                        ]
                    }
                ]
            }
        ];
    }
    
    // Динамический текст результатов
    getResultsText() {
        const total = this.score.total || 1;
        const professional = Math.round((this.score.professional / total) * 100) || 0;
        const friendly = Math.round((this.score.friendly / total) * 100) || 0;
        const inappropriate = Math.round((this.score.inappropriate / total) * 100) || 0;
        
        let recommendation = '';
        if (professional > 70) {
            recommendation = 'Отлично! Ты отлично понимаешь корпоративную культуру.';
        } else if (professional > 40) {
            recommendation = 'Хорошо, но есть куда расти. Старайся быть конструктивнее.';
        } else {
            recommendation = 'Обрати внимание на тон общения. Избегай агрессии и будь конкретнее.';
        }
        
        return `📊 Твоя статистика:
        
✅ Профессиональных ответов: ${this.score.professional} (${professional}%)
😊 Дружелюбных: ${this.score.friendly} (${friendly}%)
⚠️ Неуместных: ${this.score.inappropriate} (${inappropriate}%)

${recommendation}`;
    }
    
    // === МЕТОДЫ ДЛЯ РАБОТЫ (копируем из novel.js с небольшими изменениями) ===
    
    loadSceneById(sceneId) {
        console.log(`🔄 Загрузка сцены: "${sceneId}"`);
        
        const scene = this.story.find(s => s.id === sceneId);
        if (!scene) {
            console.error(`❌ Сцена ${sceneId} не найдена`);
            return;
        }
        
        this.currentSceneId = sceneId;
        this.currentSceneIndex = this.story.indexOf(scene);
        this.currentDialogIndex = 0;
        
        this.updateBackground(scene.background);
        this.updateCharacters(scene.characters);
        
        setTimeout(() => {
            this.showCurrentDialog();
        }, 500);
    }
    
    showCurrentDialog() {
        const scene = this.story[this.currentSceneIndex];
        const dialog = scene.dialogs[this.currentDialogIndex];
        
        if (!dialog) return;
        
        this.stopCurrentAnimation();
        this.elements.speakerName.textContent = dialog.speaker;
        
        // Добавляем в историю
        this.addToHistory(dialog.speaker, dialog.text);
        
        // Обработка выбора
        if (dialog.choices && dialog.choices.length > 0) {
            this.showTextInstantly(dialog.text);
            setTimeout(() => {
                this.showChoices(dialog.choices);
            }, 300);
        } else {
            this.typeText(dialog.text);
        }
    }
    
    showChoices(choices) {
        this.elements.choicesContainer.innerHTML = '';
        this.elements.choicesContainer.classList.add('active');
        
        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            
            // Добавляем подсказку с номером
            const keyBadge = document.createElement('span');
            keyBadge.className = 'key-badge';
            keyBadge.textContent = index + 1;
            keyBadge.style.cssText = `
                display: inline-block;
                width: 22px;
                height: 22px;
                background: rgba(0, 210, 255, 0.3);
                border: 1px solid #00d2ff;
                border-radius: 4px;
                text-align: center;
                line-height: 22px;
                font-size: 12px;
                margin-right: 8px;
                color: #00d2ff;
            `;
            
            button.appendChild(keyBadge);
            button.appendChild(document.createTextNode(choice.text));
            
            button.addEventListener('click', () => {
                this.handleChoice(choice);
            });
            
            this.elements.choicesContainer.appendChild(button);
        });
    }
    
    handleChoice(choice) {
        this.elements.choicesContainer.classList.remove('active');
        
        // Обновляем счетчик
        if (choice.type) {
            this.score[choice.type] = (this.score[choice.type] || 0) + 1;
            this.score.total++;
        }
        
        // Показываем обратную связь
        if (choice.feedback) {
            this.showFeedback(choice.feedback);
        }
        
        // Переход к следующей сцене
        setTimeout(() => {
            if (choice.nextScene === 'back_to_menu') {
                window.location.href = 'index.html';
            } else {
                this.loadSceneById(choice.nextScene);
            }
        }, 500);
    }
    
    showFeedback(message) {
        const feedback = document.createElement('div');
        feedback.className = 'feedback-message';
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 30%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            border: 2px solid #00d2ff;
            color: white;
            padding: 15px 30px;
            border-radius: 15px;
            font-size: 1.1rem;
            z-index: 1000;
            box-shadow: 0 0 30px rgba(0, 210, 255, 0.3);
            animation: feedbackAppear 0.3s ease, feedbackDisappear 0.3s ease 2.7s forwards;
        `;
        
        document.body.appendChild(feedback);
        setTimeout(() => feedback.remove(), 3000);
    }
    
    // Остальные методы копируем из novel.js:
    // typeText(), stopCurrentAnimation(), showTextInstantly(), 
    // updateBackground(), updateCharacters(), addToHistory(),
    // setupEventListeners(), handleKeyPress(), и т.д.
    
    // Для краткости я не копирую все методы, но в реальном файле 
    // нужно скопировать все методы из novel.js, которые отвечают за:
    // - печать текста
    // - обновление фона и персонажей
    // - журнал диалогов
    // - обработку клавиш
    // - меню паузы
    // - анимации
    
    typeText(text) {
        // Копируем из novel.js
        if (this.isTyping) return;
        
        this.isTyping = true;
        this.elements.dialogText.innerHTML = '';
        this.elements.typingIndicator.style.display = 'block';
        
        let i = 0;
        const typeCharacter = () => {
            if (i < text.length) {
                this.elements.dialogText.innerHTML += text.charAt(i);
                i++;
            } else {
                this.finishTyping();
            }
        };
        
        this.startTypingInterval(typeCharacter);
    }
    
    startTypingInterval(callback) {
        if (this.typingInterval) clearInterval(this.typingInterval);
        this.typingInterval = setInterval(callback, this.dialogSpeed);
    }
    
    finishTyping() {
        this.isTyping = false;
        this.stopCurrentAnimation();
        this.elements.typingIndicator.style.display = 'none';
    }
    
    stopCurrentAnimation() {
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
            this.typingInterval = null;
        }
    }
    
    showTextInstantly(text) {
        this.elements.dialogText.innerHTML = text;
        this.elements.typingIndicator.style.display = 'none';
        this.stopCurrentAnimation();
    }
    
    updateBackground(bgName) {
        const bgElement = this.elements.background;
        const gradients = {
            'office': 'linear-gradient(180deg, #2c3e50 0%, #3498db 100%)',
            'chat': 'linear-gradient(135deg, #1e1e2f 0%, #2a2a40 100%)',
            'meeting': 'linear-gradient(180deg, #1a2639 0%, #2c3e50 100%)'
        };
        
        bgElement.style.opacity = '0';
        setTimeout(() => {
            bgElement.style.background = gradients[bgName] || gradients.office;
            bgElement.style.opacity = '1';
        }, 300);
    }
    
    updateCharacters(characterIds) {
        const container = this.elements.charactersContainer;
        container.innerHTML = '';
        
        if (!characterIds || characterIds.length === 0) return;
        
        characterIds.forEach((charId, index) => {
            const charDiv = document.createElement('div');
            charDiv.className = `character ${charId}`;
            charDiv.id = `character-${charId}`;
            
            const placeholder = document.createElement('div');
            placeholder.className = 'character-placeholder';
            
            const emojis = {
                'nova': '👩‍💼',
                'timlid': '👨‍💼',
                'hr': '👩‍💼',
                'sysadmin': '👨‍🔧',
                'senior_dev': '👩‍💻'
            };
            placeholder.textContent = emojis[charId] || '👤';
            
            charDiv.appendChild(placeholder);
            container.appendChild(charDiv);
            
            setTimeout(() => {
                charDiv.classList.add('active');
            }, index * 200);
        });
    }
    
    addToHistory(speaker, text) {
        const entry = {
            speaker: speaker,
            text: text,
            timestamp: new Date().toLocaleTimeString()
        };
        this.dialogHistory.push(entry);
    }
    
    setupEventListeners() {
        // Клик для продолжения
        document.addEventListener('click', (e) => {
            if (e.target.closest('.choice-btn')) return;
            if (e.target.closest('.dialog-controls')) return;
            
            if (!this.isTyping && !this.elements.choicesContainer.classList.contains('active')) {
                this.nextDialog();
            }
        });
        
        // Клавиатура
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Кнопки управления
        this.elements.menuBtn.addEventListener('click', () => this.togglePauseMenu());
        this.elements.continueBtn.addEventListener('click', () => this.togglePauseMenu());
        this.elements.mainmenuBtn.addEventListener('click', () => window.location.href = 'index.html');
        this.elements.restartBtn.addEventListener('click', () => {
            if (confirm('Начать блок заново?')) {
                this.score = { professional: 0, friendly: 0, inappropriate: 0, total: 0 };
                this.loadSceneById('intro');
                this.togglePauseMenu();
            }
        });
        
        // Журнал
        this.elements.logBtn.addEventListener('click', () => this.toggleDialogLog());
        this.elements.closeLog.addEventListener('click', () => this.toggleDialogLog());
    }
    
    handleKeyPress(e) {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (!this.isTyping && !this.elements.choicesContainer.classList.contains('active')) {
                this.nextDialog();
            }
        }
        
        if (e.key === 'Escape') {
            if (!this.elements.pauseMenu.classList.contains('hidden')) {
                this.togglePauseMenu();
            }
        }
        
        // Цифры для выбора
        if (/^[1-9]$/.test(e.key) && this.elements.choicesContainer.classList.contains('active')) {
            const index = parseInt(e.key) - 1;
            const choices = this.elements.choicesContainer.children;
            if (choices[index]) {
                choices[index].click();
            }
        }
    }
    
    nextDialog() {
        const scene = this.story[this.currentSceneIndex];
        
        if (this.isTyping) {
            const dialog = scene.dialogs[this.currentDialogIndex];
            this.showTextInstantly(dialog.text);
            return;
        }
        
        this.currentDialogIndex++;
        
        if (this.currentDialogIndex < scene.dialogs.length) {
            this.showCurrentDialog();
        }
    }
    
    togglePauseMenu() {
        this.elements.pauseMenu.classList.toggle('hidden');
    }
    
    toggleDialogLog() {
        this.elements.dialogLog.classList.toggle('hidden');
        if (!this.elements.dialogLog.classList.contains('hidden')) {
            this.updateLogDisplay();
        }
    }
    
    updateLogDisplay() {
        this.elements.logContent.innerHTML = '';
        this.dialogHistory.forEach(entry => {
            const div = document.createElement('div');
            div.className = 'log-entry';
            div.innerHTML = `
                <strong style="color: #00d2ff">${entry.speaker}</strong>
                <span style="color: rgba(255,255,255,0.5); font-size: 0.8rem; margin-left: 10px;">${entry.timestamp}</span>
                <p style="margin: 5px 0 15px;">${entry.text}</p>
            `;
            this.elements.logContent.appendChild(div);
        });
    }
    
    preloadImages() {
        console.log('Предзагрузка изображений...');
    }
    
    showInitialAnimations() {
        const dialogWindow = document.querySelector('.dialog-window');
        dialogWindow.style.transform = 'translateY(100%)';
        setTimeout(() => {
            dialogWindow.style.transition = 'transform 0.8s ease';
            dialogWindow.style.transform = 'translateY(0)';
        }, 500);
    }
    
    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes feedbackAppear {
                from { opacity: 0; transform: translate(-50%, -30%); }
                to { opacity: 1; transform: translate(-50%, -50%); }
            }
            @keyframes feedbackDisappear {
                to { opacity: 0; transform: translate(-50%, -70%); }
            }
            .feedback-message {
                position: fixed;
                z-index: 10000;
                text-align: center;
            }
        `;
        document.head.appendChild(style);
    }
}