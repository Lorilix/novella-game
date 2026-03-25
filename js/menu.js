// Обновлённый menu.js для новеллы

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 NeoCode: Первый день - загружен');
    
    const titleScreen = document.getElementById('title-screen');
    const mainMenu = document.getElementById('main-menu');
    const startButton = document.getElementById('start-button');
    
    // Убедимся, что кнопка существует
    if (!startButton) {
        console.error('Кнопка "Начать первый день" не найдена!');
        return;
    }
    
    // Эффект набора текста для заголовка
    const title = document.querySelector('.game-title');
    if (title) {
        const originalText = title.textContent;
        title.textContent = '';
        
        let i = 0;
        const typeWriter = setInterval(() => {
            if (i < originalText.length) {
                title.textContent += originalText.charAt(i);
                i++;
            } else {
                clearInterval(typeWriter);
                // Показываем кнопку после анимации текста
                startButton.style.opacity = '1';
                startButton.style.transform = 'translateY(0)';
                startButton.style.pointerEvents = 'auto'; // Убеждаемся, что кнопка кликабельна
            }
        }, 100);
    }
    
    // Изначально скрываем кнопку, но делаем её кликабельной
    startButton.style.opacity = '0';
    startButton.style.transform = 'translateY(20px)';
    startButton.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    startButton.style.pointerEvents = 'auto'; // Важно: кнопка должна быть кликабельна даже когда невидима
    startButton.style.cursor = 'pointer';
    startButton.style.position = 'relative'; // Убеждаемся, что кнопка правильно позиционирована
    startButton.style.zIndex = '100'; // Высокий z-index, чтобы быть поверх других элементов
    
    // Клик по кнопке "Начать первый день"
    startButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Кнопка нажата!');
        
        // Анимация исчезновения титульного экрана
        titleScreen.style.opacity = '0';
        titleScreen.style.transform = 'scale(0.9)';
        titleScreen.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            titleScreen.classList.add('hidden');
            mainMenu.classList.remove('hidden');
            
            // Анимация появления меню
            mainMenu.style.opacity = '0';
            mainMenu.style.transform = 'translateY(30px)';
            mainMenu.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                mainMenu.style.opacity = '1';
                mainMenu.style.transform = 'translateY(0)';
            }, 100);
        }, 800);
        
        // Звук клика (если добавим звуки)
        playSound('click');
    });
    
    // Навигация по главам
    const chapters = document.querySelectorAll('.story-chapter:not(.disabled) .chapter-card');
    chapters.forEach(chapter => {
        chapter.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const chapterId = this.closest('.story-chapter')?.id;
            
            // Анимация выбора главы
            this.style.transform = 'scale(0.95)';
            this.style.backgroundColor = 'rgba(0, 210, 255, 0.2)';
            
            setTimeout(() => {
                // Здесь будет переход на страницу главы
                console.log(`Запуск главы: ${chapterId || 'unknown'}`);
                
                // Переходим на novel.html
                window.location.href = 'novel.html';
            }, 300);
        });
        
        // Добавляем эффект при наведении
        chapter.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // Запуск по нажатию Enter
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault(); // Предотвращаем возможные побочные эффекты
            
            // Проверяем, виден ли титульный экран (не скрыт)
            if (titleScreen && !titleScreen.classList.contains('hidden')) {
                console.log('Enter нажат на титульном экране');
                startButton.click();
            }
            // Если титульный экран скрыт, но главное меню видимо, можно добавить другую логику
            else if (mainMenu && !mainMenu.classList.contains('hidden')) {
                console.log('Enter нажат в главном меню');
                // Здесь можно, например, выбрать первую доступную главу
                const firstChapter = document.querySelector('.story-chapter:not(.disabled) .chapter-card');
                if (firstChapter) {
                    firstChapter.click();
                }
            }
        }
    });
    
    // Функция для звуков (заглушка)
    function playSound(type) {
        // Позже можно добавить реальные звуки
        console.log(`Проигрываем звук: ${type}`);
    }
    
    // Случайные эффекты на титульном экране
    const decorElement = document.querySelector('.title-decoration');
    if (decorElement) {
        const decorations = ['✨', '🌟', '💫', '⚡', '🎮', '👾', '🚀'];
        
        setInterval(() => {
            const stars = document.createElement('div');
            stars.style.position = 'absolute';
            stars.style.left = Math.random() * 100 + '%';
            stars.style.top = Math.random() * 100 + '%';
            stars.style.fontSize = (Math.random() * 20 + 10) + 'px';
            stars.style.opacity = '0.7';
            stars.style.pointerEvents = 'none'; // Чтобы звёзды не перекрывали клики
            stars.textContent = decorations[Math.floor(Math.random() * decorations.length)];
            stars.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;
            
            decorElement.appendChild(stars);
            
            // Удаляем через время
            setTimeout(() => {
                if (stars.parentNode) {
                    stars.remove();
                }
            }, 3000);
        }, 800);
    }
});