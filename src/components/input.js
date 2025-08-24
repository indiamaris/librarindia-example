export class Input {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      type: 'text',
      variant: 'outlined',
      size: 'medium',
      required: false,
      disabled: false,
      placeholder: '',
      label: '',
      icon: '',
      suffix: '',
      helpText: '',
      maxLength: null,
      pattern: null,
      validation: null,
      ...options
    };
    
    this.isValid = true;
    this.errorMessage = '';
    this.originalValue = '';
    
    this.init();
  }

  init() {
    this.createWrapper();
    this.setupInput();
    this.setupLabel();
    this.setupIcon();
    this.setupSuffix();
    this.setupValidation();
    this.setupEventListeners();
    this.setupCounter();
    
    if (this.options.helpText) {
      this.setupHelpText();
    }
  }

  createWrapper() {
    // Criar wrapper se não existir
    if (!this.element.parentElement?.classList.contains('librarindia-input-wrapper')) {
      this.wrapper = document.createElement('div');
      this.wrapper.className = 'librarindia-input-wrapper';
      this.element.parentNode.insertBefore(this.wrapper, this.element);
      this.wrapper.appendChild(this.element);
    } else {
      this.wrapper = this.element.parentElement;
    }
  }

  setupInput() {
    const classes = ['librarindia-input'];
    
    // Variante
    if (this.options.variant) {
      classes.push(`librarindia-input--${this.options.variant}`);
    }
    
    // Tamanho
    if (this.options.size && this.options.size !== 'medium') {
      classes.push(`librarindia-input--${this.options.size}`);
    }
    
    // Tipo específico
    if (this.options.type === 'search') {
      classes.push('librarindia-input--search');
    } else if (this.options.type === 'password') {
      classes.push('librarindia-input--password');
    } else if (this.options.type === 'file') {
      classes.push('librarindia-input--file');
    }
    
    // Com ícone
    if (this.options.icon) {
      classes.push('librarindia-input--with-icon');
    }
    
    // Com sufixo
    if (this.options.suffix) {
      classes.push('librarindia-input--with-suffix');
    }
    
    this.element.className = classes.join(' ');
    
    // Atributos
    if (this.options.placeholder) {
      this.element.placeholder = this.options.placeholder;
    }
    
    if (this.options.required) {
      this.element.required = true;
    }
    
    if (this.options.disabled) {
      this.element.disabled = true;
    }
    
    if (this.options.maxLength) {
      this.element.maxLength = this.options.maxLength;
    }
    
    if (this.options.pattern) {
      this.element.pattern = this.options.pattern;
    }
  }

  setupLabel() {
    if (!this.options.label) return;
    
    this.label = document.createElement('label');
    this.label.className = 'librarindia-input__label';
    this.label.textContent = this.options.label;
    this.label.setAttribute('for', this.element.id || this.generateId());
    
    this.wrapper.appendChild(this.label);
  }

  setupIcon() {
    if (!this.options.icon) return;
    
    this.icon = document.createElement('div');
    this.icon.className = 'librarindia-input__icon';
    this.icon.innerHTML = this.options.icon;
    
    this.wrapper.appendChild(this.icon);
  }

  setupSuffix() {
    if (!this.options.suffix) return;
    
    this.suffix = document.createElement('div');
    this.suffix.className = 'librarindia-input__suffix';
    this.suffix.innerHTML = this.options.suffix;
    
    // Se for input de senha, adicionar funcionalidade de toggle
    if (this.options.type === 'password') {
      this.setupPasswordToggle();
    }
    
    this.wrapper.appendChild(this.suffix);
  }

  setupPasswordToggle() {
    this.suffix.style.cursor = 'pointer';
    this.suffix.addEventListener('click', () => {
      const type = this.element.type === 'password' ? 'text' : 'password';
      this.element.type = type;
      
      // Atualizar ícone
      this.suffix.innerHTML = type === 'password' ? '👁️' : '👁️‍🗨️';
    });
  }

  setupValidation() {
    if (this.options.validation) {
      this.validationRules = this.options.validation;
    }
    
    // Validação padrão para campos obrigatórios
    if (this.options.required) {
      this.element.addEventListener('blur', () => {
        this.validate();
      });
    }
    
    // Validação em tempo real
    this.element.addEventListener('input', () => {
      if (this.options.validation) {
        this.validate();
      }
    });
  }

  setupEventListeners() {
    this.element.addEventListener('focus', this.handleFocus.bind(this));
    this.element.addEventListener('blur', this.handleBlur.bind(this));
    this.element.addEventListener('input', this.handleInput.bind(this));
    this.element.addEventListener('change', this.handleChange.bind(this));
  }

  setupCounter() {
    if (!this.options.maxLength) return;
    
    this.counter = document.createElement('div');
    this.counter.className = 'librarindia-input__counter';
    this.wrapper.appendChild(this.counter);
    
    this.updateCounter();
  }

  setupHelpText() {
    this.helpText = document.createElement('div');
    this.helpText.className = 'librarindia-input__help';
    this.helpText.textContent = this.options.helpText;
    this.wrapper.appendChild(this.helpText);
  }

  handleFocus() {
    this.wrapper.classList.add('librarindia-input--focused');
    
    // Emitir evento customizado
    const event = new CustomEvent('librarindia:input:focus', {
      detail: { input: this }
    });
    this.element.dispatchEvent(event);
  }

  handleBlur() {
    this.wrapper.classList.remove('librarindia-input--focused');
    
    if (this.options.validation) {
      this.validate();
    }
    
    // Emitir evento customizado
    const event = new CustomEvent('librarindia:input:blur', {
      detail: { input: this }
    });
    this.element.dispatchEvent(event);
  }

  handleInput() {
    this.updateCounter();
    
    // Emitir evento customizado
    const event = new CustomEvent('librarindia:input:input', {
      detail: { input: this, value: this.element.value }
    });
    this.element.dispatchEvent(event);
  }

  handleChange() {
    // Emitir evento customizado
    const event = new CustomEvent('librarindia:input:change', {
      detail: { input: this, value: this.element.value }
    });
    this.element.dispatchEvent(event);
  }

  updateCounter() {
    if (!this.counter) return;
    
    const current = this.element.value.length;
    const max = this.options.maxLength;
    this.counter.textContent = `${current}/${max}`;
    
    // Mudar cor baseado no uso
    if (current > max * 0.8) {
      this.counter.style.color = 'var(--warning)';
    } else if (current === max) {
      this.counter.style.color = 'var(--error)';
    } else {
      this.counter.style.color = 'var(--text-secondary)';
    }
  }

  validate() {
    let isValid = true;
    let errorMessage = '';
    
    // Validação padrão
    if (this.options.required && !this.element.value.trim()) {
      isValid = false;
      errorMessage = 'Este campo é obrigatório';
    }
    
    // Validação de padrão
    if (this.options.pattern && this.element.value) {
      const regex = new RegExp(this.options.pattern);
      if (!regex.test(this.element.value)) {
        isValid = false;
        errorMessage = 'Formato inválido';
      }
    }
    
    // Validação customizada
    if (this.options.validation && typeof this.options.validation === 'function') {
      const result = this.options.validation(this.element.value);
      if (result !== true) {
        isValid = false;
        errorMessage = result || 'Valor inválido';
      }
    }
    
    this.setValidationState(isValid, errorMessage);
    return isValid;
  }

  setValidationState(isValid, message = '') {
    this.isValid = isValid;
    this.errorMessage = message;
    
    // Atualizar classes
    if (isValid) {
      this.element.classList.remove('librarindia-input--invalid');
      this.wrapper.classList.remove('librarindia-input--error');
    } else {
      this.element.classList.add('librarindia-input--invalid');
      this.wrapper.classList.add('librarindia-input--error');
    }
    
    // Atualizar ou criar mensagem de erro
    this.updateErrorMessage(message);
  }

  updateErrorMessage(message) {
    // Remover mensagem de erro existente
    const existingError = this.wrapper.querySelector('.librarindia-input__error');
    if (existingError) {
      existingError.remove();
    }
    
    if (!message) return;
    
    // Criar nova mensagem de erro
    const errorDiv = document.createElement('div');
    errorDiv.className = 'librarindia-input__error';
    errorDiv.innerHTML = `
      <span class="librarindia-input__error-icon">⚠️</span>
      <span>${message}</span>
    `;
    
    this.wrapper.appendChild(errorDiv);
  }

  setValue(value) {
    this.element.value = value;
    this.updateCounter();
    
    // Emitir evento
    const event = new CustomEvent('librarindia:input:change', {
      detail: { input: this, value }
    });
    this.element.dispatchEvent(event);
  }

  getValue() {
    return this.element.value;
  }

  setDisabled(disabled) {
    this.options.disabled = disabled;
    this.element.disabled = disabled;
    
    if (disabled) {
      this.wrapper.classList.add('librarindia-input--disabled');
    } else {
      this.wrapper.classList.remove('librarindia-input--disabled');
    }
  }

  setRequired(required) {
    this.options.required = required;
    this.element.required = required;
    
    if (required) {
      this.element.setAttribute('required', '');
    } else {
      this.element.removeAttribute('required');
    }
  }

  focus() {
    this.element.focus();
  }

  blur() {
    this.element.blur();
  }

  select() {
    this.element.select();
  }

  generateId() {
    return 'librarindia-input-' + Math.random().toString(36).substr(2, 9);
  }

  // Métodos estáticos para criação rápida
  static create(options = {}) {
    const input = document.createElement('input');
    return new Input(input, options);
  }

  static createTextarea(options = {}) {
    const textarea = document.createElement('textarea');
    textarea.classList.add('librarindia-textarea');
    return new Input(textarea, { ...options, type: 'textarea' });
  }

  static createSelect(options = {}) {
    const select = document.createElement('select');
    select.classList.add('librarindia-select');
    
    if (options.options) {
      options.options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.value;
        optionElement.textContent = option.label;
        select.appendChild(optionElement);
      });
    }
    
    return new Input(select, { ...options, type: 'select' });
  }

  // Destruir instância
  destroy() {
    this.element.removeEventListener('focus', this.handleFocus);
    this.element.removeEventListener('blur', this.handleBlur);
    this.element.removeEventListener('input', this.handleInput);
    this.element.removeEventListener('change', this.handleChange);
    
    // Remover wrapper se foi criado
    if (this.wrapper && this.wrapper.parentNode) {
      this.wrapper.parentNode.insertBefore(this.element, this.wrapper);
      this.wrapper.remove();
    }
    
    // Limpar referências
    this.element = null;
    this.wrapper = null;
  }
}

// Auto-inicialização para elementos com data-librarindia="input"
document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.querySelectorAll('[data-librarindia="input"]');
  inputs.forEach(input => {
    const options = {
      type: input.dataset.type || 'text',
      variant: input.dataset.variant || 'outlined',
      size: input.dataset.size || 'medium',
      required: input.dataset.required === 'true',
      disabled: input.dataset.disabled === 'true',
      placeholder: input.dataset.placeholder || '',
      label: input.dataset.label || '',
      icon: input.dataset.icon || '',
      suffix: input.dataset.suffix || '',
      helpText: input.dataset.helpText || '',
      maxLength: input.dataset.maxLength ? parseInt(input.dataset.maxLength) : null,
      pattern: input.dataset.pattern || null
    };
    
    new Input(input, options);
  });
});
