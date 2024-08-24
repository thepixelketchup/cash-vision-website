import { FooterLinkType } from "@/types/CustomComponentTypes";

export const footerLinks: Record<string, FooterLinkType[]> = {
    "About Us": [
        {
            link: "Team",
            href: "#"
        },
        {
            link: "Contact Us",
            href: "/contact-us"
        }
    ],
    "Mortgage": [
        {
            link: "Resources",
            href: "#"
        },
        {
            link: "Calculator",
            href: "#"
        },
        {
            link: "Mortgage Interest Rates",
            href: "#"
        },
        {
            link: "Client Login",
            href: "#"
        }
    ],
    "Tax": [
        {
            link: "Resources",
            href: "#"
        },
        {
            link: "Interest Providers",
            href: "#"
        }
    ],
    "Legalities": [
        {
            link: "Privacy Policy",
            href: "/privacy-policy"
        },
        {
            link: "Terms & Conditions",
            href: "/tnc"
        },
        {
            link: "Copyright",
            href: "/copyright"
        },
        {
            link: "Disclaimer",
            href: "/disclaimer"
        },
        {
            link: "Cookie Policy",
            href: "cookie-policy"
        },
        {
            link: "Governance",
            href: "/governance"
        },
        {
            link: "Downloads",
            href: "/downloads"
        }
    ]
}