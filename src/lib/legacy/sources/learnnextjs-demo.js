/**
 * lib/legacy/sources/ · learnnextjs-demo 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 learnnextjs-demo，正文已在扫描阶段完成脱敏。
 * 共 3 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "about",
    "label": "about",
    "dir": "pages/about",
    "file": "pages/about.js",
    "lang": "js",
    "lines": 7,
    "code": "import Layout from '../components/layout'\n\nexport default () => (\n    <Layout>\n       <p>This is the about page</p>\n    </Layout>\n)"
  },
  {
    "name": "index",
    "label": "首页 / 工作台",
    "dir": "pages/index",
    "file": "pages/index.js",
    "lang": "js",
    "lines": 45,
    "code": "// This is Link API\nimport Link from 'next/link'\nimport Head from 'next/head'\nimport Header from '../components/header'\nglobal.fetch = require('node-fetch');\n\n// const Index = () => (\n\n// )\n\nexport class Index extends React.Component {\n  static async getInitialProps({ req }) {\n    console.log(req, 'req')\n    const res = await fetch('https://api.github.com/repos/zeit/next.js')\n    const json = await res.json()\n    console.log(json, 'json')\n    return { stars: json.stargazers_count }\n    const userAgent = req ? req.headers['user-agent'] : navigator.userAgent\n    return { userAgent }\n  }\n  render() {\n    return (\n      <div>\n        <Header />\n        <div>\n          Hello World {this.props.userAgent}\n        </div>\n        Next stars: {this.props.stars}\n        <Head>\n          <title>My page title</title>\n          <meta name=\"viewport\" content=\"initial-scale=1.0, width=device-width\" key=\"viewport\" />\n        </Head>\n        <Link href=\"/about\">\n          <a>About Page</a>\n        </Link>\n        <Link href=\"/learn\">\n          <p>Hello Next.js</p>\n        </Link>\n      </div>\n    )\n  }\n}\n\n\nexport default Index"
  },
  {
    "name": "learn",
    "label": "learn",
    "dir": "pages/learn",
    "file": "pages/learn.js",
    "lang": "js",
    "lines": 27,
    "code": "// This is Link API\nimport Link from 'next/link'\nimport Header from '../components/header'\n\nconst Index = () => (\n    <div>\n        <Header />\n        <Link href=\"/about\">\n            <a>About Page</a>\n        </Link>\n        <p>Hello Next.js</p>\n        <p>Hello Next.js</p>\n\n        <p>Hello Next.js</p>\n        <p>Hello Next.js</p>\n        <img src=\"./static/zly-1.jpg\" alt=\"my image\" className=\"imgSRC\" />\n        <style jsx>{`\n            .imgSRC{\n                width:200px;\n                height:200px;\n            }\n        `}\n        </style>\n    </div>\n)\n\nexport default Index"
  }
]

export default PROJECT_SOURCES
