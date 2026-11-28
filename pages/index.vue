<script setup>
import { Carousel } from "@fancyapps/ui/dist/carousel/carousel.esm.js";
import "@fancyapps/ui/dist/carousel/carousel.css";

const { public: { baseURL } } = useRuntimeConfig();
const pageTitle = 'Simplifying Life & Investment in Indonesia';
const pageUrl = `${baseURL}${useRoute().fullPath}`;

useHead({
    title: pageTitle,
    meta: [
        { property: 'og:url', content: pageUrl },
        { property: 'og:title', content: pageTitle },
        { property: 'og:image', content: `${baseURL}/images/home-001.webp` },
        { property: 'twitter:url', content: pageUrl },
        { property: 'twitter:title', content: pageTitle },
        { property: 'twitter:image', content: `${baseURL}/images/home-001.webp` }
    ]
})

const testimonials = [
    {
        image: "https://lh3.googleusercontent.com/a-/AD_cMMQQIER4ZBUPRvAzl2NUPMB3ldgiq3Rcw5cpQDJdQIlxB7LO=w36-h36-p-rp-mo-br100",
        name: 'Лілія Бутенко',
        testimonial: 'This is a great company! Everything is clear and understandable. Anggi is quick to respond, even considering the time difference ♥️also gave all the information I needed. My visa was ready even earlier than stated. I recommend my VISA INDONESIA to everyone. Thank you for your kindness, professionalism and speed! Дякую Вам за допомогу!',
        origin: 'Rusia',
        url: 'https://g.co/kgs/kg3xua'
    },
    {
        image: "https://lh3.googleusercontent.com/a-/AD_cMMRPnbcZWsYvSTAguU9n0qYHdWV19eV_hg6fdnrG9Dj7IA=w36-h36-p-rp-mo-ba3-br100",
        name: 'Javier Albeniz',
        testimonial: 'If you are looking for a visa service agent, these guys are the ones to go with. We were extending out VoA and had some bad experiences with other agents. My Visa Indonesia were very profesional, spoke great english and answered our WhatsApp messages very quickly. They have a very pleasant office in Kuta and will give you exact information of what the process is and what to expect in the immigration office.',
        origin: 'Spain',
        url: 'https://g.co/kgs/JA3rS1'
    },
    {
        image: "https://lh3.googleusercontent.com/a/AAcHTteKr3VnAMgv8msMVEK1FLuWb4RfzAezCV6yhb1eBLXF=w36-h36-p-rp-mo-br100",
        name: 'Zhuo Chen',
        testimonial: 'Great team. Fair prices. Saved me lots of time compared to doing it myself. Literally 10 minutes at their office to see what kind of help I needed, then 30 minutes at immigration office to do biometrics (I’m pretty sure they fast track you also). And then pick up your passport with visa. Quick and painless. Well worth it.',
        origin: 'Hong Kong',
        url: 'https://g.co/kgs/vZQt8R'
    },
    {
        image: "https://lh3.googleusercontent.com/a-/AD_cMMSOZhq9UQj4-EGvcRYb-qM1WuNnKiTve2QAfd70j8HSWl0=w36-h36-p-rp-mo-br100",
        name: 'Caroline Scott',
        testimonial: 'Sherly was fantastic. I was nervous about finding the right agency to assist me with my visa requirements. Sherly’s knowledge and communication with me was informative and always prompt, which made me feel confident I was working with the right agency. Thank you making the process smooth, easy and stress free.',
        origin: 'United States',
        url: 'https://g.co/kgs/hcdqGV'
    },
    {
        image: "https://lh3.googleusercontent.com/a/AAcHTtdVtvkEvNLrrrjHDUC1FfE5DaCIs2lPb3-wKr0gsTPOxA=w36-h36-p-rp-mo-br100",
        name: 'Sella Octavia',
        testimonial: 'Great service! At first I was reluctant as never had anyone that I know of using their service and only find out about them through instagram but it doesn\'t disappoint us at all. They are very helpful and attentive and price is quite competitive as well. Will definitely use their service again and recommend to my friends & family.',
        origin: 'Spain',
        url: 'https://g.co/kgs/qEAkuZ'
    },
]

