<script setup>
import { onMounted, onUnmounted, ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useError } from '#app';
import { useWindowScroll } from '@vueuse/core';

const route = useRoute();
const error = useError();
const { y } = useWindowScroll();

// Check if it's the homepage or an error page
const isHome = computed(() => route.name === 'index');
const isBookingCode = computed(() => route.name === 'booking-code');
const isError = computed(() => !!error.value);

// Detect if scrolled more than 10px
const isScrolled = computed(() => y.value > 10);

// Add !fixed to #navigation if home or error
const navigationClasses = computed(() => {
    return isHome.value || isBookingCode.value || isError.value ? '!fixed' : '';
});

// Add !bg-transparent to .navigation-container only on home, else bg-white
const navbarClasses = computed(() => {
    return isHome.value && !isScrolled.value ? 'not-scrolled' : 'scrolled';
});

const screen = ref('');
const isMenuOpen = ref(false);
const menuRef = ref(null);

const updateScreenSize = () => {
    const width = window.innerWidth;
    if (width >= 1024) {
        screen.value = 'lg';
        isMenuOpen.value = true;
    } else if (width >= 768) {
        screen.value = 'md';
        isMenuOpen.value = false;
    } else {
        screen.value = 'sm';
        isMenuOpen.value = false;
    }
}

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
};

const handleClickOutside = (event) => {
    // Only close if screen is md or sm
    if ((screen.value === 'sm' || screen.value === 'md') && menuRef.value && !menuRef.value.contains(event.target)) {
        isMenuOpen.value = false;
    }
};

onMounted(() => {
    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);
    window.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
    window.removeEventListener('resize', updateScreenSize);
    window.removeEventListener('click', handleClickOutside);
});
</script>

<template>
    <section id="navigation">
        <div class="navigation-container lg:py-2.5">
            <div class="mx-auto max-w-screen-xl px-6 py-4 flex items-center justify-between md:gap-x-6 md:px-10 lg:px-16 lg:gap-x-10 lg:py-2">
                <div>
                    <a href="/" class="block h-7 md:h-7 lg:h-10" aria-label="Navigation Home Link">
                        <LogoFull class="block h-full"/>
                    </a>
                </div>
                <div ref="menuRef" class="relative shrink-0 flex items-center gap-x-2">
                    <div v-if="isMenuOpen" class="menu-container border border-zinc-200 divide-y divide-zinc-100 shadow-sm rounded-xs min-w-60 absolute bg-white right-0 px-2 top-full lg:static lg:flex lg:items-center lg:border-none lg:divide-y-0 lg:mt-0 lg:px-0 lg:gap-x-5 lg:shadow-none lg:bg-transparent">
                        <div class="py-2 lg:flex lg:items-center lg:py-0 lg:gap-x-5">
                            <a class="navlink" :href="'https://myvisaindonesia.com/'">MyVisaIndonesia</a>
                            <a class="navlink" :href="'/myconsulting'">MyConsulting</a>
                            <a class="navlink" :href="'/mybaliguide'">MyBaliGuide</a>
                        </div>
                        <div class="py-2 lg:flex lg:items-center lg:py-0 lg:gap-x-5">
                            <a class="navlink" href="/about">About Us</a>
                            <a class="navlink" href="/contact">Contact Us</a>
                        </div>
                    </div>
                    <div v-if="(screen === 'sm') || (screen === 'md')" class="flex items-center gap-x-1">
                        <a class="opacity-70 hover:opacity-100" target="_blank" :href="'https://wa.me/6287788139023'">
                            <svg class="!w-7 !h-7 fill-zinc-700" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256"><path d="M186.68,146.63l-32-16a6,6,0,0,0-6,.38L133,141.46A42.49,42.49,0,0,1,114.54,123L125,107.33a6,6,0,0,0,.38-6l-16-32A6,6,0,0,0,104,66a38,38,0,0,0-38,38,86.1,86.1,0,0,0,86,86,38,38,0,0,0,38-38A6,6,0,0,0,186.68,146.63ZM152,178a74.09,74.09,0,0,1-74-74,26,26,0,0,1,22.42-25.75l12.66,25.32-10.39,15.58a6,6,0,0,0-.54,5.63,54.43,54.43,0,0,0,29.07,29.07,6,6,0,0,0,5.63-.54l15.58-10.39,25.32,12.66A26,26,0,0,1,152,178ZM128,26A102,102,0,0,0,38.35,176.69L26.73,211.56a14,14,0,0,0,17.71,17.71l34.87-11.62A102,102,0,1,0,128,26Zm0,192a90,90,0,0,1-45.06-12.08,6.09,6.09,0,0,0-3-.81,6.2,6.2,0,0,0-1.9.31L40.65,217.88a2,2,0,0,1-2.53-2.53L50.58,178a6,6,0,0,0-.5-4.91A90,90,0,1,1,128,218Z"></path></svg>
                        </a>
                    </div>
                    <div v-if="(screen === 'sm') || (screen === 'md')">
                        <button 
                            class="block w-8 h-8"
                            id="navButton"
                            aria-label="Menu button"
                            @click.stop="toggleMenu"
                        >
                            <svg class="fill-zinc-500" xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128ZM40,70H216a6,6,0,0,0,0-12H40a6,6,0,0,0,0,12ZM216,186H40a6,6,0,0,0,0,12H216a6,6,0,0,0,0-12Z"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
