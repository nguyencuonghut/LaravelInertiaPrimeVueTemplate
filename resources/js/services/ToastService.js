import { useToast } from 'primevue/usetoast';

export class ToastService {
    static toast = null;

    /**
     * Initialize toast service
     * @param {Object} toastInstance - Toast instance from useToast()
     */
    static init(toastInstance) {
        this.toast = toastInstance;
    }

    /**
     * Show success toast
     * @param {string} message - Success message
     * @param {string} title - Toast title
     * @param {number} life - Toast life in milliseconds
     */
    static success(message, title = 'Thành công', life = 3000) {
        if (!this.toast) {
            console.warn('ToastService not initialized');
            return;
        }

        this.toast.add({
            severity: 'success',
            summary: title,
            detail: message,
            life: life
        });
    }

    /**
     * Show error toast
     * @param {string} message - Error message
     * @param {string} title - Toast title
     * @param {number} life - Toast life in milliseconds
     */
    static error(message, title = 'Lỗi', life = 5000) {
        if (!this.toast) {
            console.warn('ToastService not initialized');
            return;
        }

        this.toast.add({
            severity: 'error',
            summary: title,
            detail: message,
            life: life
        });
    }

    /**
     * Show warning toast
     * @param {string} message - Warning message
     * @param {string} title - Toast title
     * @param {number} life - Toast life in milliseconds
     */
    static warn(message, title = 'Cảnh báo', life = 4000) {
        if (!this.toast) {
            console.warn('ToastService not initialized');
            return;
        }

        this.toast.add({
            severity: 'warn',
            summary: title,
            detail: message,
            life: life
        });
    }

    /**
     * Show info toast
     * @param {string} message - Info message
     * @param {string} title - Toast title
     * @param {number} life - Toast life in milliseconds
     */
    static info(message, title = 'Thông tin', life = 3000) {
        if (!this.toast) {
            console.warn('ToastService not initialized');
            return;
        }

        this.toast.add({
            severity: 'info',
            summary: title,
            detail: message,
            life: life
        });
    }

    /**
     * Clear all toasts
     */
    static clear() {
        if (!this.toast) {
            console.warn('ToastService not initialized');
            return;
        }

        this.toast.removeAllGroups();
    }
}