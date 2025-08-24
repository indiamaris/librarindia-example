export class Button {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      variant: 'primary',
      size: 'medium',
      disabled: false,
      loading: false,
      iconOnly: false,
      ...options
    };
    
    this.init();
  }

  init() {
    this.setupClasses();
    this.setupEventListeners();
    this.setupRipple();
    
    if (this.options.loading) {
      this.setLoading(true);
    }
  }

  setupClasses() {
    const classes = ['librarindia-btn'];
    
    // Variante
    if (this.options.variant) {
      classes.push(`librarindia-btn--${this.options.variant}`);
    }
    
    // Tamanho
    if (this.options.size && this.options.size !== 'medium') {
      classes.push(`librarindia-btn--${this.options.size}`);
    }
    
    // Ícone único
    if (this.options.iconOnly) {
      classes.push('librarindia-btn--icon-only');
    }
    
    // Estado de loading
    if (this.options.loading) {
      classes.push('librarindia-btn--loading');
    }
    
    this.element.className = classes.join(' ');
  }

  setupEventListeners() {
    this.element.addEventListener('click', this.handleClick.bind(this));
    this.element.addEventListener('mousedown', this.handleMouseDown.bind(this));
    this.element.addEventListener('keydown', this.handleKeyDown.bind(this));
  }

  setupRipple() {
    this.element.addEventListener('mousedown', (e) => {
      if (this.options.disabled || this.options.loading) return;
      
      const ripple = document.createElement('span');
      const rect = this.element.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.className = 'librarindia-btn__ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      this.element.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  }

  handleClick(e) {
    if (this.options.disabled || this.options.loading) {
      e.preventDefault();
      return;
    }
    
    // Emitir evento customizado
    const event = new CustomEvent('librarindia:button:click', {
      detail: { button: this, originalEvent: e }
    });
    this.element.dispatchEvent(event);
  }

  handleMouseDown(e) {
    if (this.options.disabled || this.options.loading) return;
    
    this.element.style.transform = 'scale(0.98)';
    setTimeout(() => {
      this.element.style.transform = '';
    }, 150);
  }

  handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.element.click();
    }
  }

  setLoading(loading) {
    this.options.loading = loading;
    
    if (loading) {
      this.element.classList.add('librarindia-btn--loading');
      this.element.disabled = true;
      
      // Adicionar spinner se não existir
      if (!this.element.querySelector('.librarindia-btn__spinner')) {
        const spinner = document.createElement('div');
        spinner.className = 'librarindia-btn__spinner';
        this.element.appendChild(spinner);
      }
    } else {
      this.element.classList.remove('librarindia-btn--loading');
      this.element.disabled = false;
      
      // Remover spinner
      const spinner = this.element.querySelector('.librarindia-btn__spinner');
      if (spinner) {
        spinner.remove();
      }
    }
  }

  setDisabled(disabled) {
    this.options.disabled = disabled;
    this.element.disabled = disabled;
    
    if (disabled) {
      this.element.classList.add('librarindia-btn--disabled');
    } else {
      this.element.classList.remove('librarindia-btn--disabled');
    }
  }

  setVariant(variant) {
    this.options.variant = variant;
    
    // Remover variante anterior
    this.element.classList.forEach(className => {
      if (className.startsWith('librarindia-btn--') && 
          !['librarindia-btn--small', 'librarindia-btn--large', 'librarindia-btn--icon-only'].includes(className)) {
        this.element.classList.remove(className);
      }
    });
    
    // Adicionar nova variante
    this.element.classList.add(`librarindia-btn--${variant}`);
  }

  setSize(size) {
    this.options.size = size;
    
    // Remover tamanho anterior
    this.element.classList.remove('librarindia-btn--small', 'librarindia-btn--large');
    
    // Adicionar novo tamanho
    if (size !== 'medium') {
      this.element.classList.add(`librarindia-btn--${size}`);
    }
  }

  // Métodos estáticos para criação rápida
  static create(options = {}) {
    const button = document.createElement('button');
    return new Button(button, options);
  }

  static createLink(options = {}) {
    const link = document.createElement('a');
    link.href = options.href || '#';
    return new Button(link, options);
  }

  static createIconButton(icon, options = {}) {
    const button = document.createElement('button');
    button.innerHTML = icon;
    return new Button(button, { ...options, iconOnly: true });
  }

  // Destruir instância
  destroy() {
    this.element.removeEventListener('click', this.handleClick);
    this.element.removeEventListener('mousedown', this.handleMouseDown);
    this.element.removeEventListener('keydown', this.handleKeyDown);
    
    // Remover classes
    this.element.className = '';
    
    // Limpar referências
    this.element = null;
  }
}

// Auto-inicialização para elementos com data-librarindia="button"
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('[data-librarindia="button"]');
  buttons.forEach(button => {
    const options = {
      variant: button.dataset.variant || 'primary',
      size: button.dataset.size || 'medium',
      disabled: button.dataset.disabled === 'true',
      loading: button.dataset.loading === 'true',
      iconOnly: button.dataset.iconOnly === 'true'
    };
    
    new Button(button, options);
  });
});
