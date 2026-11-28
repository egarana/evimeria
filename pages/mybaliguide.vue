<script setup>
import mbgPackages from '~/assets/json/mbgpackages.json';

const { public: { baseURL } } = useRuntimeConfig();
const pageTitle = 'MyBaliGuide';
const pageUrl = `${baseURL}${useRoute().fullPath}`;

useHead({
    title: pageTitle,
    meta: [
        { property: 'og:url', content: pageUrl },
        { property: 'og:title', content: pageTitle },
        { property: 'og:image', content: `${baseURL}/images/mybaliguide-001.webp` },
        { property: 'twitter:url', content: pageUrl },
        { property: 'twitter:title', content: pageTitle },
        { property: 'twitter:image', content: `${baseURL}/images/mybaliguide-001.webp` }
    ]
})

const formatPrice = (amount) => {
    if (typeof amount !== 'number') return amount;
    return new Intl.NumberFormat('en-US', { minimumFractionDigits: 0 }).format(amount);
};
</script>

<template>
    <section class="bg-zinc-50 py-10 md:py-16 lg:py-24">
        <div class="mx-auto max-w-screen-xl md:flex lg:px-16">
            <div class="w-40 px-6 md:w-44 md:shrink-0 md:pl-10 md:pr-0 lg:px-0 lg:w-40">
                <img class="block w-full h-auto" src="/images/mybaliguide.webp" alt="MyBaliGuide">
            </div>
            <div class="mt-8 px-6 md:mt-0 md:px-10 lg:px-16">
                <div class="max-w-xl">
                    <h2 class="uppercase font-semibold text-xs tracking-widest lg:text-sm">
                        Our Brand
                    </h2>
                    <h1 class="font-semibold text-2xl mt-4 tracking-tight md:text-3xl lg:text-4xl">
                        MyBaliGuide
                    </h1>
                    <div class="mt-4 space-y-4 lg:mt-6 lg:max-w-xl">
                        <p>
                            At <span class="font-semibold">MyBaliGuide</span>, we specialize in helping travelers explore the island with confidence and authenticity.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="py-8 md:py-12 lg:py-16">
        <div class="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16 lg:flex lg:gap-x-20 lg:items-center">
            <div class="bg-cover bg-center bg-no-repeat aspect-[4/3] bg-blend-overlay bg-black/10 rounded-xs md:aspect-[16/10] lg:shrink-0 lg:w-1/2 lg:aspect-[16/11]" style="background-image: url('/images/mybaliguide-001.webp');"></div>
            <div class="pt-6 md:pt-8 lg:py-0">
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-4xl">
                    Well-crafted travel experiences with a personal touch
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        Through tailored recommendations, custom itineraries, and deep local insight, we ensure each journey is meaningful and memorable.
                    </p>
                    <p>
                        Our dedicated team of travel experts brings extensive knowledge of Bali's most remarkable locations from iconic landmarks to hidden gems working collaboratively to deliver seamless.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="bg-zinc-50 py-8 md:py-12 lg:py-26">
        <div class="mx-auto max-w-screen-xl px-6 space-y-6 md:px-10 lg:space-y-0 lg:px-16 lg:grid lg:grid-cols-3 lg:gap-x-16">
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    Expert Team
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        <span class="font-semibold">MyBaliGuide</span> is powered by a team of travel professionals with in-depth knowledge of Bali’s destinations, culture, and local experiences. We specialize in creating personalized travel plans that reflect your unique preferences.
                    </p>
                </div>
            </div>
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    Reliable &amp; On Time
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        We are committed to delivering well-organized, timely services. From planning your itinerary to coordinating your activities, we ensure a seamless travel experience from start to finish.
                    </p>
                </div>
            </div>
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    Affordable Solutions
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        We offer high-quality travel services at competitive rates, and we're happy to customize your itinerary to match your budget. Our team is dedicated to finding the best value options without compromising on the quality of your experience.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="py-8 md:py-12 lg:py-16">
        <div class="mx-auto max-w-screen-xl px-6 space-y-5 md:px-10 lg:space-y-0 lg:px-16">
            <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-4xl">
                Our Services
            </h1>
        </div>
        <div class="mx-auto max-w-screen-xl px-6 space-y-5 mt-6 md:mt-8 md:px-10 lg:space-y-0 lg:px-16 lg:mt-10 lg:grid lg:grid-cols-2 lg:gap-6">
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Study Tour Overland Package
                </h1>
                <div class="mt-3">
                    <p>
                        At <span class="font-semibold">MyBaliGuide</span> has been trusted by many schools, with numerous successful tours already completed. We specialize in creating fun, educational, and well-organized programs that provide students with unforgettable experiences in Bali.
                    </p>
                </div>
            </div>
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Company Outing
                </h1>
                <div class="mt-3">
                    <p>
                        Our company outing package is trusted by many reputable companies. We focus on connecting with nature while providing the best facilities and an exciting experience. Our tours offer fun and adventure, ensuring your team has an unforgettable and enjoyable time. Discover more about our exceptional packages!
                    </p>
                </div>
            </div>
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Daily Tour Packages
                </h1>
                <div class="mt-3">
                    <p>
                        Explore Bali at your own pace with our customizable Days Tour Packages, offering 1-Day, 2D1N, 3D2N, and 4D3N options. We create the best experiences you've never felt before, providing top-notch facilities that ensure your comfort while you relax and enjoy the beauty of Bali.
                    </p>
                </div>
            </div>
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Driving License
                </h1>
                <div class="mt-3">
                    <p>
                        At <span class="font-semibold">MyBaliGuide</span> we offer a trusted and affordable service to help tourists get a local motorbike driver's license in Bali. With our assistance, you can enjoy riding around the island freely, legally, and safely making the most of your time exploring the beauty of Bali.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="pb-8 md:pb-12 lg:pb-16">
        <div class="mx-auto max-w-screen-xl px-6 space-y-5 md:px-10 lg:space-y-0 lg:px-16">
            <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-4xl">
                Our Packages
            </h1>
        </div>
        <div class="mx-auto max-w-screen-xl px-6 mt-6 space-y-8 md:space-y-8 md:mt-8 md:px-10 lg:space-y-10 lg:px-16 lg:mt-10">
            <div v-for="mbgPackage in mbgPackages" :key="mbgPackage.title" class="md:flex md:w-full md:gap-8 lg:gap-12">
                <div class="md:w-1/2 lg:w-2/5">
                    <div class="rounded-xs overflow-auto">
                        <img :src="mbgPackage.image" :alt="mbgPackage.title" class="block w-full h-auto" />
                    </div>
                </div>
                <div class="space-y-4 mt-6 md:mt-0 md:w-1/2 lg:w-3/5">
                    <h1 class="text-lg font-semibold md:text-xl lg:text-2xl">{{ mbgPackage.title }}</h1>
                    <p>{{ mbgPackage.description }}</p>

                    <!-- Prices -->
                    <h1 v-if="mbgPackage.prices" class="font-semibold">Package Rates:</h1>
                    <ul v-if="mbgPackage.prices" class="list-disc ms-[18px]">
                        <li v-for="(rate, rIndex) in mbgPackage.prices" :key="`${rate.currency}-${rate.price}-${rIndex}`">
                            {{ rate.currency }} {{ formatPrice(rate.price) }}/pax
                            <template v-if="'min_pax' in rate || 'max_pax' in rate">
                                (
                                <template v-if="'min_pax' in rate">Min {{ rate.min_pax }} pax</template>
                                <template v-if="'min_pax' in rate && 'max_pax' in rate">, </template>
                                <template v-if="'max_pax' in rate">Max {{ rate.max_pax }} pax</template>
                                )
                            </template>
                        </li>
                    </ul>

                    <!-- Highlights -->
                    <h1 v-if="mbgPackage.highlights" class="font-semibold">Highlights:</h1>
                    <ul v-if="mbgPackage.highlights" class="list-disc ms-[18px]">
                        <li v-for="(highlight, hIndex) in mbgPackage.highlights" :key="hIndex">
                            {{ highlight }}
                        </li>
                    </ul>

                    <!-- Includes -->
                    <h1 v-if="mbgPackage.includes" class="font-semibold">Includes:</h1>
                    <ul v-if="mbgPackage.includes" class="list-disc ms-[18px]">
                        <li v-for="(include, iIndex) in mbgPackage.includes" :key="iIndex">
                            {{ include }}
                        </li>
                    </ul>

                    <!-- Excludes -->
                    <h1 v-if="mbgPackage.excludes" class="font-semibold">Excludes:</h1>
                    <ul v-if="mbgPackage.excludes" class="list-disc ms-[18px]">
                        <li v-for="(exclude, eIndex) in mbgPackage.excludes" :key="eIndex">
                            {{ exclude }}
                        </li>
                    </ul>

                    <!-- Special case: single price object -->
                    <div v-if="mbgPackage.price">
                        <h1 class="font-semibold">Price:</h1>
                        {{ mbgPackage.price.currency }} {{ formatPrice(mbgPackage.price.amount) }}
                    </div>

                    <!-- Special case: details -->
                    <h1 v-if="mbgPackage.details" class="font-semibold">Details:</h1>
                    <ul v-if="mbgPackage.details" class="list-disc ms-[18px]">
                        <li v-for="(detail, dIndex) in mbgPackage.details" :key="dIndex">
                            {{ detail }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>