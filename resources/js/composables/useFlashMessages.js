import { computed } from 'vue';
import { usePage } from '@inertiajs/vue3';
import { ToastService } from '../services/ToastService';

export function useFlashMessages() {
    const page = usePage();

    // Computed properties for flash messages
    const flashSuccess = computed(() => page.props.flash?.success);
    const flashError = computed(() => page.props.flash?.error);

    // Watch for flash messages and show toasts
    const handleFlashMessages = () => {
        if (flashSuccess.value) {
            ToastService.success(flashSuccess.value);
        }

        if (flashError.value) {
            ToastService.error(flashError.value);
        }
    };

    return {
        flashSuccess,
        flashError,
        handleFlashMessages
    };
}