const container = ref(null);
let carousel = null;
const carouselPage = ref(1);

function updateCarouselPage(page) {
    carouselPage.value = page + 1;
}

function handleCarouselChange(instance) {
    const page = instance.page;
    updateCarouselPage(page);
}

const carouselOptions = ref({
    Dots: true,
    on: {
        change: (instance) => {
            handleCarouselChange(instance);
        },
    },
    infinite: false,
    Navigation: false,
    breakpoints: {
        "(min-width: 1024px)": {
        },
    },
});

onMounted(() => {
    carousel = new Carousel(container.value, carouselOptions.value);
});

const goToNextSlide = () => {
    if (carousel) {
        carousel.slideNext();
    }
};

const goToPrevSlide = () => {
    if (carousel) {
        carousel.slidePrev();
    }
};
</script>

<template>
    <a href="https://wa.me/6287858416602" target="_blank" class="fixed z-50 !shadow-sm bg-[#57D365] bottom-6 right-6 text-white flex items-center gap-2 px-3.5 py-2 rounded-xl hover:brightness-110">
        <span class="whitespace-nowrap font-medium">Get in touch</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" class="block w-7 h-7"><rect width="256" height="256" fill="none"/><path d="M72,104a32,32,0,0,1,32-32l16,32-12.32,18.47a48.19,48.19,0,0,0,25.85,25.85L152,136l32,16a32,32,0,0,1-32,32A80,80,0,0,1,72,104Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="12"/><path d="M79.93,211.11a96,96,0,1,0-35-35h0L32.42,213.46a8,8,0,0,0,10.12,10.12l37.39-12.47Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="12"/></svg>
    </a>

    <section class="py-8 md:py-12 lg:py-16">
        <div class="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16 lg:flex lg:gap-x-20 lg:items-center">
            <div class="bg-cover bg-center bg-no-repeat aspect-[4/3] bg-blend-overlay bg-black/10 rounded-xs md:aspect-[16/10] lg:shrink-0 lg:w-1/2 lg:aspect-[16/11] lg:order-2" style="background-image: url('/images/about-001.webp');"></div>
            <div class="pt-6 md:pt-8 lg:py-0 lg:order-1">
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-5xl">
                    Welcome to Evimeria Indonesia
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        We help you start and manage a business in Bali. Providing the best service is the main goal of our company, in order to create satisfaction for all our customers.
                    </p>
                </div>
                <div class="mt-6">
                    <a class="btn-primary !py-3" :href="'/about'">
                        <span>Get to know</span>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <section class="bg-zinc-50 py-8 md:py-12 lg:py-20">
        <div class="mx-auto max-w-screen-xl px-6 space-y-5 md:px-10 lg:space-y-0 lg:px-16">
            <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                Our Brands
            </h1>
        </div>
        <div class="mx-auto max-w-screen-xl px-6 space-y-5 mt-6 md:mt-8 md:px-10 lg:space-y-0 lg:px-16 lg:mt-10 lg:grid lg:grid-cols-1 lg:gap-6">
            <div class="bg-white border border-zinc-200 rounded-xl p-7 md:flex md:gap-14 lg:p-9">
                <div class="w-36 md:w-40 md:shrink-0 md:pr-0 lg:px-0 lg:w-40">
                    <img class="block w-full h-auto" src="/images/myvisaindonesia.webp" alt="MyBaliGuide">
                </div>
                <div class="mt-8 md:mt-0">
                    <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                        MyVisaIndonesia
                    </h1>
                    <div class="mt-3 md:mt-0">
                        <p>
                            Navigating Indonesia’s immigration process can be tricky, but My Visa Indonesia makes it easy. Our expert team ensures a smooth, hassle-free experience with reliable and efficient visa services. We provide personalized solutions so you can focus on what matters most. Let us handle your visa needs with professionalism and care!
                        </p>
                    </div>
                    <div class="mt-8">
                        <a class="btn-primary !py-3" :href="'https://myvisaindonesia.com'">
                            <span>Learn more</span>
                        </a>
                    </div>
                </div>
            </div>
            <div class="bg-white border border-zinc-200 rounded-xl p-7 md:flex md:gap-14 lg:p-9">
                <div class="w-36 md:w-40 md:shrink-0 md:pr-0 lg:px-0 lg:w-40">
                    <img class="block w-full h-auto" src="/images/myconsulting.webp" alt="MyBaliGuide">
                </div>
                <div class="mt-3 md:mt-0">
                    <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                        MyConsulting
                    </h1>
                    <div class="mt-3">
                        <p>
                            My Consulting is your trusted partner for all legal things needs in Indonesia. We offer professional legal advice, guidance, and actionable solutions for individuals and businesses experiencing. We have partnership with highly experienced lawyers and notaries to ensure every legal matter is handled with care and precision. In addition to legal services, we also offer visa and travel consultation to help make your experience in Indonesia smooth and stress-free. Your trust is our top priority.
                        </p>
                    </div>
                    <div class="mt-8">
                        <a class="btn-primary !py-3" :href="'/myconsulting'">
                            <span>Learn more</span>
                        </a>
                    </div>
                </div>
            </div>
            <div class="bg-white border border-zinc-200 rounded-xl p-7 md:flex md:gap-14 lg:p-9">
                <div class="w-36 md:w-40 md:shrink-0 md:pr-0 lg:px-0 lg:w-40">
                    <img class="block w-full h-auto" src="/images/mybaliguide.webp" alt="MyBaliGuide">
                </div>
                <div class="mt-3 md:mt-0">
                    <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                        MyBaliGuide
                    </h1>
                    <div class="mt-3">
                        <p>
                            My Bali Guide helps travelers explore Bali with the best recommendations, customized itineraries, and local insights for a truly unforgettable journey. Whether you're seeking adventure, cultural experiences, or a peaceful escape, we’re here to guide you every step of the way. Our mission is to provide exceptional service, ensuring enjoyable and hassle-free travel that exceeds expectations making us "The Only Travel Agency You'll Ever Need!"
                        </p>
                    </div>
                    <div class="mt-8">
                        <a class="btn-primary !py-3" :href="'/mybaliguide'">
                            <span>Learn more</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="py-8 md:py-12 lg:py-20">
        <div class="mx-auto max-w-screen-xl px-6 space-y-5 md:px-10 lg:space-y-0 lg:px-16">
            <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                Hear from our satisfied clients
            </h1>
        </div>
        <div class="mx-auto max-w-screen-xl px-6 mt-6 md:mt-8 md:px-10 lg:mt-10 lg:px-16">
            <div class="f-carousel" ref="container">
                <div v-for="testimonial in testimonials" class="f-carousel__slide !mb-6 md:!w-1/2 lg:!w-1/3">
                    <div class="bg-white border border-zinc-200 rounded-md mx-6 md:mx-3">
                        <div class="p-8 text-start">
                            <p class="mb-4 line-clamp-6 sm:line-clamp-3 lg:line-clamp-4">"{{ testimonial.testimonial }}</p>
                            <a :href="testimonial.url" target="_blank" class="text-sky-600 text-sm">Read more</a>
                        </div>
                        <div class="border-t border-gray-200 flex items-center py-6 px-8">
                            <div class="shrink-0 text-start">
                                <h1 class="font-semibold">{{ testimonial.name }}</h1>
                                <p>{{ testimonial.origin }}</p>
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="stroke-1 w-7 h-7 shrink-0 stroke-gray-400 block ms-auto"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/></svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>