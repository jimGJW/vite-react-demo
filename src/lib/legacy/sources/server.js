/**
 * lib/legacy/sources/ · server 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 server，正文已在扫描阶段完成脱敏。
 * 共 14 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "App",
    "label": "App",
    "dir": "app/containers/App",
    "file": "app/containers/App/index.js",
    "lang": "js",
    "lines": 30,
    "code": "/**\n *\n * App.js\n *\n * This component is the skeleton around the actual pages, and should only\n * contain code that should be seen on all pages. (e.g. navigation bar)\n *\n * NOTE: while this component should technically be a stateless functional\n * component (SFC), hot reloading does not currently support SFCs. If hot\n * reloading is not a necessity for you then you can refactor it and remove\n * the linting exception.\n */\n\nimport React from 'react';\nimport { Switch, Route } from 'react-router-dom';\n\nimport HomePage from 'containers/HomePage/Loadable';\nimport NotFoundPage from 'containers/NotFoundPage/Loadable';\n\nexport default function App() {\n  return (\n    <div>\n      <Switch>\n        <Route exact path=\"/\" component={HomePage} />\n        <Route component={NotFoundPage} />\n      </Switch>\n    </div>\n  );\n}\n"
  },
  {
    "name": "HomePage",
    "label": "HomePage",
    "dir": "app/containers/HomePage",
    "file": "app/containers/HomePage/index.js",
    "lang": "js",
    "lines": 26,
    "code": "/*\n * HomePage\n *\n * This is the first thing users see of our App, at the '/' route\n *\n * NOTE: while this component should technically be a stateless functional\n * component (SFC), hot reloading does not currently support SFCs. If hot\n * reloading is not a necessity for you then you can refactor it and remove\n * the linting exception.\n */\n\nimport React from 'react';\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nexport default class HomePage extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <h1>\n        <FormattedMessage {...messages.header} />\n        <div>123132132132132</div>\n      </h1>\n    );\n  }\n}\n"
  },
  {
    "name": "LanguageProvider",
    "label": "LanguageProvider",
    "dir": "app/containers/LanguageProvider",
    "file": "app/containers/LanguageProvider/tests/index.test.js",
    "lang": "js",
    "lines": 50,
    "code": "import React from 'react';\nimport { shallow, mount } from 'enzyme';\nimport { FormattedMessage, defineMessages } from 'react-intl';\nimport { Provider } from 'react-redux';\nimport { browserHistory } from 'react-router-dom';\n\nimport ConnectedLanguageProvider, { LanguageProvider } from '../index';\nimport configureStore from '../../../configureStore';\n\nimport { translationMessages } from '../../../i18n';\n\nconst messages = defineMessages({\n  someMessage: {\n    id: 'some.id',\n    defaultMessage: 'This is some default message',\n    en: 'This is some en message',\n  },\n});\n\ndescribe('<LanguageProvider />', () => {\n  it('should render its children', () => {\n    const children = (<h1>Test</h1>);\n    const renderedComponent = shallow(\n      <LanguageProvider messages={messages} locale=\"en\">\n        {children}\n      </LanguageProvider>\n    );\n    expect(renderedComponent.contains(children)).toBe(true);\n  });\n});\n\ndescribe('<ConnectedLanguageProvider />', () => {\n  let store;\n\n  beforeAll(() => {\n    store = configureStore({}, browserHistory);\n  });\n\n  it('should render the default language messages', () => {\n    const renderedComponent = mount(\n      <Provider store={store}>\n        <ConnectedLanguageProvider messages={translationMessages}>\n          <FormattedMessage {...messages.someMessage} />\n        </ConnectedLanguageProvider>\n      </Provider>\n    );\n    expect(renderedComponent.contains(<FormattedMessage {...messages.someMessage} />)).toBe(true);\n  });\n});\n"
  },
  {
    "name": "NotFoundPage",
    "label": "NotFoundPage",
    "dir": "app/containers/NotFoundPage",
    "file": "app/containers/NotFoundPage/index.js",
    "lang": "js",
    "lines": 26,
    "code": "/**\n * NotFoundPage\n *\n * This is the page we show when the user visits a url that doesn't have a route\n *\n * NOTE: while this component should technically be a stateless functional\n * component (SFC), hot reloading does not currently support SFCs. If hot\n * reloading is not a necessity for you then you can refactor it and remove\n * the linting exception.\n */\n\nimport React from 'react';\nimport { FormattedMessage } from 'react-intl';\n\nimport messages from './messages';\n\nexport default class NotFound extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <h1>\n        <FormattedMessage {...messages.header} />\n      </h1>\n    );\n  }\n}\n"
  },
  {
    "name": "app",
    "label": "app",
    "dir": "app/app",
    "file": "app/app.js",
    "lang": "js",
    "lines": 99,
    "code": "/**\n * app.js\n *\n * This is the entry file for the application, only setup and boilerplate\n * code.\n */\n\n// Needed for redux-saga es6 generator support\nimport 'babel-polyfill';\n\n// Import all the third party stuff\nimport React from 'react';\nimport ReactDOM from 'react-dom';\nimport { Provider } from 'react-redux';\nimport { ConnectedRouter } from 'react-router-redux';\nimport createHistory from 'history/createBrowserHistory';\nimport 'sanitize.css/sanitize.css';\n\n// Import root app\nimport App from 'containers/App';\n\n// Import Language Provider\nimport LanguageProvider from 'containers/LanguageProvider';\n\n// Load the favicon, the manifest.json file and the .htaccess file\n/* eslint-disable import/no-unresolved, import/extensions */\nimport '!file-loader?name=[name].[ext]!./images/favicon.ico';\nimport '!file-loader?name=[name].[ext]!./images/icon-72x72.png';\nimport '!file-loader?name=[name].[ext]!./images/icon-96x96.png';\nimport '!file-loader?name=[name].[ext]!./images/icon-128x128.png';\nimport '!file-loader?name=[name].[ext]!./images/icon-144x144.png';\nimport '!file-loader?name=[name].[ext]!./images/icon-152x152.png';\nimport '!file-loader?name=[name].[ext]!./images/icon-192x192.png';\nimport '!file-loader?name=[name].[ext]!./images/icon-384x384.png';\nimport '!file-loader?name=[name].[ext]!./images/icon-512x512.png';\nimport '!file-loader?name=[name].[ext]!./manifest.json';\nimport 'file-loader?name=[name].[ext]!./.htaccess';\n/* eslint-enable import/no-unresolved, import/extensions */\n\nimport configureStore from './configureStore';\n\n// Import i18n messages\nimport { translationMessages } from './i18n';\n\n// Import CSS reset and Global Styles\nimport './global-styles';\n\n// Create redux store with history\nconst initialState = {};\nconst history = createHistory();\nconst store = configureStore(initialState, history);\nconst MOUNT_NODE = document.getElementById('app');\n\nconst render = (messages) => {\n  ReactDOM.render(\n    <Provider store={store}>\n      <LanguageProvider messages={messages}>\n        <ConnectedRouter history={history}>\n          <App />\n        </ConnectedRouter>"
  },
  {
    "name": "configureStore",
    "label": "配置中心",
    "dir": "app/configureStore",
    "file": "app/configureStore.js",
    "lang": "js",
    "lines": 61,
    "code": "/**\n * Create the store with dynamic reducers\n */\n\nimport { createStore, applyMiddleware, compose } from 'redux';\nimport { fromJS } from 'immutable';\nimport { routerMiddleware } from 'react-router-redux';\nimport createSagaMiddleware from 'redux-saga';\nimport createReducer from './reducers';\n\nconst sagaMiddleware = createSagaMiddleware();\n\nexport default function configureStore(initialState = {}, history) {\n  // Create the store with two middlewares\n  // 1. sagaMiddleware: Makes redux-sagas work\n  // 2. routerMiddleware: Syncs the location/URL path to the state\n  const middlewares = [\n    sagaMiddleware,\n    routerMiddleware(history),\n  ];\n\n  const enhancers = [\n    applyMiddleware(...middlewares),\n  ];\n\n  // If Redux DevTools Extension is installed use it, otherwise use Redux compose\n  /* eslint-disable no-underscore-dangle */\n  const composeEnhancers =\n    process.env.NODE_ENV !== 'production' &&\n    typeof window === 'object' &&\n    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__\n      ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({\n        // TODO Try to remove when `react-router-redux` is out of beta, LOCATION_CHANGE should not be fired more than once after hot reloading\n        // Prevent recomputing reducers for `replaceReducer`\n        shouldHotReload: false,\n      })\n      : compose;\n  /* eslint-enable */\n\n  const store = createStore(\n    createReducer(),\n    fromJS(initialState),\n    composeEnhancers(...enhancers)\n  );\n\n  // Extensions\n  store.runSaga = sagaMiddleware.run;\n  store.injectedReducers = {}; // Reducer registry\n  store.injectedSagas = {}; // Saga registry\n\n  // Make reducers hot reloadable, see http://mxs.is/googmo\n  /* istanbul ignore next */\n  if (module.hot) {\n    module.hot.accept('./reducers', () => {\n      store.replaceReducer(createReducer(store.injectedReducers));\n    });\n  }\n\n  return store;\n}"
  },
  {
    "name": "containers",
    "label": "containers",
    "dir": "app/containers",
    "file": "app/containers/LanguageProvider/tests/index.test.js",
    "lang": "js",
    "lines": 50,
    "code": "import React from 'react';\nimport { shallow, mount } from 'enzyme';\nimport { FormattedMessage, defineMessages } from 'react-intl';\nimport { Provider } from 'react-redux';\nimport { browserHistory } from 'react-router-dom';\n\nimport ConnectedLanguageProvider, { LanguageProvider } from '../index';\nimport configureStore from '../../../configureStore';\n\nimport { translationMessages } from '../../../i18n';\n\nconst messages = defineMessages({\n  someMessage: {\n    id: 'some.id',\n    defaultMessage: 'This is some default message',\n    en: 'This is some en message',\n  },\n});\n\ndescribe('<LanguageProvider />', () => {\n  it('should render its children', () => {\n    const children = (<h1>Test</h1>);\n    const renderedComponent = shallow(\n      <LanguageProvider messages={messages} locale=\"en\">\n        {children}\n      </LanguageProvider>\n    );\n    expect(renderedComponent.contains(children)).toBe(true);\n  });\n});\n\ndescribe('<ConnectedLanguageProvider />', () => {\n  let store;\n\n  beforeAll(() => {\n    store = configureStore({}, browserHistory);\n  });\n\n  it('should render the default language messages', () => {\n    const renderedComponent = mount(\n      <Provider store={store}>\n        <ConnectedLanguageProvider messages={translationMessages}>\n          <FormattedMessage {...messages.someMessage} />\n        </ConnectedLanguageProvider>\n      </Provider>\n    );\n    expect(renderedComponent.contains(<FormattedMessage {...messages.someMessage} />)).toBe(true);\n  });\n});\n"
  },
  {
    "name": "global-styles",
    "label": "global styles",
    "dir": "app/global-styles",
    "file": "app/global-styles.js",
    "lang": "js",
    "lines": 31,
    "code": "import { injectGlobal } from 'styled-components';\n\n/* eslint no-unused-expressions: 0 */\ninjectGlobal`\n  html,\n  body {\n    height: 100%;\n    width: 100%;\n  }\n\n  body {\n    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;\n  }\n\n  body.fontLoaded {\n    font-family: 'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;\n  }\n\n  #app {\n    background-color: #fafafa;\n    min-height: 100%;\n    min-width: 100%;\n  }\n\n  p,\n  label {\n    font-family: Georgia, Times, 'Times New Roman', serif;\n    line-height: 1.5em;\n  }\n`;\n"
  },
  {
    "name": "CODE_OF_CONDUCT.md",
    "label": "CODE_OF_CONDUCT（文档）",
    "dir": "CODE_OF_CONDUCT.md",
    "file": "CODE_OF_CONDUCT.md",
    "lang": "text",
    "lines": 51,
    "code": "# Contributor Code of Conduct\n\nAs contributors and maintainers of this project, and in the interest of\nfostering an open and welcoming community, we pledge to respect all people who\ncontribute through reporting issues, posting feature requests, updating\ndocumentation, submitting pull requests or patches, and other activities.\n\nWe are committed to making participation in this project a harassment-free\nexperience for everyone, regardless of level of experience, gender, gender\nidentity and expression, sexual orientation, disability, personal appearance,\nbody size, race, ethnicity, age, religion, or nationality.\n\nExamples of unacceptable behavior by participants include:\n\n* The use of sexualized language or imagery\n* Personal attacks\n* Trolling or insulting/derogatory comments\n* Public or private harassment\n* Publishing other's private information, such as physical or electronic\n  addresses, without explicit permission\n* Other unethical or unprofessional conduct\n\nProject maintainers have the right and responsibility to remove, edit, or\nreject comments, commits, code, wiki edits, issues, and other contributions\nthat are not aligned to this Code of Conduct, or to ban temporarily or\npermanently any contributor for other behaviors that they deem inappropriate,\nthreatening, offensive, or harmful.\n\nBy adopting this Code of Conduct, project maintainers commit themselves to\nfairly and consistently applying these principles to every aspect of managing\nthis project. Project maintainers who do not follow or enforce the Code of\nConduct may be permanently removed from the project team.\n\nThis Code of Conduct applies both within project spaces and in public spaces\nwhen an individual is representing the project or its community.\n\nInstances of abusive, harassing, or otherwise unacceptable behavior may be\nreported by contacting the project maintainer at contact@mxstbr.com. All\ncomplaints will be reviewed and investigated and will result in a response that\nis deemed necessary and appropriate to the circumstances. Maintainers are\nobligated to maintain confidentiality with regard to the reporter of an\nincident.\n\n\nThis Code of Conduct is adapted from the [Contributor Covenant][homepage],\nversion 1.3.0, available at\n[http://contributor-covenant.org/version/1/3/0/][version]\n\n[homepage]: http://contributor-covenant.org\n[version]: http://contributor-covenant.org/version/1/3/0/\n"
  },
  {
    "name": "CONTRIBUTING.md",
    "label": "CONTRIBUTING（文档）",
    "dir": "CONTRIBUTING.md",
    "file": "CONTRIBUTING.md",
    "lang": "text",
    "lines": 134,
    "code": "# Contributing to react-boilerplate\n\nLove react-boilerplate and want to help? Thanks so much, there's something to do for everybody!\n\nPlease take a moment to review this document in order to make the contribution process easy and effective for everyone involved.\n\nFollowing these guidelines helps to communicate that you respect the time of the developers managing and developing this open source project. In return, they should reciprocate that respect in addressing your issue or assessing patches and features.\n\n## Using the issue tracker\n\nThe [issue tracker](https://github.com/react-boilerplate/react-boilerplate/issues) is\nthe preferred channel for [bug reports](#bugs), [features requests](#features)\nand [submitting pull requests](#pull-requests).\n\n<a name=\"bugs\"></a>\n## Bug reports\n\nA bug is a _demonstrable problem_ that is caused by the code in the repository.\nGood bug reports are extremely helpful - thank you!\n\nGuidelines for bug reports:\n\n1. **Use the GitHub issue search** &mdash; check if the issue has already been reported.\n\n2. **Check if the issue has been fixed** &mdash; try to reproduce it using the latest `master` or development branch in the repository.\n\n3. **Isolate the problem** &mdash; ideally create a [reduced test case](https://css-tricks.com/reduced-test-cases/) and a live example.\n\nA good bug report shouldn't leave others needing to chase you up for more information. Please try to be as detailed as possible in your report. What is your environment? What steps will reproduce the issue? What browser(s) and OS\nexperience the problem? What would you expect to be the outcome? All these details will help people to fix any potential bugs.\n\nExample:\n\n> Short and descriptive example bug report title\n>\n> A summary of the issue and the browser/OS environment in which it occurs. If\n> suitable, include the steps required to reproduce the bug.\n>\n> 1. This is the first step\n> 2. This is the second step\n> 3. Further steps, etc.\n>\n> `<url>` - a link to the reduced test case\n>\n> Any other information you want to share that is relevant to the issue being\n> reported. This might include the lines of code that you have identified as\n> causing the bug, and potential solutions (and your opinions on their\n> merits).\n\n\n<a name=\"features\"></a>\n## Feature requests\n\nFeature requests are welcome. But take a moment to find out whether your idea fits with the scope and aims of the project. It's up to *you* to make a strong case to convince the project's developers of the merits of this feature. Please provide as much detail and context as possible.\n\n\n<a name=\"pull-requests\"></a>\n## Pull requests\n\nGood pull requests - patches, improvements, new features - are a fantastic"
  },
  {
    "name": "Changelog.md",
    "label": "Changelog（文档）",
    "dir": "Changelog.md",
    "file": "Changelog.md",
    "lang": "text",
    "lines": 198,
    "code": "# Changelog\n\n## 3.5 September 2017\n\n## News\n\nSo, a few things have changed in the JS ecosystem since the original release of React Boilerplate, and there was a discussion in #1776 around the it's future. TLDR; we had two incompatible PRs — one for server-side rendering, and another for react-router v4. The community decided that we would keep our dependencies up to date (upgrade react-router) and establish a clear mission for React Boilerplate:\n\n**React Boilerplate is a rock-solid foundation for crafting large, high-performance enterprise-grade frontend web applications that have advanced/custom requirements.**\n- Static output designed for CDN and edge caches\n- Extreme Developer Ergonomics\n  - Parallelized Tests\n  - DLL manifest in development for blazing rebuilds\n  - Scaffolding tools\n- Pre-baked i18n support\n- Low level tooling that gives developer complete control\n\nWe may include SSR in a future version, but for now this is our focus... create-react-app and next.js are doing an awesome job and strongly recommend these projects for most use cases.\n\n### Breaking\n\n- **Upgrade React Router to v4.x.x** (@anuraaga, @Dattaya, et al)\n  - Use React-Loadable for data lifecycle management\n  - Refactor `asyncInjectors`: improve code splitting/saga management\n  - For a complete overview of changes, please see #1746\n\n### Main\n\n- **Upgrade React to v15.6** (@g0ddish)\n- **Upgrade Webpack and related dependencies to v3.x.x** (@KarandikarMihir)\n- **Upgrade `styled-components` to v2.x.x** (@justingreenberg)\n- Replace `babel-preset-hmre` with vanilla Webpack HMR (@Dattaya)\n- Serve Dlls via `add-asset-html-webpack-plugin` (@skidding)\n- Migrate from `React.PropTypes` to `prop-types` (@dennybiasioll\n\n### Other Updates\n\n- Add Stateless Functions to Container generator (@outdooricon)\n- Change development sourcemap style (@samit4me)\n- Create new documentation for dependency updates (@gihrig)\n- Downgrade `sanitize.css` (@Dattaya)\n- Enable rule `react/no-array-index-key` (@carloscuatin)\n- Fix `Intl` polyfill in language generator (@tmf)\n- Handle 204 and 205 HTTP response (@williamdclt)\n- Icon updates and improvements (@samit4me)\n- Import only necessary components for RRv4 (@sorin-davidoi)\n- Improve `<List>` component tests (@chaintng)\n- Improve component tests in demo (@dennybiasiolli)\n- Improve setup to recognize repo before clearing git (@Aftabnack)\n- Make build output less verbose (@KarandikarMihir)\n- Move `onSubmitForm` test into `mapDispatchToProps` test (@tomasfrancisco)\n- NPM script and dependency updates, many fixes (@gihrig)\n- Remove state update in componentWillUpdate (@mawi12345)\n- Remove unused Sinon dependency (@avdeev)\n- Remove route names from `app/routes` (@beardedtim)\n- Rename `store.js` to `configureStore.js` to prevent conflict (@howardya)\n- Separate `dev` and `prod` middleware (@tomazy)\n- Sort ESLint config in `package.json` (@bt)\n- Support OpenType fonts with `.otf` file extension (@kachkaev)\n- Turn `App` into a functional component (@Dattaya)"
  },
  {
    "name": "LICENSE.md",
    "label": "LICENSE（文档）",
    "dir": "LICENSE.md",
    "file": "LICENSE.md",
    "lang": "text",
    "lines": 22,
    "code": "The MIT License (MIT)\n\nCopyright (c) 2017 Maximilian Stoiber\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n"
  },
  {
    "name": "internals",
    "label": "internals",
    "dir": "internals",
    "file": "internals/generators/container/index.js",
    "lang": "js",
    "lines": 171,
    "code": "/**\n * Container Generator\n */\n\nconst componentExists = require('../utils/componentExists');\n\nmodule.exports = {\n  description: 'Add a container component',\n  prompts: [{\n    type: 'list',\n    name: 'type',\n    message: 'Select the base component type:',\n    default: 'Stateless Function',\n    choices: () => ['Stateless Function', 'React.PureComponent', 'React.Component'],\n  }, {\n    type: 'input',\n    name: 'name',\n    message: 'What should it be called?',\n    default: 'Form',\n    validate: (value) => {\n      if ((/.+/).test(value)) {\n        return componentExists(value) ? 'A component or container with this name already exists' : true;\n      }\n\n      return 'The name is required';\n    },\n  }, {\n    type: 'confirm',\n    name: 'wantHeaders',\n    default: false,\n    message: 'Do you want headers?',\n  }, {\n    type: 'confirm',\n    name: 'wantActionsAndReducer',\n    default: true,\n    message: 'Do you want an actions/constants/selectors/reducer tuple for this container?',\n  }, {\n    type: 'confirm',\n    name: 'wantSaga',\n    default: true,\n    message: 'Do you want sagas for asynchronous flows? (e.g. fetching data)',\n  }, {\n    type: 'confirm',\n    name: 'wantMessages',\n    default: true,\n    message: 'Do you want i18n messages (i.e. will this component use text)?',\n  }, {\n    type: 'confirm',\n    name: 'wantLoadable',\n    default: true,\n    message: 'Do you want to load resources asynchronously?',\n  }],\n  actions: (data) => {\n    // Generate index.js and index.test.js\n    var componentTemplate; // eslint-disable-line no-var\n\n    switch (data.type) {\n      case 'Stateless Function': {\n        componentTemplate = './container/stateless.js.hbs';\n        break;"
  },
  {
    "name": "server",
    "label": "server",
    "dir": "server",
    "file": "server/index.js",
    "lang": "js",
    "lines": 47,
    "code": "/* eslint consistent-return:0 */\n\nconst express = require('express');\nconst logger = require('./logger');\n\nconst argv = require('./argv');\nconst port = require('./port');\nconst setup = require('./middlewares/frontendMiddleware');\nconst isDev = process.env.NODE_ENV !== 'production';\nconst ngrok = (isDev && process.env.ENABLE_TUNNEL) || argv.tunnel ? require('ngrok') : false;\nconst resolve = require('path').resolve;\nconst app = express();\n\n// If you need a backend, e.g. an API, add your custom backend-specific middleware here\n// app.use('/api', myApi);\n\n// In production we need to pass these values in instead of relying on webpack\nsetup(app, {\n  outputPath: resolve(process.cwd(), 'build'),\n  publicPath: '/',\n});\n\n// get the intended host and port number, use localhost and port 3000 if not provided\nconst customHost = argv.host || process.env.HOST;\nconst host = customHost || null; // Let http.Server use its default IPv6/4 host\nconst prettyHost = customHost || 'localhost';\n\n// Start your app.\napp.listen(port, host, (err) => {\n  if (err) {\n    return logger.error(err.message);\n  }\n\n  // Connect to ngrok in dev mode\n  if (ngrok) {\n    ngrok.connect(port, (innerErr, url) => {\n      if (innerErr) {\n        return logger.error(innerErr);\n      }\n\n      logger.appStarted(port, prettyHost, url);\n    });\n  } else {\n    logger.appStarted(port, prettyHost);\n  }\n});\n"
  }
]

export default PROJECT_SOURCES
