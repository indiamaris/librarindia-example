// Importar estilos primeiro
import './components/button.css';
import './components/card.css';
import './components/input.css';
import './styles/global.css';
import './styles/test.css';
import './themes/base-theme.css';
import './themes/dark-theme.css';

// Importar componentes depois
import { Button } from './components/button.js';
import { Card } from './components/card.js';
import { Input } from './components/input.js';
import { ThemeManager, getThemeManager } from './theme-manager.js';

// Classe principal da biblioteca
class LibrarindiaUI {
  constructor() {
    this.components = {
      Button,
      Input,
      Card
    };
    
    this.themeManager = getThemeManager();
    this.version = '1.0.0';
    
    this.init();
  }

  init() {
    // Marcar que a biblioteca foi carregada
    document.documentElement.classList.add('librarindia-ui-loaded');
    
    // Configurar tema inicial
    this.themeManager.enableSmoothTransitions();
    
    // Emitir evento de inicialização
    const event = new CustomEvent('librarindia:init', {
      detail: { library: this }
    });
    document.dispatchEvent(event);
    
    console.log(`🚀 Librarindia UI v${this.version} inicializada!`);
  }

  // Métodos para criar componentes
  createButton(options = {}) {
    return Button.create(options);
  }

  createInput(options = {}) {
    return Input.create(options);
  }

  createCard(options = {}) {
    return Card.create(options);
  }

  // Métodos para gerenciar temas
  setTheme(theme) {
    this.themeManager.setTheme(theme);
  }

  getCurrentTheme() {
    return this.themeManager.getCurrentTheme();
  }

  toggleTheme() {
    this.themeManager.toggleTheme();
  }

  // Métodos para utilitários
  createIcon(iconName, size = '24px') {
    const icon = document.createElement('span');
    icon.className = 'librarindia-icon';
    icon.style.fontSize = size;
    
    // Mapeamento de ícones comuns
    const iconMap = {
      'search': '🔍',
      'close': '✕',
      'menu': '☰',
      'home': '🏠',
      'user': '👤',
      'settings': '⚙️',
      'heart': '❤️',
      'star': '⭐',
      'check': '✓',
      'plus': '+',
      'minus': '-',
      'arrow-up': '↑',
      'arrow-down': '↓',
      'arrow-left': '←',
      'arrow-right': '→',
      'edit': '✏️',
      'delete': '🗑️',
      'download': '⬇️',
      'upload': '⬆️',
      'share': '📤',
      'like': '👍',
      'dislike': '👎',
      'comment': '💬',
      'notification': '🔔',
      'calendar': '📅',
      'clock': '🕐',
      'location': '📍',
      'phone': '📞',
      'email': '📧',
      'link': '🔗',
      'external': '↗️'
    };
    
    icon.textContent = iconMap[iconName] || iconName;
    return icon;
  }

