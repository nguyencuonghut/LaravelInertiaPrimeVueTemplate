import { router } from '@inertiajs/vue3';
import { ToastService } from './ToastService';
import { useI18n } from '../composables/useI18n';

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
        const { t } = useI18n();

        router.post('/login', credentials, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                // Handle validation errors with i18n
                if (errors.email) {
                    ToastService.error(errors.email);
                } else if (errors.password) {
                    ToastService.error(errors.password);
                } else if (errors.message) {
                    ToastService.error(errors.message);
                } else {
                    ToastService.error(t('auth.loginError'));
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
        const { t } = useI18n();

        router.post('/forgot-password', { email }, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                if (errors.email) {
                    ToastService.error(t(errors.email)); // Translate error key
                } else {
                    ToastService.error(t('common.error'));
                }

                if (onError) onError(errors);
            },
            onSuccess: () => {
                ToastService.success(t('auth.passwordResetSent'));
                if (onSuccess) onSuccess();
            }
        });
    }

    /**
     * Handle password reset
     * @param {Object} data - Reset password data
     * @param {string} data.token - Reset token
     * @param {string} data.email - User email
     * @param {string} data.password - New password
     * @param {string} data.password_confirmation - Password confirmation
     * @param {Object} options - Additional options
     */
    static resetPassword(data, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;
        const { t } = useI18n();

        router.post('/reset-password', data, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                if (errors.email) {
                    ToastService.error(t(errors.email)); // Translate error key
                } else if (errors.password) {
                    ToastService.error(t(errors.password)); // Translate error key
                } else if (errors.token) {
                    ToastService.error(t(errors.token)); // Translate error key
                } else {
                    ToastService.error(t('auth.resetPasswordError'));
                }

                if (onError) onError(errors);
            },
            onSuccess: () => {
                ToastService.success(t('auth.passwordResetSuccess'));
                // Redirect to login after successful reset
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
                if (onSuccess) onSuccess();
            }
        });
    }
}
