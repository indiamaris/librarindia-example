export class Card {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      variant: 'default',
      interactive: false,
      loading: false,
      media: null,
      actions: [],
      ...options
    };
    
    this.init();
  }

  init() {
    this.setupClasses();
    this.setupMedia();
    this.setupActions();
    this.setupEventListeners();
    
    if (this.options.loading) {
      this.setLoading(true);
    }
  }

  setupClasses() {
    const classes = ['librarindia-card'];
    
    // Variante
    if (this.options.variant && this.options.variant !== 'default') {
      classes.push(`librarindia-card--${this.options.variant}`);
    }
    
    // Interativo
    if (this.options.interactive) {
      classes.push('librarindia-card--interactive');
    }
    
    // Loading
    if (this.options.loading) {
      classes.push('librarindia-card--loading');
    }
    
    this.element.className = classes.join(' ');
  }

  setupMedia() {
    if (!this.options.media) return;
    
    const mediaContainer = this.element.querySelector('.librarindia-card__media');
    if (!mediaContainer) return;
    
    if (typeof this.options.media === 'string') {
      // URL de imagem
      const img = document.createElement('img');
      img.src = this.options.media;
      img.alt = this.options.mediaAlt || 'Card media';
      mediaContainer.appendChild(img);
    } else if (this.options.media.element) {
      // Elemento DOM
      mediaContainer.appendChild(this.options.media.element);
    }
    
    // Overlay com título se especificado
    if (this.options.media.overlay) {
      const overlay = document.createElement('div');
      overlay.className = 'librarindia-card__media-overlay';
      
      if (this.options.media.overlay.title) {
        const title = document.createElement('h3');
        title.className = 'librarindia-card__media-title';
        title.textContent = this.options.media.overlay.title;
        overlay.appendChild(title);
      }
      
      mediaContainer.appendChild(overlay);
    }
  }

  setupActions() {
    if (!this.options.actions || this.options.actions.length === 0) return;
    
    let actionsContainer = this.element.querySelector('.librarindia-card__actions');
    if (!actionsContainer) {
      actionsContainer = document.createElement('div');
      actionsContainer.className = 'librarindia-card__actions';
      this.element.appendChild(actionsContainer);
    }
    
    this.options.actions.forEach(action => {
      const actionElement = this.createActionElement(action);
      actionsContainer.appendChild(actionElement);
    });
  }

  createActionElement(action) {
    if (typeof action === 'string') {
      // Texto simples
      const span = document.createElement('span');
      span.textContent = action;
      return span;
    } else if (action.element) {
      // Elemento DOM
      return action.element;
    } else if (action.type === 'button') {
      // Botão
      const button = document.createElement('button');
      button.textContent = action.text;
      button.className = `librarindia-btn librarindia-btn--${action.variant || 'primary'}`;
      
      if (action.onClick) {
        button.addEventListener('click', action.onClick);
      }
      
      return button;
    } else if (action.type === 'link') {
      // Link
      const link = document.createElement('a');
      link.textContent = action.text;
      link.href = action.href || '#';
      link.className = `librarindia-btn librarindia-btn--${action.variant || 'text'}`;
      
      if (action.onClick) {
        link.addEventListener('click', action.onClick);
      }
      
      return link;
    }
    
    return document.createElement('div');
  }

  setupEventListeners() {
    if (this.options.interactive) {
      this.element.addEventListener('click', this.handleClick.bind(this));
      this.element.addEventListener('keydown', this.handleKeyDown.bind(this));
      this.element.setAttribute('tabindex', '0');
      this.element.setAttribute('role', 'button');
    }
  }

  handleClick(e) {
    if (!this.options.interactive) return;
    
    // Emitir evento customizado
    const event = new CustomEvent('librarindia:card:click', {
      detail: { card: this, originalEvent: e }
    });
    this.element.dispatchEvent(event);
  }

  handleKeyDown(e) {
    if (!this.options.interactive) return;
    
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.element.click();
    }
  }

  setLoading(loading) {
    this.options.loading = loading;
    
    if (loading) {
      this.element.classList.add('librarindia-card--loading');
      this.showSkeleton();
    } else {
      this.element.classList.remove('librarindia-card--loading');
      this.hideSkeleton();
    }
  }

  showSkeleton() {
    const content = this.element.querySelector('.librarindia-card__content');
    if (!content) return;
    
    // Limpar conteúdo existente
    const existingSkeleton = content.querySelector('.librarindia-card__skeleton-container');
    if (existingSkeleton) return;
    
    const skeletonContainer = document.createElement('div');
    skeletonContainer.className = 'librarindia-card__skeleton-container';
    
    // Criar elementos skeleton
    const titleSkeleton = document.createElement('div');
    titleSkeleton.className = 'librarindia-card__skeleton librarindia-card__skeleton--title';
    
    const textSkeleton1 = document.createElement('div');
    textSkeleton1.className = 'librarindia-card__skeleton librarindia-card__skeleton--text';
    
    const textSkeleton2 = document.createElement('div');
    textSkeleton2.className = 'librarindia-card__skeleton librarindia-card__skeleton--text';
    
    skeletonContainer.appendChild(titleSkeleton);
    skeletonContainer.appendChild(textSkeleton1);
    skeletonContainer.appendChild(textSkeleton2);
    
    content.appendChild(skeletonContainer);
  }

  hideSkeleton() {
    const skeletonContainer = this.element.querySelector('.librarindia-card__skeleton-container');
    if (skeletonContainer) {
      skeletonContainer.remove();
    }
  }

  setInteractive(interactive) {
    this.options.interactive = interactive;
    
    if (interactive) {
      this.element.classList.add('librarindia-card--interactive');
      this.element.setAttribute('tabindex', '0');
      this.element.setAttribute('role', 'button');
    } else {
      this.element.classList.remove('librarindia-card--interactive');
      this.element.removeAttribute('tabindex');
      this.element.removeAttribute('role');
    }
  }

  setVariant(variant) {
    this.options.variant = variant;
    
    // Remover variante anterior
    this.element.classList.forEach(className => {
      if (className.startsWith('librarindia-card--') && 
          !['librarindia-card--interactive', 'librarindia-card--loading'].includes(className)) {
        this.element.classList.remove(className);
      }
    });
    
    // Adicionar nova variante
    if (variant !== 'default') {
      this.element.classList.add(`librarindia-card--${variant}`);
    }
  }

  addAction(action) {
    this.options.actions.push(action);
    
    let actionsContainer = this.element.querySelector('.librarindia-card__actions');
    if (!actionsContainer) {
      actionsContainer = document.createElement('div');
      actionsContainer.className = 'librarindia-card__actions';
      this.element.appendChild(actionsContainer);
    }
    
    const actionElement = this.createActionElement(action);
    actionsContainer.appendChild(actionElement);
  }

  removeAction(actionIndex) {
    if (actionIndex < 0 || actionIndex >= this.options.actions.length) return;
    
    this.options.actions.splice(actionIndex, 1);
    
    const actionsContainer = this.element.querySelector('.librarindia-card__actions');
    if (actionsContainer) {
      const actionElements = actionsContainer.children;
      if (actionElements[actionIndex]) {
        actionElements[actionIndex].remove();
      }
    }
  }

  setMedia(media) {
    this.options.media = media;
    
    let mediaContainer = this.element.querySelector('.librarindia-card__media');
    if (!mediaContainer) {
      mediaContainer = document.createElement('div');
      mediaContainer.className = 'librarindia-card__media';
      this.element.insertBefore(mediaContainer, this.element.firstChild);
    }
    
    // Limpar conteúdo existente
    mediaContainer.innerHTML = '';
    
    // Configurar nova mídia
    this.setupMedia();
  }

  // Métodos estáticos para criação rápida
  static create(options = {}) {
    const card = document.createElement('div');
    return new Card(card, options);
  }

  static createWithContent(content, options = {}) {
    const card = document.createElement('div');
    card.innerHTML = `
      <div class="librarindia-card__content">
        ${content}
      </div>
    `;
    return new Card(card, options);
  }

  static createWithHeader(title, subtitle = '', options = {}) {
    const card = document.createElement('div');
    card.innerHTML = `
      <div class="librarindia-card__header">
        <h3 class="librarindia-card__title">${title}</h3>
        ${subtitle ? `<p class="librarindia-card__subtitle">${subtitle}</p>` : ''}
      </div>
      <div class="librarindia-card__content"></div>
    `;
    return new Card(card, options);
  }

  static createWithMedia(mediaUrl, title, content = '', options = {}) {
    const card = document.createElement('div');
    card.innerHTML = `
      <div class="librarindia-card__media">
        <img src="${mediaUrl}" alt="${title}">
        <div class="librarindia-card__media-overlay">
          <h3 class="librarindia-card__media-title">${title}</h3>
        </div>
      </div>
      <div class="librarindia-card__content">
        ${content}
      </div>
    `;
    return new Card(card, { ...options, media: { element: card.querySelector('img') } });
  }

  // Destruir instância
  destroy() {
    if (this.options.interactive) {
      this.element.removeEventListener('click', this.handleClick);
      this.element.removeEventListener('keydown', this.handleKeyDown);
    }
    
    // Remover classes
    this.element.className = '';
    
    // Limpar referências
    this.element = null;
  }
}

// Auto-inicialização para elementos com data-librarindia="card"
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('[data-librarindia="card"]');
  cards.forEach(card => {
    const options = {
      variant: card.dataset.variant || 'default',
      interactive: card.dataset.interactive === 'true',
      loading: card.dataset.loading === 'true'
    };
    
    new Card(card, options);
  });
});
