import type React from "react"
import "@/app/globals.css"
import Script from "next/script"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "The Rebels Garage - Expert Vehicle Bodywork & Repairs",
  description:
    "Expert bodywork and repairs for cars, UTVs, box trucks, RVs, Can-Ams, and RZRs. From dents to full collision repairs, we ensure top-quality service.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={inter.className}>
        {children}
        <Script id="google-analytics" strategy="afterInteractive">
          {`if(location.hostname.replace("www.","")==="therebelsgarage.com"){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","G-3R577CL1T8");var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-3R577CL1T8";document.head.appendChild(s)}`}
        </Script>
      </body>
    </html>
  )
}
