<script setup>
const { public: { baseURL } } = useRuntimeConfig();
const pageTitle = 'About Us';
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
                    About Us
                </h2>
                <h1 class="font-semibold text-2xl mt-4 tracking-tight md:text-3xl lg:text-4xl">
                    Simplifying life & investment in Indonesia
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6 lg:max-w-xl">
                    <p>
                        <span class="font-semibold">Evimeria Indonesia</span> is a trusted local company committed to making it easy for you to travel, live, and invest in Indonesia.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="py-8 md:py-12 lg:py-16">
        <div class="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16 lg:flex lg:gap-x-20 lg:items-center">
            <div class="bg-cover bg-center bg-no-repeat aspect-[4/3] bg-blend-overlay bg-black/10 rounded-xs md:aspect-[16/10] lg:shrink-0 lg:w-1/2 lg:aspect-[16/11]" style="background-image: url('/images/about-001.webp');"></div>
            <div class="pt-6 md:pt-8 lg:py-0">
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-4xl">
                    Established in Bali in 2021
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        We provide high-quality, hassle-free services that simplify complex processes.
                    </p>
                    <p>
                        With a team of experienced professionals, we deliver reliable, transparent, and personalized solutions, ensuring every experience is smooth and stress-free. At Evimeria, we believe in building long-term relationships by offering services that you can trust every step of the way.
                    </p>
                    <p>
                        Whether you need visa assistance, business setup, or expert guidance to explore Indonesia, we're here to assist you every step of the way.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="bg-zinc-50 py-8 md:py-12 lg:py-26">
        <div class="mx-auto max-w-screen-xl space-y-6 px-6 md:px-10 lg:space-y-0 lg:px-16 lg:grid lg:grid-cols-2 lg:gap-x-20">
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    Our vision
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        To become the leading provider of visa services, tours, and travel in Indonesia, delivering top quality, high efficiency, and exceptional customer experience.
                    </p>
                </div>
            </div>
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    Our mission
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        Simplifying visa processing for individuals and businesses with speed, ease, and transparency. Offering tailored travel solutions for local and international clients. Continuously enhancing service quality and innovation. Empowering youth by aligning skills with industry needs.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="py-8 md:py-12 lg:py-16">
        <div class="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16 lg:flex lg:gap-x-20 lg:items-center">
            <div class="bg-cover bg-center bg-no-repeat aspect-[4/3] bg-blend-overlay bg-black/10 rounded-xs md:aspect-[16/10] lg:shrink-0 lg:w-1/2 lg:aspect-[16/11] lg:order-2" style="background-image: url('/images/about-002.webp');"></div>
            <div class="pt-6 md:pt-8 lg:py-0 lg:order-1">
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-4xl">
                    How do we do?
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        By bringing together experts in visa assistance, travel, and legal services, we provide fast, transparent, and personalized support.
                    </p>
                    <p>
                        With a commitment to professionalism and innovation, we simplify processes for individuals and businesses, helping global citizens navigate life in Indonesia with ease.
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>