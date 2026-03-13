import type {JSX} from "react";

const FOOTER_CLASS = {
    container: 'flex justify-between py-5',
    policy: 'flex items-center gap-2',
    social: 'flex items-center gap-2',
    icon: 'max-h-[1rem] object-cover object-cover',
    iconPolicy: '[&>*:last-child]:w-[50%]'
}

const POLICY_URLS = ['/logo_mini.png', '/icon_made_ua.png', '/icon_policy.png']
const SOCIAL_URLS = ['/icon_mc.png', '/icon_visa.png', '/icon_apple.png', '/icon_google.png']

export const Footer = (): JSX.Element => {
    return (
        <footer className={FOOTER_CLASS.container}>
            <div className={`${FOOTER_CLASS.policy} ${FOOTER_CLASS.iconPolicy}`}>
                {POLICY_URLS.map(url =>
                    <a key={url} href='#'><img className={FOOTER_CLASS.icon} alt='icon' src={url}/></a>
                )}
            </div>
            <div className={FOOTER_CLASS.social}>
                {SOCIAL_URLS.map(url =>
                    <a key={url} href='#'><img className={FOOTER_CLASS.icon} alt='icon' src={url}/></a>
                )}
            </div>
        </footer>
    )
}