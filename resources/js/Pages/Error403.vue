<template>
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-900 dark:to-gray-800 px-4">
        <div class="text-center">
            <!-- Error Icon -->
            <div class="mb-8">
                <i class="pi pi-lock text-8xl text-red-500 animate-pulse"></i>
            </div>

            <!-- Error Code -->
            <h1 class="text-9xl font-extrabold text-red-600 dark:text-red-400 mb-4">403</h1>

            <!-- Error Message -->
            <h2 class="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                Không có quyền truy cập
            </h2>
            <p class="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
                Bạn không có quyền truy cập vào trang này. Vui lòng liên hệ quản trị viên nếu bạn cho rằng đây là lỗi.
            </p>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                    label="Quay lại trang chủ"
                    icon="pi pi-home"
                    @click="goHome"
                    severity="primary"
                    size="large"
                />
                <Button
                    label="Quay lại trang trước"
                    icon="pi pi-arrow-left"
                    @click="goBack"
                    severity="secondary"
                    outlined
                    size="large"
                />
            </div>

            <!-- Additional Info -->
            <div class="mt-12 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-2xl mx-auto">
                <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
                    <i class="pi pi-info-circle mr-2"></i>
                    Tại sao tôi thấy trang này?
                </h3>
                <ul class="text-left text-gray-600 dark:text-gray-300 space-y-2">
                    <li class="flex items-start">
                        <i class="pi pi-check-circle text-green-500 mr-2 mt-1"></i>
                        <span>Bạn không có vai trò phù hợp để truy cập trang này</span>
                    </li>
                    <li class="flex items-start">
                        <i class="pi pi-check-circle text-green-500 mr-2 mt-1"></i>
                        <span>Bạn không có quyền thực hiện thao tác này</span>
                    </li>
                    <li class="flex items-start">
                        <i class="pi pi-check-circle text-green-500 mr-2 mt-1"></i>
                        <span>Tài khoản của bạn chưa được cấp quyền cần thiết</span>
                    </li>
                </ul>
            </div>

            <!-- Contact Support -->
            <div class="mt-8 text-gray-500 dark:text-gray-400">
                <p class="mb-2">Cần hỗ trợ?</p>
                <p class="text-sm">
                    <i class="pi pi-envelope mr-1"></i>
                    Liên hệ: <a href="mailto:admin@example.com" class="text-blue-600 hover:underline">admin@example.com</a>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { router } from '@inertiajs/vue3';

const goHome = () => {
    router.visit('/');
};

const goBack = () => {
    window.history.back();
};
</script>

<style scoped>
.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
}
</style>
