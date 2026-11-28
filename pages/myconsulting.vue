<script setup>
const { public: { baseURL } } = useRuntimeConfig();
const pageTitle = 'MyConsulting';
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
</script>

<template>
    <section class="bg-zinc-50 py-10 md:py-16 lg:py-24">
        <div class="mx-auto max-w-screen-xl md:flex lg:px-16">
            <div class="w-40 px-6 md:w-44 md:shrink-0 md:pl-10 md:pr-0 lg:px-0 lg:w-40">
                <img class="block w-full h-auto" src="/images/myconsulting.webp" alt="MyBaliGuide">
            </div>
            <div class="mt-8 px-6 md:mt-0 md:px-10 lg:px-16">
                <div class="max-w-xl">
                    <h2 class="uppercase font-semibold text-xs tracking-widest lg:text-sm">
                        Our Brand
                    </h2>
                    <h1 class="font-semibold text-2xl mt-4 tracking-tight md:text-3xl lg:text-4xl">
                        MyConsulting
                    </h1>
                    <div class="mt-4 space-y-4 lg:mt-6 lg:max-w-2xl">
                        <p>
                            <span class="font-semibold">MyConsulting</span> is an agency that provides you with all legal things needed including professional/legal advice, guidance, and actionable solutions to businesses experiencing issues.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="py-8 md:py-12 lg:py-26">
        <div class="mx-auto max-w-screen-xl px-6 space-y-6 md:px-10 lg:space-y-0 lg:px-16 lg:grid lg:grid-cols-3 lg:gap-x-16">
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    Expert Team
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        Our team has in-depth knowledge of Indonesian business regulations and industry practices. We are committed to supporting your business goals with clear, practical, and strategic guidance.
                    </p>
                </div>
            </div>
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    On Time
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        We are dedicated to delivering our services within an efficient timeframe, ensuring all outcomes meet the high standards our clients expect—without delays or compromises.
                    </p>
                </div>
            </div>
            <div>
                <h1 class="tracking-tight font-semibold text-2xl md:text-3xl lg:text-3xl">
                    Affordable
                </h1>
                <div class="mt-4 space-y-4 lg:mt-6">
                    <p>
                        Our services are carefully priced to offer excellent value, making professional business consulting accessible and cost-effective for companies of all sizes.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="pb-8 md:pb-12 lg:pb-16">
        <div class="mx-auto max-w-screen-xl px-6 space-y-5 md:px-10 lg:space-y-0 lg:px-16 lg:grid lg:grid-cols-2 lg:gap-6">
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Business Establishment in Indonesia
                </h1>
                <div class="mt-3">
                    <p>
                        To legally operate a business in Indonesia, proper company registration is essential. Understanding the right business structure and following the correct legal procedures will ensure your operations are compliant from the start. Explore your options and learn more about the registration process.
                    </p>
                </div>
            </div>
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Legal Assistance
                </h1>
                <div class="mt-3">
                    <p>
                        Our experienced in-house legal consultants and lawyers are ready to support your business in complying with all relevant Indonesian laws and regulations. We also provide personalized legal advice for both corporate and individual matters. Whether you need assistance in drafting agreements, reviewing contracts, or managing potential disputes, our team is committed to protecting your interests and minimizing legal risks.
                    </p>
                </div>
            </div>
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Tax and Accounting
                </h1>
                <div class="mt-3">
                    <p>
                        In Indonesia, both individuals and companies are required to submit annual income tax reports. Corporate entities must file tax reports even in the absence of income. For individuals, any foreign national residing in Indonesia for more than 183 days within a 12-month period is considered a tax resident and must report their personal income tax regardless of the currency used. Our team ensures full compliance and provides reliable support for all your tax and accounting needs.
                    </p>
                </div>
            </div>
            <div class="border border-zinc-200 rounded-xl p-7 lg:p-9">
                <h1 class="tracking-tight font-semibold text-xl md:text-2xl">
                    Individual Services
                </h1>
                <div class="mt-3">
                    <p>
                        We provide assistance with a range of essential personal documents to support your stay in Bali. These include police clearance letters (STM), certificate of residence (SKTT), domicile letters, and driver's licenses. Our team ensures the process is smooth, compliant, and stress-free.
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>