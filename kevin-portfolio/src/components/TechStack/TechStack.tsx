export default function TechStack() {
    return (
        <div className="p-6 bg-stone-100 text-stone-900" id="techStack">
            <h2 className="font-md font-bold">Tech Stack</h2>
            <h3 className="text-blue-400 pb-4 pl-4">What can I do for you?</h3>
            <div className="pb-4">Languages</div>
                <div className="flex justify gap-12 pl-4">
                    <div className="indicator">
                        <span className="indicator-item badge badge-xs border-stone-400 border-dashed border-2 bg-orange-300 text-stone-100">Javascript</span>
                            <img src="/svg/javascript.svg" className="w-10 h-10 brightness-0"/>
                    </div>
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
            <div className="py-4">Database</div>
            <div className="flex justify gap-4 pl-4 brightness-0">
                <img src="/svg/oracledb.svg" className="w-10 h-10"/>
                <img src="/svg/mysql.svg" className="w-10 h-10"/>
                <img src="/svg/redis.svg" className="w-10 h-10"/>
                <img src="/svg/dynamodb.svg" className="w-10 h-10"/>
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