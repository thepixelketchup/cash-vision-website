"use client"

import React from 'react'
import AboutBanner from "@/ui/AboutBanner";
import Testimonials from "@/ui/tax-mortgage/Testimonials";
import BottomBanner from "@/ui/modules/blog/BottomBanner";
import Team from "@/ui/Team";
import AboutServices from "@/ui/AboutServices";
import {useLanguage} from "@/context/LanguageContext";

const page = () => {

	const {translations} = useLanguage();

	return <>
		<AboutBanner heading={translations.aboutUs.banner.heading} breadcrumbs={translations.aboutUs.banner.breadcrumbs} />
		<Team title={translations.aboutUs.team.title} teamData={translations.aboutUs.team.teamData} />
		<AboutServices title={translations.aboutUs.services.title} description={translations.aboutUs.services.description} servicesDesc={translations.aboutUs.services.servicesDesc} />
		<Testimonials title={translations.aboutUs.testimonials.title} description={translations.aboutUs.testimonials.description} testimonialData={translations.aboutUs.testimonials.testimonialsData} category="about"/>
		<BottomBanner/>
	</>
}

export default page
