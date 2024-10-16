import Script from "next/script";

export default function GoogleAnalytics(){
    return <>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-DY59N5L09X"></Script>
        <Script>
            {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-DY59N5L09X');`}
        </Script>
    </>
}