import { router } from '@inertiajs/vue3';
import { ToastService } from './ToastService';

export class AuthService {
    /**
     * Handle user login
     * @param {Object} credentials - Login credentials
     * @param {string} credentials.email - User email
     * @param {string} credentials.password - User password
     * @param {boolean} credentials.remember - Remember user
     * @param {Object} options - Additional options
     * @param {Function} options.onStart - Callback when request starts
     * @param {Function} options.onFinish - Callback when request finishes
     * @param {Function} options.onError - Callback when request has errors
     * @param {Function} options.onSuccess - Callback when request succeeds
     */
    static login(credentials, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;

        router.post('/login', credentials, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                // Handle validation errors
                if (errors.email) {
                    ToastService.error(errors.email);
                } else if (errors.password) {
                    ToastService.error(errors.password);
                } else if (errors.message) {
                    ToastService.error(errors.message);
                } else {
                    ToastService.error('Đăng nhập thất bại. Vui lòng thử lại.');
                }

                if (onError) onError(errors);
            },
            onSuccess: (page) => {
                // Flash message sẽ được xử lý bởi useFlashMessages composable
                // Không cần hiển thị toast ở đây để tránh duplicate
                if (onSuccess) onSuccess(page);
            }
        });
    }

    /**
     * Handle user logout
     */
    static logout() {
        router.post('/logout', {}, {
            // Flash message sẽ được xử lý bởi useFlashMessages composable
            // Không cần hiển thị toast ở đây để tránh duplicate
        });
    }

    /**
     * Handle password reset request
     * @param {string} email - User email
     * @param {Object} options - Additional options
     */
    static forgotPassword(email, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;

        router.post('/forgot-password', { email }, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                if (errors.email) {
                    ToastService.error(errors.email);
                } else {
                    ToastService.error('Có lỗi xảy ra. Vui lòng thử lại.');
                }

                if (onError) onError(errors);
            },
            onSuccess: () => {
                ToastService.success('Đã gửi link đặt lại mật khẩu đến email của bạn!');
                if (onSuccess) onSuccess();
            }
        });
    }
}
