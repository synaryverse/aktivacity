
import Layout from "@/components/layout/Layout"
import Protfolio1 from "@/components/sections/Protfolio1"
import PortfolioTestimonial from "@/components/sections/PortfolioTestimonial"
import PortfolioCTA from "@/components/sections/PortfolioCTA"

export const metadata = {
    title: "Our Portfolio - Aktivacity",
    description: "Explore Aktivacity's work across web development, AI automation, SEO, and digital marketing. See how we deliver measurable results for growing brands.",
    alternates: {
        canonical: "https://aktivacity.com/portfolio/"
    }
}

export default function PortfolioPage() {
    return (
        <Layout
            headerStyle={2}
            footerStyle={3}
            breadcrumbTitle="Our Portfolio"
            breadcrumbSubTitle="From AI solutions to creative campaigns, explore work built to solve real business challenges and deliver measurable results."
        >
            <Protfolio1 />
            <PortfolioTestimonial />
            <PortfolioCTA />
        </Layout>
    )
}
