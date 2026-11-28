import tailwindcss from "@tailwindcss/vite";

const businessName = `Evimeria Indonesia`;
const metaDescription = `We are a trusted local company committed to making it easy for you to travel, live, and invest in Indonesia.`;

export default defineNuxtConfig({
	compatibilityDate: '2025-05-15',
	devtools: { enabled: false },
	css: ['~/assets/css/main.css'],
	vite: {
		plugins: [
			tailwindcss(),
		],
	},
	app: {
        head: {
			script: [
				{
					async: true,
					src: 'https://www.googletagmanager.com/gtag/js?id=AW-XXXXXXXXXX',
				},
				{
					innerHTML: `
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', 'AW-XXXXXXXXXX');
					`,
				},
			],
			htmlAttrs: {
				lang: 'en' // Replace 'en' with the appropriate language code
			},
			titleTemplate: `%s • ${businessName}`,
			link: [
				{ rel: 'icon', href: '/favicon.ico' },
				{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
				{ 
					rel: 'preload', 
					href: 'https://rsms.me/inter/inter.css', 
					as: 'style', 
					onload: "this.rel='stylesheet'" 
				},
				// { 
				// 	rel: 'preload', 
				// 	href: 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..800;1,400..800&family=Gelasio:ital,wght@0,400..700;1,400..700&family=Noto+Serif:ital,wght@0,100..900;1,100..900&display=swap', 
				// 	as: 'style', 
				// 	onload: "this.onload=null;this.rel='stylesheet'" 
				// },
			],
			meta: [
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{ name: 'description', content: metaDescription },
				{ property: 'og:description', content: metaDescription },
				{ property: 'og:type', content: 'website' },
				{ property: 'twitter:card', content: 'summary_large_image' },
				{ property: 'twitter:description', content: metaDescription },
			]
		}
    },
	runtimeConfig: {
		public: {
			baseURL: process.env.NUXT_PUBLIC_BASE_URL || 'https://evimeriaindonesia.com/',
		}
	},
})
