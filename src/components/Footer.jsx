import { resourcesLinks, platformLinks, communityLinks } from "../constants"

const Footer = () => {
  return (
    <footer className="mt-50 border-t py-10 border-neutral-700 items-center mx-20">
        <div className="grid grid-cols-1 items-center justify-center lg:grid-cols-3 gap-4">
            <div>
                <h2 className="text-xl font-bold mb-4">Resources</h2>
                <ul className="space-y-2">
                    {resourcesLinks.map((link, index) => (
                        <li key={index} className="text-gray-900 dark:text-white hover:text-blue-950">
                            <a href="{link.href}">{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="my-7">
                <h2 className="text-xl font-bold mb-4">Platforms</h2>
                <ul className="space-y-2">
                    {platformLinks.map((link, index) => (
                        <li key={index} className="text-gray-900 dark:text-white hover:text-blue-950">
                            <a href="{link.href}">{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h2 className="text-xl font-bold mb-4">Community</h2>
                <ul className="space-y-2">
                    {communityLinks.map((link, index) => (
                        <li key={index} className="text-gray-900 dark:text-white hover:text-blue-950">
                            <a href="{link.href}">{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </footer>
  )
}

export default Footer
