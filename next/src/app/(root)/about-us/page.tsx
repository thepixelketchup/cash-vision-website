import React from 'react'
import AboutBanner from "@/ui/AboutBanner";
import Testimonials from "@/ui/tax-mortgage/Testimonials";
import BottomBanner from "@/ui/modules/blog/BottomBanner";
import Team from "@/ui/Team";
import AboutServices from "@/ui/AboutServices";

const page = () => {
	return <>
		<AboutBanner/>
		<Team/>
		<AboutServices/>
		{/*<Testimonials category="about"/>*/}
		<BottomBanner/>
	</>
}

export default page
