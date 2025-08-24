export class ThemeManager {
  constructor() {
    this.currentTheme = 'light';
    this.themes = ['light', 'dark'];
    this.themeStorageKey = 'librarindia-theme';
    
    this.init();
  }

  init() {
    this.loadSavedTheme();
    this.setupThemeToggle();
    this.applyTheme(this.currentTheme);
  }

  loadSavedTheme() {
    const savedTheme = localStorage.getItem(this.themeStorageKey);
    if (savedTheme && this.themes.includes(savedTheme)) {
      this.currentTheme = savedTheme;
    } else {
      // Detectar preferência do sistema
      this.currentTheme = this.detectSystemTheme();
    }
  }

  detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  setupThemeToggle() {
    // Criar toggle de tema se não existir
    if (!document.querySelector('.librarindia-theme-toggle')) {
      this.createThemeToggle();
    }
    
    // Escutar mudanças na preferência do sistema
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(this.themeStorageKey)) {
          this.setTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  createThemeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'librarindia-theme-toggle librarindia-btn librarindia-btn--text';
    toggle.setAttribute('aria-label', 'Alternar tema');
    toggle.innerHTML = `
      <span class="librarindia-theme-toggle__icon">
        ${this.currentTheme === 'light' ? '🌙' : '☀️'}
      </span>
      <span class="librarindia-theme-toggle__text">
        ${this.currentTheme === 'light' ? 'Modo escuro' : 'Modo claro'}
      </span>
    `;
    
    toggle.addEventListener('click', () => {
      this.toggleTheme();
    });
    
    // Adicionar ao body ou container específico
    const container = document.querySelector('.librarindia-theme-toggle-container') || document.body;
    container.appendChild(toggle);
  }

  setTheme(theme) {
    if (!this.themes.includes(theme)) {
      console.warn(`Tema "${theme}" não é válido. Temas disponíveis:`, this.themes);
      return;
    }
    
    this.currentTheme = theme;
    this.applyTheme(theme);
    this.saveTheme(theme);
    this.updateThemeToggle();
    
    // Emitir evento customizado
    const event = new CustomEvent('librarindia:theme:change', {
      detail: { theme, previousTheme: this.getPreviousTheme() }
    });
    document.dispatchEvent(event);
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  applyTheme(theme) {
    // Remover tema anterior
    document.documentElement.removeAttribute('data-theme');
    
    // Aplicar novo tema
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Atualizar meta tag de cor do tema
    this.updateMetaThemeColor(theme);
    
    // Atualizar CSS customizado se necessário
    this.updateCustomCSS(theme);
  }

  updateMetaThemeColor(theme) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }
    
    if (theme === 'dark') {
      metaThemeColor.content = '#121212';
    } else {
      metaThemeColor.content = '#ffffff';
    }
  }

  updateCustomCSS(theme) {
    // Aplicar estilos customizados baseados no tema
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.style.setProperty('--bg-primary', '#121212');
      root.style.setProperty('--bg-secondary', '#1e1e1e');
      root.style.setProperty('--bg-tertiary', '#2d2d2d');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#b3b3b3');
      root.style.setProperty('--border-color', '#404040');
    } else {
      root.style.setProperty('--bg-primary', '#ffffff');
      root.style.setProperty('--bg-secondary', '#fafafa');
      root.style.setProperty('--bg-tertiary', '#f5f5f5');
      root.style.setProperty('--text-primary', '#212121');
      root.style.setProperty('--text-secondary', '#757575');
      root.style.setProperty('--border-color', '#e0e0e0');
    }
  }

  updateThemeToggle() {
    const toggle = document.querySelector('.librarindia-theme-toggle');
    if (toggle) {
      const icon = toggle.querySelector('.librarindia-theme-toggle__icon');
      const text = toggle.querySelector('.librarindia-theme-toggle__text');
      
      if (icon) {
        icon.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
      }
      
      if (text) {
        text.textContent = this.currentTheme === 'light' ? 'Modo escuro' : 'Modo claro';
      }
    }
  }

  saveTheme(theme) {
    localStorage.setItem(this.themeStorageKey, theme);
  }

  getCurrentTheme() {
    return this.currentTheme;
  }

  getPreviousTheme() {
    return this.currentTheme === 'light' ? 'dark' : 'light';
  }

  getAvailableThemes() {
    return [...this.themes];
  }

  addCustomTheme(name, cssVariables) {
    if (this.themes.includes(name)) {
      console.warn(`Tema "${name}" já existe.`);
      return;
    }
    
    this.themes.push(name);
    
    // Criar CSS customizado
    const style = document.createElement('style');
    style.id = `librarindia-theme-${name}`;
    style.textContent = `
      [data-theme="${name}"] {
        ${Object.entries(cssVariables).map(([key, value]) => `${key}: ${value};`).join('\n        ')}
      }
    `;
    
    document.head.appendChild(style);
  }

  removeCustomTheme(name) {
    const index = this.themes.indexOf(name);
    if (index === -1) {
      console.warn(`Tema "${name}" não encontrado.`);
      return;
    }
    
    // Não permitir remover temas padrão
    if (['light', 'dark'].includes(name)) {
      console.warn(`Não é possível remover o tema padrão "${name}".`);
      return;
    }
    
    this.themes.splice(index, 1);
    
    // Remover CSS customizado
    const style = document.getElementById(`librarindia-theme-${name}`);
    if (style) {
      style.remove();
    }
    
    // Se o tema removido estiver ativo, voltar para o tema padrão
    if (this.currentTheme === name) {
      this.setTheme('light');
    }
  }

  // Métodos para gerenciar preferências do usuário
  setThemePreference(preference) {
    if (preference === 'system') {
      localStorage.removeItem(this.themeStorageKey);
      this.setTheme(this.detectSystemTheme());
    } else if (this.themes.includes(preference)) {
      this.setTheme(preference);
    }
  }

  getThemePreference() {
    return localStorage.getItem(this.themeStorageKey) || 'system';
  }

  // Métodos para animações de transição
  enableSmoothTransitions() {
    document.documentElement.style.setProperty('--transition-theme', 'all 0.3s ease-in-out');
  }

  disableSmoothTransitions() {
    document.documentElement.style.setProperty('--transition-theme', 'none');
  }

  // Métodos para exportar/importar configurações de tema
  exportThemeConfig() {
    return {
      currentTheme: this.currentTheme,
      availableThemes: this.themes,
      customCSS: this.getCustomCSS()
    };
  }

  importThemeConfig(config) {
    if (config.currentTheme && this.themes.includes(config.currentTheme)) {
      this.setTheme(config.currentTheme);
    }
    
    if (config.customCSS) {
      this.applyCustomCSS(config.customCSS);
    }
  }

  getCustomCSS() {
    const customStyles = {};
    this.themes.forEach(theme => {
      if (!['light', 'dark'].includes(theme)) {
        const style = document.getElementById(`librarindia-theme-${theme}`);
        if (style) {
          customStyles[theme] = style.textContent;
        }
      }
    });
    return customStyles;
  }

  applyCustomCSS(customCSS) {
    Object.entries(customCSS).forEach(([theme, css]) => {
      this.addCustomTheme(theme, this.parseCSSVariables(css));
    });
  }

  parseCSSVariables(css) {
    const variables = {};
    const regex = /--[^:]+:\s*([^;]+);/g;
    let match;
    
    while ((match = regex.exec(css)) !== null) {
      const fullMatch = match[0];
      const colonIndex = fullMatch.indexOf(':');
      const variableName = fullMatch.substring(0, colonIndex).trim();
      const variableValue = fullMatch.substring(colonIndex + 1).replace(';', '').trim();
      variables[variableName] = variableValue;
    }
    
    return variables;
  }

  // Destruir instância
  destroy() {
    // Remover event listeners
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change');
    }
    
    // Remover toggle se foi criado
    const toggle = document.querySelector('.librarindia-theme-toggle');
    if (toggle) {
      toggle.remove();
    }
    
    // Limpar referências
    this.themes = null;
  }
}

// Instância global
let globalThemeManager = null;

// Função para obter a instância global
export function getThemeManager() {
  if (!globalThemeManager) {
    globalThemeManager = new ThemeManager();
  }
  return globalThemeManager;
}

// Auto-inicialização
document.addEventListener('DOMContentLoaded', () => {
  globalThemeManager = getThemeManager();
});

// Exportar para uso global
if (typeof window !== 'undefined') {
  window.LibrarindiaThemeManager = ThemeManager;
  window.getLibrarindiaThemeManager = getThemeManager;
}
