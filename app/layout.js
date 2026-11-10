import "/public/assets/css/bootstrap.min.css";
import "/public/assets/css/all.min.css";
import "/public/assets/css/magnific-popup.css";
import "/public/assets/css/nice-select.css";
import "/public/assets/css/swiper.min.css";
import "/public/assets/css/aos.css";
import "/public/assets/css/main.css";
import "/public/assets/css/theme-light.css";
import "/public/assets/css/why-choose-us.css";
import "/public/assets/css/case-study-stack.css";
import "/public/assets/css/about-sections.css";
import "/public/assets/css/scroll-crawl.css";
import "/public/assets/css/preloader.css";
import "/public/assets/css/buttons.css";
import "/public/assets/css/back-to-top.css";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import InitialLoader from "@/components/elements/InitialLoader";

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--manrope",
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--jakarta",
  display: "swap",
});

export const metadata = {
  title: "AI-Powered Creative & Digital Agency in Pakistan | Aktivacity",
  description: "Aktivacity is an AI-powered creative & digital agency in Pakistan, helping brands grow through smarter development, marketing, design, and automation.",
  keywords: "digital agency Pakistan, AI-powered agency, creative digital agency Karachi, web development Pakistan, SEO services Pakistan, branding agency Pakistan",
  authors: [{ name: "Aktivacity" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  metadataBase: new URL('https://aktivacity.com'),
  alternates: {
    canonical: "/",
    languages: {
      "en": "https://aktivacity.com/",
      "x-default": "https://aktivacity.com/",
    },
  },
  openGraph: {
    type: "website",
    url: "https://aktivacity.com/",
    siteName: "Aktivacity",
    title: "AI-Powered Creative & Digital Agency in Pakistan | Aktivacity",
    description: "Aktivacity is an AI-powered creative & digital agency in Pakistan, helping brands grow through smarter development, marketing, design, and automation.",
    images: [
      {
        url: "https://aktivacity.com/assets/img/og/home-og.jpg",
        width: 1200,
        height: 630,
        alt: "Aktivacity — AI-Powered Creative & Digital Agency in Pakistan",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@aktivacity",
    creator: "@aktivacity",
    title: "AI-Powered Creative & Digital Agency in Pakistan | Aktivacity",
    description: "Aktivacity is an AI-powered creative & digital agency in Pakistan, helping brands grow through smarter development, marketing, design, and automation.",
    images: [
      {
        url: "https://aktivacity.com/assets/img/og/home-og.jpg",
        alt: "Aktivacity — AI-Powered Creative & Digital Agency in Pakistan",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("aktivacity-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`,
          }}
        />
        <meta name="google-site-verification" content="qg3q8Efm3UnoYGTVBquSsBQUy0tJYIzeehTjJnhwUsE" />
        <link
          rel="icon"
          href="/favicons/aktivacity-final.png"
          type="image/png"
        />
        <link
          rel="shortcut icon"
          href="/favicons/aktivacity-final.png"
          type="image/png"
        />
      </head>


      <body
        className={`${manrope.variable} ${jakarta.variable} position-relative bg2-clr`}
      >
        {/* Example: site logo (inside page, not favicon) */}
        {/* <img
          src="/aktivacity-v2.png"
          alt="Aktivacity Logo"
          className="site-logo"
          style={{ borderRadius: "50%" }}
        /> */}


        {/* page loader: only on the first full load of the website, not on page changes */}
        <InitialLoader />
        {children}
      </body>
    </html>
  );
}
