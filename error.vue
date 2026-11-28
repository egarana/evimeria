<script setup>
const props = defineProps({
    error: {
        type: Object,
        required: true
    }
});

const title = computed(() =>
    props.error.statusCode ? `Error ${props.error.statusCode}` : 'Error'
);

useHead({
    title: title.value,
    titleTemplate: ''
});
</script>


<template>
    <NuxtLayout>
        <template v-if="error.statusCode === 404">
            <section class="min-h-dvh flex">
                <div class="mx-auto max-w-screen-xl px-6 flex flex-col justify-center md:px-10 lg:px-16">
                    <div class="px-8">
                        <h1 class="leading-tight text-center text-8xl lg:text-[120px]">
                            404
                        </h1>
                        <h2 class="text-2xl leading-tight text-center font-semibold mt-2 md:text-2xl">
                            Page Not Found
                        </h2>
                        <p class="text-center text-sm mt-4 font-light md:text-base">
                            Oops! The page you’re looking for doesn’t exist or may have been moved.
                        </p>
                    </div>
                </div>
            </section>
        </template>

        <template v-else-if="error.statusCode === 403">
            <section class="min-h-dvh flex">
                <div class="mx-auto max-w-screen-xl px-6 flex flex-col justify-center md:px-10 lg:px-16">
                    <div class="px-8">
                        <h1 class="leading-tight text-center text-8xl lg:text-[120px]">
                            403
                        </h1>
                        <h2 class="text-2xl leading-tight text-center font-semibold mt-2 md:text-2xl">
                            Forbidden
                        </h2>
                        <p class="text-center text-sm mt-4 font-light md:text-base">
                            You don't have permission to access this resource.
                        </p>
                    </div>
                </div>
            </section>
        </template>

        <template v-else-if="error.statusCode === 401">
            <section class="min-h-dvh flex">
                <div class="mx-auto max-w-screen-xl px-6 flex flex-col justify-center md:px-10 lg:px-16">
                    <div class="px-8">
                        <h1 class="leading-tight text-center text-8xl lg:text-[120px]">
                            401
                        </h1>
                        <h2 class="text-2xl leading-tight text-center font-semibold mt-2 md:text-2xl">
                            Unauthorized
                        </h2>
                        <p class="text-center text-sm mt-4 font-light md:text-base">
                            Authentication is required to access this resource.
                        </p>
                    </div>
                </div>
            </section>
        </template>

        <template v-else-if="error.statusCode === 500">
            <section class="min-h-dvh flex">
                <div class="mx-auto max-w-screen-xl px-6 flex flex-col justify-center md:px-10 lg:px-16">
                    <div class="px-8">
                        <h1 class="leading-tight text-center text-8xl lg:text-[120px]">
                            {{ error.statusCode }}
                        </h1>
                        <h2 class="text-2xl leading-tight text-center font-semibold mt-2 md:text-2xl">
                            Server Error
                        </h2>
                        <p class="text-center text-sm mt-4 font-light md:text-base">
                            Oops! Something went wrong on our server. Please try again later.
                        </p>
                        <p>
                            {{ error.message }}
                        </p>
                    </div>
                </div>
            </section>
        </template>

        <template v-else-if="error.statusCode">
            <section class="min-h-dvh flex">
                <div class="mx-auto max-w-screen-xl px-6 flex flex-col justify-center md:px-10 lg:px-16">
                    <div class="px-8">
                        <h1 class="leading-tight text-center text-8xl lg:text-[120px]">
                            {{ error.statusCode }}
                        </h1>
                        <h2 class="text-2xl leading-tight text-center font-semibold mt-2 md:text-2xl">
                            An Error Occurred
                        </h2>
                        <p class="text-center text-sm mt-4 font-light md:text-base">
                            An unexpected error occurred. Please try again or contact support.
                        </p>
                    </div>
                </div>
            </section>
        </template>
    </NuxtLayout>
</template>