  createSpinner(size = '20px', color = 'currentColor') {
    const spinner = document.createElement('div');
    spinner.className = 'librarindia-spinner';
    spinner.style.cssText = `
      width: ${size};
      height: ${size};
      border: 2px solid transparent;
      border-top: 2px solid ${color};
      border-radius: 50%;
      animation: spin 1s linear infinite;
    `;
    
    // Adicionar keyframes se não existir
    if (!document.querySelector('#librarindia-spinner-keyframes')) {
      const style = document.createElement('style');
      style.id = 'librarindia-spinner-keyframes';
      style.textContent = `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(style);
    }
    
    return spinner;
  }

  createBadge(text, variant = 'primary', size = 'medium') {
    const badge = document.createElement('span');
    badge.className = `librarindia-badge librarindia-badge--${variant} librarindia-badge--${size}`;
    badge.textContent = text;
    
    // Adicionar estilos inline se não existir
    if (!document.querySelector('#librarindia-badge-styles')) {
      const style = document.createElement('style');
      style.id = 'librarindia-badge-styles';
      style.textContent = `
        .librarindia-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.25rem 0.5rem;
          font-size: 0.75rem;
          font-weight: 500;
          line-height: 1;
          border-radius: 9999px;
          white-space: nowrap;
        }
        
        .librarindia-badge--primary {
          background-color: var(--primary-500);
          color: white;
        }
        
        .librarindia-badge--secondary {
          background-color: var(--secondary-500);
          color: white;
        }
        
        .librarindia-badge--success {
          background-color: var(--success);
          color: white;
        }
        
        .librarindia-badge--warning {
          background-color: var(--warning);
          color: white;
        }
        
        .librarindia-badge--error {
          background-color: var(--error);
          color: white;
        }
        
        .librarindia-badge--small {
          padding: 0.125rem 0.375rem;
          font-size: 0.625rem;
        }
        
        .librarindia-badge--large {
          padding: 0.375rem 0.75rem;
          font-size: 0.875rem;
        }
      `;
      document.head.appendChild(style);
    }
    
    return badge;
  }

  // Métodos para validação
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  validateURL(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  // Métodos para formatação
  formatCurrency(amount, currency = 'BRL', locale = 'pt-BR') {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency
    }).format(amount);
  }

  formatDate(date, locale = 'pt-BR', options = {}) {
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...options
    };
    
    return new Intl.DateTimeFormat(locale, defaultOptions).format(new Date(date));
  }

  formatNumber(number, locale = 'pt-BR', options = {}) {
    return new Intl.NumberFormat(locale, options).format(number);
  }

  // Métodos para animações
  fadeIn(element, duration = 300) {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
    });
  }

  fadeOut(element, duration = 300) {
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    element.style.opacity = '0';
    
    setTimeout(() => {
      element.style.display = 'none';
    }, duration);
  }

  slideDown(element, duration = 300) {
    element.style.height = '0';
    element.style.overflow = 'hidden';
    element.style.transition = `height ${duration}ms ease-in-out`;
    
    const targetHeight = element.scrollHeight;
    element.style.height = targetHeight + 'px';
    
    setTimeout(() => {
      element.style.height = 'auto';
    }, duration);
  }

  slideUp(element, duration = 300) {
    const targetHeight = element.scrollHeight;
    element.style.height = targetHeight + 'px';
    element.style.overflow = 'hidden';
    element.style.transition = `height ${duration}ms ease-in-out`;
    
    requestAnimationFrame(() => {
      element.style.height = '0';
    });
    
    setTimeout(() => {
      element.style.display = 'none';
    }, duration);
  }

  // Métodos para utilitários DOM
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // Métodos para acessibilidade
  trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    });
  }

  // Métodos para notificações
  showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `librarindia-notification librarindia-notification--${type}`;
    notification.innerHTML = `
      <div class="librarindia-notification__content">
        <span class="librarindia-notification__message">${message}</span>
        <button class="librarindia-notification__close">✕</button>
      </div>
    `;
    
    // Adicionar estilos se não existir
    if (!document.querySelector('#librarindia-notification-styles')) {
      const style = document.createElement('style');
      style.id = 'librarindia-notification-styles';
      style.textContent = `
        .librarindia-notification {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: var(--z-index-modal);
          background: white;
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-lg);
          padding: var(--spacing-md);
          min-width: 300px;
          transform: translateX(100%);
          transition: transform var(--transition-normal);
        }
        
        .librarindia-notification--show {
          transform: translateX(0);
        }
        
