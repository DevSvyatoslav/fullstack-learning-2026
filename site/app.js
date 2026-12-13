const categoryNames = {
    basics: 'Основы',
    frontend: 'Frontend',
    backend: 'Python / Backend',
    data: 'Базы данных',
    quality: 'Тесты и запуск',
    ai: 'AI',
};

const resourceGrid = document.getElementById('resource-grid');
const searchInput = document.getElementById('search');
const statusMessage = document.getElementById('status-message');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const resourceCount = document.getElementById('resource-count');
const progressCount = document.getElementById('progress-count');
const progressBar = document.getElementById('progress-bar');
const progressFill = document.getElementById('progress-fill');
const storageKey = 'fullstack-learning-2026-completed';

let resources = [];
let activeFilter = 'all';
let completedResources = new Set(
    (localStorage.getItem(storageKey) || '').split(',').filter(Boolean),
);

function updateProgress() {
    const completed = resources.filter((resource) => completedResources.has(resource.id)).length;
    const percentage = resources.length ? Math.round((completed / resources.length) * 100) : 0;

    progressCount.textContent = `${completed} из ${resources.length} отмечено`;
    progressBar.setAttribute('aria-valuenow', String(percentage));
    progressFill.style.width = `${percentage}%`;
}

function createResourceCard(resource) {
    const isComplete = completedResources.has(resource.id);
    const article = document.createElement('article');
    article.className = `resource-card${isComplete ? ' is-complete' : ''}`;

    const top = document.createElement('div');
    top.className = 'resource-top';

    const category = document.createElement('span');
    category.className = 'category-tag';
    category.textContent = resource.label;

    const level = document.createElement('span');
    level.className = 'resource-level';
    level.textContent = resource.level;

    const title = document.createElement('h3');
    title.className = 'resource-title';
    title.textContent = resource.title;

    const description = document.createElement('p');
    description.className = 'resource-description';
    description.textContent = resource.description;

    const actions = document.createElement('div');
    actions.className = 'resource-actions';

    const link = document.createElement('a');
    link.className = 'resource-link';
    link.href = resource.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'Открыть ресурс ↗';

    const completeButton = document.createElement('button');
    completeButton.className = 'complete-button';
    completeButton.type = 'button';
    completeButton.setAttribute('aria-pressed', String(isComplete));
    completeButton.textContent = isComplete ? '✓ Изучено' : 'Отметить';
    completeButton.addEventListener('click', () => {
        if (completedResources.has(resource.id)) {
            completedResources.delete(resource.id);
        } else {
            completedResources.add(resource.id);
        }

        localStorage.setItem(storageKey, [...completedResources].join(','));
        renderResources();
    });

    top.append(category, level);
    actions.append(link, completeButton);
    article.append(top, title, description, actions);
    return article;
}

function renderResources() {
    const query = searchInput.value.trim().toLocaleLowerCase('ru');
    const visibleResources = resources.filter((resource) => {
        const matchesCategory = activeFilter === 'all' || resource.category === activeFilter;
        const searchableText = `${resource.title} ${resource.description} ${resource.label} ${resource.level}`
            .toLocaleLowerCase('ru');
        return matchesCategory && searchableText.includes(query);
    });

    resourceGrid.replaceChildren();
    if (visibleResources.length === 0) {
        const emptyState = document.createElement('p');
        emptyState.className = 'empty-state';
        emptyState.textContent = 'Ничего не найдено. Попробуй другое слово или выбери другую тему.';
        resourceGrid.append(emptyState);
    } else {
        resourceGrid.append(...visibleResources.map(createResourceCard));
    }

    resourceCount.textContent = `${resources.length} ресурсов`;
    updateProgress();
    statusMessage.hidden = true;
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        activeFilter = button.dataset.filter;
        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle('is-active', isActive);
            filterButton.setAttribute('aria-pressed', String(isActive));
        });
        renderResources();
    });
});

document.querySelectorAll('[data-jump-filter]').forEach((link) => {
    link.addEventListener('click', () => {
        const filter = link.dataset.jumpFilter;
        const filterButton = filterButtons.find((button) => button.dataset.filter === filter);
        if (filterButton) filterButton.click();
    });
});

searchInput.addEventListener('input', renderResources);
document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
    }
});

fetch('./resources.json')
    .then((response) => {
        if (!response.ok) throw new Error(`Не удалось загрузить ресурсы (${response.status}).`);
        return response.json();
    })
    .then((data) => {
        if (!Array.isArray(data)) throw new Error('Список ресурсов имеет неверный формат.');
        resources = data;
        renderResources();
    })
    .catch((error) => {
        statusMessage.textContent = `${error.message} Обнови страницу или посмотри ссылки в resources.md.`;
        resourceCount.textContent = 'Не удалось загрузить';
        progressCount.textContent = 'Недоступно';
        progressBar.setAttribute('aria-valuenow', '0');
    });
