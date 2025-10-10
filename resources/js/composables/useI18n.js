import { ref, computed } from 'vue';

// Ngôn ngữ hiện tại
const currentLocale = ref(localStorage.getItem('locale') || 'vi');

// Từ điển ngôn ngữ
const messages = {
  vi: {
    // Auth
    auth: {
      welcome: 'Chào mừng đến với PrimeLand!',
      signInToContinue: 'Đăng nhập để tiếp tục',
      email: 'Email',
      emailPlaceholder: 'Địa chỉ email',
      password: 'Mật khẩu',
      passwordPlaceholder: 'Mật khẩu',
      rememberMe: 'Ghi nhớ đăng nhập',
      forgotPassword: 'Quên mật khẩu?',
      signIn: 'Đăng nhập',
    },
    // Common
    common: {
      language: 'Ngôn ngữ',
      vietnamese: 'Tiếng Việt',
      english: 'Tiếng Anh',
    }
  },
  en: {
    // Auth
    auth: {
      welcome: 'Welcome to PrimeLand!',
      signInToContinue: 'Sign in to continue',
      email: 'Email',
      emailPlaceholder: 'Email address',
      password: 'Password',
      passwordPlaceholder: 'Password',
      rememberMe: 'Remember me',
      forgotPassword: 'Forgot password?',
      signIn: 'Sign In',
    },
    // Common
    common: {
      language: 'Language',
      vietnamese: 'Vietnamese',
      english: 'English',
    }
  }
};

export function useI18n() {
  // Cập nhật ngôn ngữ
  const setLocale = (locale) => {
    currentLocale.value = locale;
    localStorage.setItem('locale', locale);
  };

  // Lấy text theo key
  const t = (key) => {
    const keys = key.split('.');
    let result = messages[currentLocale.value];
    
    for (const k of keys) {
      if (result && typeof result === 'object') {
        result = result[k];
      } else {
        return key; // Trả về key nếu không tìm thấy
      }
    }
    
    return result || key;
  };

  // Computed cho locale hiện tại
  const locale = computed(() => currentLocale.value);

  // Danh sách ngôn ngữ có sẵn
  const availableLocales = [
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'en', name: 'English', flag: '🇺🇸' }
  ];

  return {
    locale,
    setLocale,
    t,
    availableLocales
  };
}