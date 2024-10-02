import Script from 'next/script'
import Image from "next/image";
import logo from "@/assets/logo.webp"

const page = () => {
	return (
		<div className="min-h-screen flex flex-col items-center w-full py-10 px-mobileSides xl:px-sides">
			<Image src={logo} alt="cash vision" className="invert m-5"/>
			<iframe
				data-hypotheekbond-tool="renteoverzicht-all-iframe"
				data-auto-scrolling="enabled"
				src="https://07c0bc1c-0d9b-45ea-9278-6a3927522b4d.tools.hypotheekbond.nl/maxmortgage"
				style={{ width: '100%', minHeight: '800px' }}
				frameBorder="0"
				scrolling="yes"
				referrerPolicy="origin"
				allowTransparency={true}
			></iframe>
			<Script
				type="text/javascript"
				src="https://s.hstatic.nl/js/iframe/iframeResizer.min.js"
			></Script>
		</div>
	)
}


export default page
