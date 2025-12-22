export default function Skills() {
    return (
        <div className="p-6 bg-stone-100 text-stone-900">
            <h2 className="font-md font-bold">Tech Stack</h2>
            <h3 className="text-orange-300 pb-4 pl-4">What can I do for you?</h3>
            <div className="pb-4">Languages</div>
                <div className="flex justify gap-4 pl-4 brightness-0">
                    <img src="/svg/javascript.svg" className="w-10 h-10"/>
                    <img src="/svg/typescript.svg" className="w-10 h-10"/>
                    <img src="/svg/java.svg" className="w-10 h-10"/>
                </div>
            <div className="py-4">Frameworks and Libraries</div>
            <div className="flex justify gap-4 pl-4 brightness-0">
                <img src="/svg/react.svg" className="w-10 h-10"/>
                <img src="/svg/nextdotjs.svg" className="w-10 h-10"/>
                <img src="/svg/nodedotjs.svg" className="w-10 h-10"/>
                <img src="/svg/springboot.svg" className="w-10 h-10"/>
                <img src="/svg/apollographql.svg" className="w-10 h-10"/>
            </div>
            <div className="py-4">Testing</div>
            <div className="flex justify gap-4 pl-4 brightness-0">
                <img src="/svg/playwright.svg" className="w-10 h-10"/>
                <img src="/svg/puppeteer.svg" className="w-10 h-10"/>
                <img src="/svg/cucumber.svg" className="w-10 h-10"/>
            </div>
        </div>
    );
}