import { router } from '@inertiajs/vue3';
import { ToastService } from './ToastService';
import { useI18n } from '../composables/useI18n';

export class UserService {
    /**
     * Get all users for index page
     * @param {Object} options - Additional options
     * @param {Function} options.onStart - Callback when request starts
     * @param {Function} options.onFinish - Callback when request finishes
     * @param {Function} options.onError - Callback when request has errors
     * @param {Function} options.onSuccess - Callback when request succeeds
     */
    static index(options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;
        const { t } = useI18n();

        router.get('/users', {}, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                if (errors.message) {
                    ToastService.error(t(errors.message));
                } else {
                    ToastService.error(t('users.loadError'));
                }
                if (onError) onError(errors);
            },
            onSuccess: () => {
                if (onSuccess) onSuccess();
            }
        });
    }

    /**
     * Store a new user
     * @param {Object} userData - User data to store
     * @param {Object} options - Additional options
     */
    static store(userData, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;
        const { t } = useI18n();

        router.post('/users', userData, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                // Chỉ hiển thị toast cho general errors, không cho field validation errors
                if (errors.message) {
                    ToastService.error(t(errors.message));
                } else if (Object.keys(errors).length === 0) {
                    ToastService.error(t('users.createError'));
                }
                // Field validation errors sẽ được hiển thị dưới form
                if (onError) onError(errors);
            },
            onSuccess: () => {
                ToastService.success(t('users.createSuccess'));
                if (onSuccess) onSuccess();
            }
        });
    }

    /**
     * Update an existing user
     * @param {number} userId - User ID to update
     * @param {Object} userData - User data to update
     * @param {Object} options - Additional options
     */
    static update(userId, userData, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;
        const { t } = useI18n();

        router.put(`/users/${userId}`, userData, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                // Chỉ hiển thị toast cho general errors, không cho field validation errors
                if (errors.message) {
                    ToastService.error(t(errors.message));
                } else if (Object.keys(errors).length === 0) {
                    ToastService.error(t('users.updateError'));
                }
                // Field validation errors sẽ được hiển thị dưới form
                if (onError) onError(errors);
            },
            onSuccess: () => {
                ToastService.success(t('users.updateSuccess'));
                if (onSuccess) onSuccess();
            }
        });
    }

    /**
     * Delete a user
     * @param {number} userId - User ID to delete
     * @param {Object} options - Additional options
     */
    static destroy(userId, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;
        const { t } = useI18n();

        router.delete(`/users/${userId}`, {}, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                if (errors.message) {
                    ToastService.error(t(errors.message));
                } else {
                    ToastService.error(t('users.deleteError'));
                }
                if (onError) onError(errors);
            },
            onSuccess: () => {
                ToastService.success(t('users.deleteSuccess'));
                if (onSuccess) onSuccess();
            }
        });
    }

    /**
     * Delete multiple users
     * @param {Array} userIds - Array of user IDs to delete
     * @param {Object} options - Additional options
     */
    static bulkDelete(userIds, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;
        const { t } = useI18n();

        router.delete('/users/bulk-delete', { ids: userIds }, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                if (errors.message) {
                    ToastService.error(t(errors.message));
                } else {
                    ToastService.error(t('users.bulkDeleteError'));
                }
                if (onError) onError(errors);
            },
            onSuccess: () => {
                ToastService.success(t('users.bulkDeleteSuccess'));
                if (onSuccess) onSuccess();
            }
        });
    }

    /**
     * Show a specific user
     * @param {number} userId - User ID to show
     * @param {Object} options - Additional options
     */
    static show(userId, options = {}) {
        const { onStart, onFinish, onError, onSuccess } = options;
        const { t } = useI18n();

        router.get(`/users/${userId}`, {}, {
            onStart: () => {
                if (onStart) onStart();
            },
            onFinish: () => {
                if (onFinish) onFinish();
            },
            onError: (errors) => {
                if (errors.message) {
                    ToastService.error(t(errors.message));
                } else {
                    ToastService.error(t('users.loadError'));
                }
                if (onError) onError(errors);
            },
            onSuccess: () => {
                if (onSuccess) onSuccess();
            }
        });
    }
}
