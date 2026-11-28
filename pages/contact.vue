<script setup>
const { public: { baseURL } } = useRuntimeConfig();
const pageTitle = 'Contact Us';
const pageUrl = `${baseURL}${useRoute().fullPath}`;

useHead({
    title: pageTitle,
    meta: [
        { property: 'og:url', content: pageUrl },
        { property: 'og:title', content: pageTitle },
        { property: 'og:image', content: `${baseURL}/images/contact-001.webp` },
        { property: 'twitter:url', content: pageUrl },
        { property: 'twitter:title', content: pageTitle },
        { property: 'twitter:image', content: `${baseURL}/images/contact-001.webp` }
    ]
})
</script>

<template>
    <section class="bg-zinc-50 py-10 md:py-16 lg:py-24">
        <div class="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16">
            <div class="max-w-xl">
                <h2 class="uppercase font-semibold text-xs tracking-widest lg:text-sm">
                    Contact Us
                </h2>
                <h1 class="font-semibold text-2xl mt-4 tracking-tight md:text-3xl lg:text-4xl">
                    Need help or have questions?
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6 lg:max-w-lg lg:pr-10">
                    <p>
                        Whether you have questions, suggestions, or simply want to get in touch here's how you can reach us:
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="py-10 lg:py-20">
        <div class="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16">
            <div class="divide-y divide-zinc-100 lg:grid lg:grid-cols-2 lg:gap-y-20 lg:divide-y-0 lg:-mx-14">
                <div class="pb-12 lg:pb-0 lg:flex lg:flex-col lg:px-14">
                    <h1 class="text-[20px] leading-[24px] font-semibold tracking-tight">
                        Talk to us
                    </h1>
                    <p class="mt-3">
                        Our dedicated team is here to provide support and ensure you get the information you need.
                    </p>
                    <div class="mt-6">
                        <a class="btn-primary btn-contact !py-3" :href="'https://wa.me/6287788139023'">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M186.68,146.63l-32-16a6,6,0,0,0-6,.38L133,141.46A42.49,42.49,0,0,1,114.54,123L125,107.33a6,6,0,0,0,.38-6l-16-32A6,6,0,0,0,104,66a38,38,0,0,0-38,38,86.1,86.1,0,0,0,86,86,38,38,0,0,0,38-38A6,6,0,0,0,186.68,146.63ZM152,178a74.09,74.09,0,0,1-74-74,26,26,0,0,1,22.42-25.75l12.66,25.32-10.39,15.58a6,6,0,0,0-.54,5.63,54.43,54.43,0,0,0,29.07,29.07,6,6,0,0,0,5.63-.54l15.58-10.39,25.32,12.66A26,26,0,0,1,152,178ZM128,26A102,102,0,0,0,38.35,176.69L26.73,211.56a14,14,0,0,0,17.71,17.71l34.87-11.62A102,102,0,1,0,128,26Zm0,192a90,90,0,0,1-45.06-12.08,6.09,6.09,0,0,0-3-.81,6.2,6.2,0,0,0-1.9.31L40.65,217.88a2,2,0,0,1-2.53-2.53L50.58,178a6,6,0,0,0-.5-4.91A90,90,0,1,1,128,218Z"></path></svg>
                            <span>+62 877 8813 9023 </span>
                        </a>
                    </div>
                </div>

                <div class="py-12 lg:py-0 lg:flex lg:flex-col lg:px-14">
                    <h1 class="text-[20px] leading-[24px] font-semibold tracking-tight">
                        Reach us via email
                    </h1>
                    <p class="mt-3">
                        For general inquiries, partnerships, or support, feel free to contact us anytime.
                    </p>
                    <div class="mt-6">
                        <a class="btn-primary btn-contact !py-3" :href="'mailto:ask@myvisaindonesia.com'">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M224,50H32a6,6,0,0,0-6,6V192a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A6,6,0,0,0,224,50ZM208.58,62,128,135.86,47.42,62ZM216,194H40a2,2,0,0,1-2-2V69.64l86,78.78a6,6,0,0,0,8.1,0L218,69.64V192A2,2,0,0,1,216,194Z"></path></svg>
                            <span>ask@myvisaindonesia.com</span>
                        </a>
                    </div>
                </div>

                <div class="pt-12 lg:pt-0 lg:flex lg:flex-col lg:px-14">
                    <h1 class="text-[20px] leading-[24px] font-semibold tracking-tight">
                        Visit our office
                    </h1>
                    <p class="mt-3">
                        Jl. Patih Jelantik No.57, Legian, Kec. Kuta, Kabupaten Badung, Bali 80361
                    </p>
                    <div class="mt-6">
                        <a class="btn-primary btn-contact !py-3 !uppercase" :href="'https://maps.app.goo.gl/81LNwyauPUB97KLB9'" target="_blank">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="!fill-none"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                            <span>Open location</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>