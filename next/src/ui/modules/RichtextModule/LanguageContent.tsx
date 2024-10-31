"use client"

import Content from "@/ui/modules/RichtextModule/Content";
import {useLanguage} from "@/context/LanguageContext";

export default function LanguageContent({
                                    value,
                                    className,
                                }: { value: any } & React.HTMLProps<HTMLDivElement>) {

    const {language} = useLanguage()

    return (
        <Content
            value={language==="en"?value.body:value.body_dutch?value.body_dutch:value.body}
            className={className}
        >
            <hr />
        </Content>
    )
}
