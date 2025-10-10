<script setup>
import { usePage } from '@inertiajs/vue3';
import { router } from '@inertiajs/vue3';
import { computed, onMounted } from 'vue';

const page = usePage();

const props = computed(() => page.props);

onMounted(() => {
    console.log('Page object:', page);
    console.log('Page props:', page.props);
    console.log('Page props value:', props.value);
    console.log('Flash messages:', page.props.flash);
    console.log('Auth user:', page.props.auth);
});

const triggerFlashMessages = () => {
    router.post('/debug');
};
</script>

<template>
    <div class="p-8">
        <h1 class="text-2xl font-bold mb-4">Debug Page Props</h1>

        <div class="mb-4">
            <Button @click="triggerFlashMessages" label="Trigger Flash Messages" class="mb-4" />
        </div>

        <div class="mb-4">
            <h2 class="text-lg font-semibold">Page Props:</h2>
            <pre class="bg-gray-100 p-4 rounded text-sm overflow-auto">{{ JSON.stringify(props, null, 2) }}</pre>
        </div>

        <div class="mb-4">
            <h2 class="text-lg font-semibold">Flash Messages:</h2>
            <pre class="bg-gray-100 p-4 rounded text-sm overflow-auto">{{ JSON.stringify(page.props.flash, null, 2) }}</pre>
        </div>

        <div class="mb-4">
            <h2 class="text-lg font-semibold">Auth User:</h2>
            <pre class="bg-gray-100 p-4 rounded text-sm overflow-auto">{{ JSON.stringify(page.props.auth, null, 2) }}</pre>
        </div>

        <div class="mb-4">
            <h2 class="text-lg font-semibold">All Page Object:</h2>
            <pre class="bg-gray-100 p-4 rounded text-sm overflow-auto">{{ JSON.stringify(page, null, 2) }}</pre>
        </div>
    </div>
</template>
