export default function TechStack() {
    const techStacks = [
        {name: "Languages", icons: [{name: "Javascript", path: "/svg/javascript.svg"}, {name: "Typescript", path: "/svg/typescript.svg"}, {name: "Java", path: "/svg/java.svg"}]},
        {name: "Frameworks and Libraries", icons: [{name: "React", path: "/svg/react.svg"}, {name: "Next.js", path: "/svg/nextdotjs.svg"}, {name: "Node.js", path: "/svg/nodedotjs.svg"}, {name: "Spring Boot", path: "/svg/springboot.svg"}]},
        {name: "Database", icons: [{name: "Oracle DB", path: "/svg/oracledb.svg"}, {name: "MySQL", path: "/svg/mysql.svg"}, {name: "Redis", path: "/svg/redis.svg"}]},
        {name:"Testing", icons:[{name:"Playwright",path:"/svg/playwright.svg"},{name:"Puppeteer",path:"/svg/puppeteer.svg"},{name:"Cucumber",path:"/svg/cucumber.svg"}]},
        {name: "Infrastructure and Cloud", icons: [{name: "AWS", path:"/svg/aws.svg"}, {name: "DynamoDB", path:"/svg/dynamodb.svg"}, {name: "Lambda", path:"/svg/awslambda.svg"}, {name: "S3", path:"/svg/awss3.svg"}, {name: "API Gateway", path:"/svg/awsapigateway.svg"}]},
        {name: "Tools and Platforms", icons: [{name: "Git", path: "/svg/git.svg"}, {name: "Postman", path: "/svg/postman.svg"}, {name: "Elasticsearch", path: "/svg/elasticsearch.svg"}, {name: "Docker", path: "/svg/docker.svg"}, {name: "VS Code", path: "/svg/vscode.svg"}]}
    ]

    function techStackIcon(name: string, path: string) {
        return (
            <div className="indicator">
                <span className="indicator-item badge badge-xs border-stone-400 border-dashed bg-blue-300 text-stone-100">{name}</span>
                <img src={path} className="w-10 h-10 brightness-0"/>
            </div>
        );
    }

    function generateTechStackList() {
        return (
            techStacks.map((techStack) => (
                <div key={techStack.name}>
                    <div className="py-4">{techStack.name}</div>
                    <div className="flex justify gap-12 pl-4">
                        {techStack.icons.map((icon, index) => (
                            <div key={index}>{techStackIcon(icon.name, icon.path)}</div>
                        ))}
                    </div>
                </div>
            ))
        );
    }

    return (
        <div className="p-6 bg-stone-100 text-stone-900" id="techStack">
            <h2 className="text-lg font-bold">Tech Stack</h2>
            {generateTechStackList()}
        </div>
    );
}