<template>
    <footer class="bg-zinc-100">
        <div class="mx-auto max-w-screen-xl py-10 px-6 md:py-16 md:px-10 lg:px-16 lg:py-16">
            <div class="grid grid-cols-1 gap-7 lg:grid-cols-5 lg:gap-x-20 *:bg-transparent">
                <div class="lg:col-span-2">
                    <div class="footer-logo-container">
                        <a href="/" class="inline-block" aria-label="Footer Home Link">
                            <LogoFull class="block h-14" />
                        </a>
                    </div>
                    <a class="opacity-70 font-normal mt-6 block hover:opacity-100" target="_blank" :href="'https://maps.app.goo.gl/81LNwyauPUB97KLB9'">
                        Jl. Patih Jelantik No.57, Legian, Kec. Kuta, Kabupaten Badung, Bali 80361
                    </a>
                </div>
                <div>
                    <ul class="list-none space-y-2.5">
                        <li class="font-semibold text-base">
                            Get in Touch
                        </li>
                        <li>
                            <a class="opacity-70 font-normal hover:opacity-100" :href="`mailto:ask@evimeriaindonesia.com`">
                                ask@evimeriaindonesia.com
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal text-[15px] hover:opacity-100" :href="`tel:+6287788139023`">
                                +62 877 8813 9023
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal flex items-center gap-x-1.5 hover:opacity-100" target="_blank" :href="'https://wa.me/6287788139023'">
                                <svg class="!w-5 !h-5" xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M185.79,148.42l-32-16a4,4,0,0,0-4,.25l-16.64,11.1a44.56,44.56,0,0,1-20.91-20.91l11.1-16.64a4,4,0,0,0,.25-4l-16-32A4,4,0,0,0,104,68a36,36,0,0,0-36,36,84.09,84.09,0,0,0,84,84,36,36,0,0,0,36-36A4,4,0,0,0,185.79,148.42ZM152,180a76.08,76.08,0,0,1-76-76,28,28,0,0,1,25.58-27.9l13.8,27.61-11,16.54A4,4,0,0,0,104,124a52.43,52.43,0,0,0,28,28,4,4,0,0,0,3.76-.37l16.54-11,27.61,13.8A28,28,0,0,1,152,180ZM128,28A100,100,0,0,0,40.53,176.5l-11.9,35.69a12,12,0,0,0,15.18,15.18l35.69-11.9A100,100,0,1,0,128,28Zm0,192a92,92,0,0,1-46.07-12.35,4.05,4.05,0,0,0-2-.54,3.93,3.93,0,0,0-1.27.21L41.28,219.78a4,4,0,0,1-5.06-5.06l12.46-37.38a4,4,0,0,0-.33-3.27A92,92,0,1,1,128,220Z"></path></svg>
                                <span>WhatsApp</span>
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal flex items-center gap-x-1.5 hover:opacity-100" target="_blank" :href="'https://www.instagram.com/my.bali.guide/'">
                                <svg class="!w-5 !h-5" xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,80a36,36,0,1,1,36-36A36,36,0,0,1,128,164ZM176,28H80A52.06,52.06,0,0,0,28,80v96a52.06,52.06,0,0,0,52,52h96a52.06,52.06,0,0,0,52-52V80A52.06,52.06,0,0,0,176,28Zm44,148a44.05,44.05,0,0,1-44,44H80a44.05,44.05,0,0,1-44-44V80A44.05,44.05,0,0,1,80,36h96a44.05,44.05,0,0,1,44,44ZM188,76a8,8,0,1,1-8-8A8,8,0,0,1,188,76Z"></path></svg>
                                <span>@my.bali.guide</span>
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal flex items-center gap-x-1.5 hover:opacity-100" target="_blank" :href="'https://www.tiktok.com/@my.bali.guide?lang=en'">
                                <svg class="!w-5 !h-5" xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M224,76a52.06,52.06,0,0,1-52-52,4,4,0,0,0-4-4H128a4,4,0,0,0-4,4V156a24,24,0,1,1-34.28-21.69A4,4,0,0,0,92,130.69V88a4,4,0,0,0-4.7-3.94C53.49,90.08,28,121,28,156a72,72,0,0,0,144,0V109.44A99.26,99.26,0,0,0,224,124a4,4,0,0,0,4-4V80A4,4,0,0,0,224,76Zm-4,39.92a91.32,91.32,0,0,1-49.66-17.18A4,4,0,0,0,164,102v54a64,64,0,0,1-128,0c0-29.52,20.32-55.79,48-63v35.31A32,32,0,1,0,132,156V28h32.13A60.11,60.11,0,0,0,220,83.87Z"></path></svg>
                                <span>@my.bali.guide</span>
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal flex items-center gap-x-1.5 hover:opacity-100" target="_blank" :href="'https://www.facebook.com/mybaliguidetravel'">
                                <svg class="!w-5 !h-5" xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm4,191.91V148h28a4,4,0,0,0,0-8H132V112a20,20,0,0,1,20-20h16a4,4,0,0,0,0-8H152a28,28,0,0,0-28,28v28H96a4,4,0,0,0,0,8h28v71.91a92,92,0,1,1,8,0Z"></path></svg>
                                <span>My Bali Guide </span>
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul class="list-none space-y-2.5" role="navigation" aria-label="Discover Links">
                        <li class="font-semibold text-base">
                            Discover
                        </li>
                        <li>
                            <a class="opacity-70 font-normal hover:opacity-100" :href="'https://myvisaindonesia.com/'">
                                MyVisaIndonesia
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal hover:opacity-100" :href="'/myconsulting'">
                                MyConsulting
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal hover:opacity-100" :href="'/mybaliguide'">
                                MyBaliGuide
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul class="list-none space-y-2.5" role="navigation" aria-label="Company Links">
                        <li class="font-semibold text-base">
                            Company
                        </li>
                        <li>
                            <a class="opacity-70 font-normal hover:opacity-100" :href="'/about'">
                                About Us
                            </a>
                        </li>
                        <li>
                            <a class="opacity-70 font-normal hover:opacity-100" :href="'/contact'">
                                Contact Us
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="bg-zinc-100">
            <div class="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16">
                <div class="py-8 flex flex-wrap gap-y-1.5 gap-x-16 items-center justify-between border-t border-t-zinc-200 ">
                    <div class="text-sm">
                        {{ new Date().getFullYear() }} Evimeria Indonesia, Badung, Bali, Indonesia
                    </div>
                    <div class="shrink-0">
                        <ul class="list-none flex items-center gap-x-2">
                            <!-- <li>
                                <a href="https://instagram.com/rimbaluna" class="social-link" target="_blank">
                                    Instagram
                                </a>
                            </li>
                            <li>
                                <span>·</span>
                            </li>
                            <li>
                                <a href="https://facebook.com/rimbaluna" class="social-link" target="_blank">
                                    Facebook
                                </a>
                            </li> -->
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</template>