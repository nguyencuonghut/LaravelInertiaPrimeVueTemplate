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
      logout: 'Đăng xuất',
      loginSuccess: 'Đăng nhập thành công!',
      loginFailed: 'Đăng nhập thất bại! Vui lòng kiểm tra lại thông tin.',
      logoutSuccess: 'Đăng xuất thành công!',
      loginError: 'Đăng nhập thất bại. Vui lòng thử lại.',
      passwordResetSent: 'Đã gửi link đặt lại mật khẩu đến email của bạn!',
    },
    // Common
    common: {
      language: 'Ngôn ngữ',
      vietnamese: 'Tiếng Việt',
      english: 'Tiếng Anh',
      success: 'Thành công',
      error: 'Lỗi',
      warning: 'Cảnh báo',
      info: 'Thông tin',
    },
    // Navigation & Menu
    nav: {
      home: 'Trang Chủ',
      dashboard: 'Bảng điều khiển',
      calendar: 'Lịch',
      messages: 'Tin nhắn',
      profile: 'Hồ sơ',
      system: 'Hệ thống',
      users: 'Người dùng',
    },
    // Home Page
    home: {
      title: 'Trang Chủ',
      subtitle: 'Chào mừng bạn đến với hệ thống quản lý trung tâm ngoại ngữ!',
      welcomeMessage: 'Bạn đã đăng nhập thành công vào hệ thống.',
      features: {
        studentManagement: 'Quản lý học viên',
        courseTracking: 'Theo dõi khóa học',
        progressMonitoring: 'Theo dõi tiến độ học tập',
      },
      startUsing: 'Bắt đầu sử dụng',
    },
    // Validation Messages
    validation: {
      required: 'Trường này là bắt buộc.',
      email: 'Email không đúng định dạng.',
      emailRequired: 'Email là bắt buộc.',
      passwordRequired: 'Mật khẩu là bắt buộc.',
      invalidCredentials: 'Thông tin đăng nhập không chính xác.',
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
      logout: 'Logout',
      loginSuccess: 'Login successful!',
      loginFailed: 'Login failed! Please check your credentials.',
      logoutSuccess: 'Logout successful!',
      loginError: 'Login failed. Please try again.',
      passwordResetSent: 'Password reset link has been sent to your email!',
    },
    // Common
    common: {
      language: 'Language',
      vietnamese: 'Vietnamese',
      english: 'English',
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      info: 'Information',
    },
    // Navigation & Menu
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      calendar: 'Calendar',
      messages: 'Messages',
      profile: 'Profile',
      system: 'System',
      users: 'Users',
    },
    // Home Page
    home: {
      title: 'Home',
      subtitle: 'Welcome to the Language Center Management System!',
      welcomeMessage: 'You have successfully logged into the system.',
      features: {
        studentManagement: 'Student Management',
        courseTracking: 'Course Tracking',
        progressMonitoring: 'Progress Monitoring',
      },
      startUsing: 'Get Started',
    },
    // Validation Messages
    validation: {
      required: 'This field is required.',
      email: 'Invalid email format.',
      emailRequired: 'Email is required.',
      passwordRequired: 'Password is required.',
      invalidCredentials: 'Invalid login credentials.',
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
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳', icon: 'pi-flag' },
    { code: 'en', name: 'English', flag: '🇺🇸', icon: 'pi-flag' }
  ];

  return {
    locale,
    setLocale,
    t,
    availableLocales
  };
}