        .librarindia-notification__content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--spacing-sm);
        }
        
        .librarindia-notification__close {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 18px;
          color: var(--text-secondary);
        }
        
        .librarindia-notification--success {
          border-left: 4px solid var(--success);
        }
        
        .librarindia-notification--error {
          border-left: 4px solid var(--error);
        }
        
        .librarindia-notification--warning {
          border-left: 4px solid var(--warning);
        }
        
        .librarindia-notification--info {
          border-left: 4px solid var(--info);
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Animar entrada
    requestAnimationFrame(() => {
      notification.classList.add('librarindia-notification--show');
    });
    
    // Configurar fechamento
    const closeBtn = notification.querySelector('.librarindia-notification__close');
    closeBtn.addEventListener('click', () => {
      this.hideNotification(notification);
    });
    
    // Auto-remover
    if (duration > 0) {
      setTimeout(() => {
        this.hideNotification(notification);
      }, duration);
    }
    
    return notification;
  }

  hideNotification(notification) {
    notification.classList.remove('librarindia-notification--show');
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }

  // Métodos para modais
  showModal(content, options = {}) {
    const modal = document.createElement('div');
    modal.className = 'librarindia-modal';
    modal.innerHTML = `
      <div class="librarindia-modal__backdrop"></div>
      <div class="librarindia-modal__content">
        <div class="librarindia-modal__header">
          <h3 class="librarindia-modal__title">${options.title || ''}</h3>
          <button class="librarindia-modal__close">✕</button>
        </div>
        <div class="librarindia-modal__body">
          ${content}
        </div>
        <div class="librarindia-modal__footer">
          ${options.footer || ''}
        </div>
      </div>
    `;
    
    // Adicionar estilos se não existir
    if (!document.querySelector('#librarindia-modal-styles')) {
      const style = document.createElement('style');
      style.id = 'librarindia-modal-styles';
      style.textContent = `
        .librarindia-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: var(--z-index-modal);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-md);
        }
        
        .librarindia-modal__backdrop {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
        }
        
        .librarindia-modal__content {
          background: var(--bg-secondary);
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-xl);
          max-width: 90vw;
          max-height: 90vh;
          overflow: auto;
          position: relative;
          z-index: 1;
        }
        
        .librarindia-modal__header {
          padding: var(--spacing-lg);
          border-bottom: 1px solid var(--border-color-light);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .librarindia-modal__title {
          margin: 0;
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-medium);
        }
        
        .librarindia-modal__close {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 24px;
          color: var(--text-secondary);
        }
        
        .librarindia-modal__body {
          padding: var(--spacing-lg);
        }
        
        .librarindia-modal__footer {
          padding: var(--spacing-lg);
          border-top: 1px solid var(--border-color-light);
          display: flex;
          gap: var(--spacing-sm);
          justify-content: flex-end;
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(modal);
    
    // Configurar fechamento
    const backdrop = modal.querySelector('.librarindia-modal__backdrop');
    const closeBtn = modal.querySelector('.librarindia-modal__close');
    
    const closeModal = () => {
      modal.remove();
    };
    
    backdrop.addEventListener('click', closeModal);
    closeBtn.addEventListener('click', closeModal);
    
    // Fechar com ESC
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        document.removeEventListener('keydown', handleEsc);
      }
    };
    document.addEventListener('keydown', handleEsc);
    
    return modal;
  }

  // Métodos para configuração
  configure(options = {}) {
    if (options.theme) {
      this.setTheme(options.theme);
    }
    
    if (options.transitions !== undefined) {
      if (options.transitions) {
        this.themeManager.enableSmoothTransitions();
      } else {
        this.themeManager.disableSmoothTransitions();
      }
    }
    
    // Emitir evento de configuração
    const event = new CustomEvent('librarindia:configure', {
      detail: { library: this, options }
    });
    document.dispatchEvent(event);
  }

  // Métodos para informações da biblioteca
  getVersion() {
    return this.version;
  }

  getComponents() {
    return Object.keys(this.components);
  }

  getThemeManager() {
    return this.themeManager;
  }

  // Métodos para destruir
  destroy() {
    this.themeManager.destroy();
    
    // Emitir evento de destruição
    const event = new CustomEvent('librarindia:destroy', {
      detail: { library: this }
    });
    document.dispatchEvent(event);
    
    // Limpar referências
    this.components = null;
    this.themeManager = null;
  }
}

// Criar instância global
const librarindiaUI = new LibrarindiaUI();

// Exportar componentes individuais
export {
  Button, Card, Input, ThemeManager,
  getThemeManager
};

// Exportar classe principal
export default LibrarindiaUI;

// Exportar instância global
export { librarindiaUI };

// Disponibilizar globalmente
if (typeof window !== 'undefined') {
  window.LibrarindiaUI = LibrarindiaUI;
  window.librarindiaUI = librarindiaUI;
}
