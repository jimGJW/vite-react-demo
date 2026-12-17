/**
 * lib/legacy/sources/ · sample-ec-rule 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 sample-ec-rule，正文已在扫描阶段完成脱敏。
 * 共 12 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "Login",
    "label": "登录",
    "dir": "src/pages/Login",
    "file": "src/pages/Login.jsx",
    "lang": "jsx",
    "lines": 109,
    "code": "/** @format */\n\nimport React, { useState, useContext } from \"react\"\nimport { useLocation, useNavigate } from \"react-router-dom\"\nimport { myContext } from \"@/context/index\"\nimport { Input, message, Button } from \"antd\"\nimport \"@/index.scss\"\nimport \"./login.scss\"\nimport logo from \"@/assets/loginLogo.png\"\nimport rest from \"@/utils/axios\"\nimport urls from \"@/utils/url\"\n\nfunction Login() {\n    const { setUserInfo } = useContext(myContext)\n    const location = useLocation()\n    const navigate = useNavigate()\n    const [loading, setLoading] = useState(false)\n    const [error, setError] = useState(null)\n    const [loginName, setLoginName] = useState(\"\")\n    const [password, setPassword] = useState(\"\")\n\n    const loginClick = async () => {\n        const params = {\n            loginName,\n            password\n        }\n        setLoading(true)\n        rest.post(urls.login, params)\n            .then((data) => {\n                if (data && data.jwtToken) {\n                    window.sessionStorage.setItem(\"sample-ec-rule-token\", data.jwtToken.id_token)\n                    window.sessionStorage.setItem(\"loginName\", data.jwtToken.loginName)\n                    console.log(location.pathname, \"location.pathname\")\n                    if (location.pathname == \"/\" || !location.state) {\n                        navigate(\"/ecrule/status\", { replace: true })\n                    } else {\n                        navigate(`${location.state.pathname}`, { replace: true })\n                    }\n                } else {\n                    setError(\"登录失败\")\n                }\n                setLoading(false)\n            })\n            .catch((err) => {\n                console.log(\"err\", err)\n                setLoading(false)\n            })\n    }\n    const usernameChange = (e) => {\n        const username = e.target.value.trim()\n        if (username) {\n            setLoginName(username)\n        } else {\n            setLoginName(\"\")\n            message.error(\"账号不能为空\")\n        }\n    }\n    const passwordChange = (e) => {\n        const password = e.target.value.trim()\n        if (password) {"
  },
  {
    "name": "edit",
    "label": "edit",
    "dir": "src/pages/edit",
    "file": "src/pages/edit/edit.jsx",
    "lang": "jsx",
    "lines": 294,
    "code": "/** @format */\n\nimport React, { useState, useEffect } from \"react\"\nimport { Button, Form, Input, Select, message } from \"antd\"\nimport rest from \"@/utils/axios\"\nimport urls from \"@/utils/url\"\nimport \"./edit.scss\"\n\nconst Edit = (props) => {\n    const [form] = Form.useForm()\n    const [data, setData] = useState({})\n    const [loading, setLoading] = useState(false)\n\n    const resetForm = () => {}\n\n    const modalityOption = [\n        {\n            value: \"CT\",\n            label: \"CT\"\n        },\n        {\n            value: \"MR\",\n            label: \"MR\"\n        },\n        {\n            value: \"IGS\",\n            label: \"IGS\"\n        }\n    ]\n    useEffect(() => {\n        // setData(props.data)\n    }, [props.data])\n\n    const onSubmit = (values) => {\n        setLoading(true)\n        rest.post(urls.updateRule, values)\n            .then((res) => {\n                if (res && res.code === 200) {\n                    props.onClose()\n                    message.success(\"保存成功\")\n                } else {\n                    message.error(\"保存失败\")\n                }\n                setLoading(false)\n            })\n            .catch((err) => {\n                message.error(\"保存失败\")\n            })\n    }\n\n    return (\n        <div className=\"edit\">\n            <div className=\"edit-header\">编辑规则</div>\n            <div className=\"edit-body\">\n                <Form\n                    layout={\"horizontal\"}\n                    form={form}\n                    labelCol={{\n                        span: 8\n                    }}"
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "src/pages/home",
    "file": "src/pages/home/assetReducer.js",
    "lang": "js",
    "lines": 54,
    "code": "/** @format */\nexport const ACTION_TYPE = {\n\tFETCH_START: \"FETCH_START\",\n\tFETCH_SUCCESS: \"FETCH_SUCCESS\",\n\tFETCH_ERROR: \"FETCH_ERROR\",\n\tSET_PAGE: \"SET_PAGE\",\n\tSET_SEARCH_VALUE: \"SET_SEARCH_VALUE\",\n}\nexport const INITIAL_STATE = {\n\trowData: [],\n\tpage: 0,\n\tassetName: null,\n\ttotalPage: 1,\n\tloading: false,\n\terror: false,\n}\nexport const assetReducer = (state, action) => {\n\tswitch (action.type) {\n\t\tcase \"FETCH_START\":\n\t\t\treturn {\n\t\t\t\t...state,\n\t\t\t\tloading: true,\n\t\t\t\terror: false,\n\t\t\t}\n\t\tcase \"FETCH_SUCCESS\":\n\t\t\treturn {\n\t\t\t\t...state,\n\t\t\t\tloading: false,\n\t\t\t\trowData: action.payload.data,\n\t\t\t\ttotalPage: Math.ceil(action.payload.rowCount / 10),\n\t\t\t}\n\t\tcase \"FETCH_ERROR\":\n\t\t\treturn {\n\t\t\t\t...state,\n\t\t\t\tloading: false,\n\t\t\t\terror: true,\n\t\t\t}\n\t\tcase \"SET_PAGE\":\n\t\t\treturn {\n\t\t\t\t...state,\n\t\t\t\tpage: action.payload,\n\t\t\t}\n\t\tcase \"SET_SEARCH_VALUE\":\n\t\t\treturn {\n\t\t\t\t...state,\n\t\t\t\tassetName: action.payload,\n\t\t\t}\n\t\tdefault:\n\t\t\treturn state\n\t}\n}\n\nexport default assetReducer\n"
  },
  {
    "name": "log",
    "label": "日志",
    "dir": "src/pages/log",
    "file": "src/pages/log/log.jsx",
    "lang": "jsx",
    "lines": 224,
    "code": "/** @format */\n\nimport React, { useState, useEffect } from \"react\"\nimport { Button, Form, Input, Select, DatePicker } from \"antd\"\nimport TableList from \"@/components/TableList\"\nimport rest from \"@/utils/axios\"\nimport urls from \"@/utils/url\"\nimport locale from \"antd/es/date-picker/locale/zh_CN\"\nimport \"dayjs/locale/zh-cn\"\nimport dayjs from \"dayjs\"\n\nimport \"./log.scss\"\n\nconst { RangePicker } = DatePicker\n\nconst Log = () => {\n    const [data, setData] = useState()\n    const [loading, setLoading] = useState(false)\n    const [tableParams, setTableParams] = useState({\n        pagination: {\n            current: 1,\n            pageSize: 10\n        }\n    })\n    const [form] = Form.useForm()\n    const [filterData, setFilterData] = useState({})\n    const columns = [\n        {\n            title: \"Rule ID\",\n            dataIndex: \"ruleId\"\n        },\n        {\n            title: \"Modality\",\n            dataIndex: \"equipmentType\"\n        },\n        {\n            title: \"设备机型Lvl2\",\n            dataIndex: \"modelTwo\"\n        },\n        {\n            title: \"规则名称\",\n            dataIndex: \"ruleName\"\n        },\n        {\n            title: \"报警代码\",\n            dataIndex: \"alertCode\"\n        },\n        {\n            title: \"执行时间\",\n            dataIndex: \"createTime\"\n        },\n        {\n            title: \"执行结果\",\n            dataIndex: \"ruleResultCode\",\n            render: (text) => {\n                if (text === 200) {\n                    return \"成功\"\n                } else if (text === 500) {\n                    return \"失败\"\n                }"
  },
  {
    "name": "page404",
    "label": "page404",
    "dir": "src/pages/page404",
    "file": "src/pages/page404.jsx",
    "lang": "jsx",
    "lines": 32,
    "code": "/** @format */\n\nimport React from \"react\"\nimport { useNavigate } from \"react-router-dom\"\nimport { Button, Result } from \"antd\"\n\nconst Page404 = (props) => {\n    const navigate = useNavigate()\n\n    return (\n        <div className=\"home\">\n            <Result\n                status=\"404\"\n                title=\"页面不存在\"\n                subTitle=\"您访问了不存在的页面.\"\n                extra={\n                    <Button\n                        onClick={() => {\n                            navigate(\"/ecrule/status\", { replace: true })\n                        }}\n                        type=\"primary\"\n                    >\n                        返回首页\n                    </Button>\n                }\n            />\n        </div>\n    )\n}\n\nexport default Page404\n"
  },
  {
    "name": "rules",
    "label": "rules",
    "dir": "src/pages/rules",
    "file": "src/pages/rules/rules.jsx",
    "lang": "jsx",
    "lines": 221,
    "code": "/** @format */\n\nimport React, { useState, useEffect } from \"react\"\nimport { Button, Form, Input, Select, Switch, Modal, message } from \"antd\"\nimport TableList from \"@/components/TableList\"\nimport rest from \"@/utils/axios\"\nimport urls from \"@/utils/url\"\nimport Edit from \"@/pages/edit/edit\"\n\nimport \"./rules.scss\"\nconst Rules = () => {\n    const [data, setData] = useState()\n    const [loading, setLoading] = useState(false)\n    const [editParams, setEditParams] = useState({})\n    const [tableParams, setTableParams] = useState({\n        pagination: {\n            current: 1,\n            pageSize: 10\n        }\n    })\n    const [form] = Form.useForm()\n    const [visible, setVisible] = useState(false)\n    const [filterData, setFilterData] = useState({})\n\n    const columns = [\n        {\n            title: \"Rule ID\",\n            dataIndex: \"ruleId\"\n        },\n        {\n            title: \"Modality\",\n            dataIndex: \"equipmentType\"\n        },\n        {\n            title: \"规则名称\",\n            dataIndex: \"ruleName\"\n        },\n        {\n            title: \"报警代码\",\n            dataIndex: \"alertCode\"\n        },\n        {\n            title: \"失败后重试间隔(秒)\",\n            dataIndex: \"tryInterval\"\n        },\n        {\n            title: \"规则启用状态\",\n            dataIndex: \"status\",\n            render: (status, columns) => {\n                return (\n                    <Switch onChange={(e) => statusChange(e, columns)} defaultChecked={status === 1 ? true : false} />\n                )\n            }\n        },\n        {\n            title: \"操作\",\n            dataIndex: \"action\",\n            render: (text, columns) => {\n                return (\n                    <Button size=\"small\" onClick={() => goEdit(columns)}>"
  },
  {
    "name": "status",
    "label": "status",
    "dir": "src/pages/status",
    "file": "src/pages/status/status.jsx",
    "lang": "jsx",
    "lines": 261,
    "code": "/** @format */\n\nimport React, { useState, useEffect } from \"react\"\nimport { Button, Form, Input, Select, Radio } from \"antd\"\nimport TableList from \"@/components/TableList\"\nimport rest from \"@/utils/axios\"\nimport urls from \"@/utils/url\"\n\nimport \"./status.scss\"\n\nconst Status = () => {\n    const [data, setData] = useState()\n    const [loading, setLoading] = useState(false)\n    const [tableParams, setTableParams] = useState({\n        pagination: {\n            current: 1,\n            pageSize: 10\n        }\n    })\n    const [form] = Form.useForm()\n    const [authMode, setAuthMode] = useState(\"\")\n    const [filterData, setFilterData] = useState({})\n    const authModeOption = [\n        {\n            label: \"SSH\",\n            value: \"key\"\n        },\n        {\n            label: \"账密\",\n            value: \"password\"\n        }\n    ]\n    const columns = [\n        {\n            title: \"System ID\",\n            dataIndex: \"equipmentNumber\"\n        },\n        {\n            title: \"Modality\",\n            dataIndex: \"equipmentType\"\n        },\n        {\n            title: \"设备IP\",\n            dataIndex: \"equipmentIp\"\n        },\n        {\n            title: \"上次配置时间\",\n            dataIndex: \"updateTime\"\n        },\n        {\n            title: \"设备连接状态\",\n            dataIndex: \"online\",\n            render: (online) => {\n                if (online === 0) {\n                    return \"离线\"\n                } else if (online === 1) {\n                    return \"在线\"\n                } else {\n                    return \"\"\n                }"
  },
  {
    "name": "FilterHeader",
    "label": "FilterHeader",
    "dir": "src/components/FilterHeader.jsx",
    "file": "src/components/FilterHeader.jsx",
    "lang": "jsx",
    "lines": 78,
    "code": "/** @format */\n\nimport React, { useState, useEffect, useContext, useReducer, Fragment } from \"react\"\nimport dayjs from \"dayjs\"\nimport { Table, Button, Form, Input, Select } from \"antd\"\nimport { assetReducer, INITIAL_STATE, ACTION_TYPE } from \"../pages/status/assetReducer\"\nimport { getAssetinfos } from \"@/service/index\"\nimport { myContext } from \"@/context/index\"\n\nconst FilterHeader = (props) => {\n    const { onChange, onSubmit } = props\n    const [form] = Form.useForm()\n\n    useEffect(() => {}, [])\n    const onFormChange = (value) => {\n        console.log(\"value\", value)\n    }\n    const onFormSubmit = (values) => {\n        // form.setFieldsValue({ B: 2 })\n        console.log(\"values\", values)\n    }\n    const resetForm = () => {\n        console.log(\"reset\")\n    }\n\n    return (\n        <Form\n            layout={\"inline\"}\n            form={form}\n            // initialValues={{ A: \"1\" }}\n            onValuesChange={onFormChange}\n            onFinish={onFormSubmit}\n        >\n            <Form.Item name=\"systemID\">\n                <Input placeholder=\"请输入设备System ID\" />\n            </Form.Item>\n            <Form.Item name=\"modality\">\n                <Select\n                    // defaultValue=\"lucy\"\n                    style={{\n                        width: \"14rem\"\n                    }}\n                    placeholder=\"请选择Modality\"\n                    options={modalityOption}\n                />\n            </Form.Item>\n            <Form.Item name=\"connectStatus\">\n                <Select\n                    style={{\n                        width: \"14rem\"\n                    }}\n                    placeholder=\"请选择连通状态\"\n                    options={modalityOption}\n                />\n            </Form.Item>\n            <Form.Item name=\"taskStatus\">\n                <Select\n                    style={{\n                        width: \"14rem\"\n                    }}"
  },
  {
    "name": "MyForm",
    "label": "表单",
    "dir": "src/components/MyForm.jsx",
    "file": "src/components/MyForm.jsx",
    "lang": "jsx",
    "lines": 246,
    "code": "/** @format */\n\nimport React, { useEffect, useImperativeHandle, forwardRef } from \"react\"\nimport { useForm, Controller } from \"react-hook-form\"\nimport { Select, Input, InputNumber } from \"antd\"\nimport \"./formstyle.scss\"\n\nexport const MyForm = forwardRef((props, ref) => {\n    const { data, options, onSubmit } = props\n    const { control, handleSubmit, reset } = useForm()\n\n    useEffect(() => {\n        if (data) {\n            reset(data)\n        } else {\n            reset({})\n        }\n    }, [props])\n\n    useImperativeHandle(ref, () => ({\n        resetData: () => {\n            reset({})\n        }\n    }))\n\n    return (\n        <form onSubmit={handleSubmit(onSubmit)}>\n            {creatItem(control, options)}\n            <div className=\"btn-group flex flex--nowrap flex--row\">\n                <button\n                    type=\"button\"\n                    onClick={() => {\n                        props.oncancel && props.oncancel()\n                        reset({})\n                    }}\n                    aria-pressed=\"false\"\n                    className=\"button button--alt-tertiary\"\n                >\n                    取消\n                </button>\n                <button type=\"submit\" aria-pressed=\"false\" className=\"button button--secondary\">\n                    提交\n                </button>\n            </div>\n        </form>\n    )\n})\n\nexport const FormInput = ({ name, control, otherAttribute }) => {\n    return (\n        <Controller\n            name={name}\n            control={control}\n            rules={otherAttribute?.rule}\n            render={({ field, fieldState: { error } }) => {\n                return (\n                    <div className=\"input-box\">\n                        {otherAttribute.label && (\n                            <label\n                                htmlFor=\"name\""
  },
  {
    "name": "PageHeader",
    "label": "PageHeader",
    "dir": "src/components/PageHeader.jsx",
    "file": "src/components/PageHeader.jsx",
    "lang": "jsx",
    "lines": 67,
    "code": "/** @format */\nimport { useLocation } from \"react-router-dom\"\nimport { useState, useEffect } from \"react\"\nimport \"./layout.scss\"\nimport history from \"@/utils/history\"\nimport logo from \"@/assets/logo_h.png\"\n\nexport default function PageHeader() {\n    const location = useLocation()\n    const [current, setCurrent] = useState(\"\")\n\n    useEffect(() => {\n        const current = location.pathname.split(\"/ecrule/\")[1]\n        current && setCurrent(current)\n    }, [location])\n\n    const menuChange = (key) => {\n        setCurrent(key)\n        history.push(`/ecrule/${key}`)\n    }\n\n    const items = [\n        {\n            label: \"设备连接状态\",\n            key: \"status\"\n        },\n        {\n            label: \"抓取规则配置\",\n            key: \"rule\"\n        },\n        {\n            label: \"EC运行日志\",\n            key: \"log\"\n        }\n    ]\n\n    const onBack = () => {\n        window.parent.closeECRuleWindow()\n    }\n\n    return (\n        <div className=\"page-header flex\">\n            <div className=\"flex\">\n                <div className=\"logo\">\n                    <img src={logo} alt=\"\" />\n                </div>\n            </div>\n            <div className=\"nav flex\">\n                {items.map((v) => (\n                    <div\n                        className={`navitem ${current === v.key ? \"active\" : \"\"}`}\n                        key={v.key}\n                        onClick={() => menuChange(v.key)}\n                    >\n                        {v.label}\n                    </div>\n                ))}\n            </div>\n            <div className=\"flex\">\n                <div className=\"button\" onClick={onBack}>"
  },
  {
    "name": "TableList",
    "label": "列表页",
    "dir": "src/components/TableList.jsx",
    "file": "src/components/TableList.jsx",
    "lang": "jsx",
    "lines": 56,
    "code": "/** @format */\n\nimport React, { useState, useEffect, useContext, useReducer, Fragment } from \"react\"\nimport dayjs from \"dayjs\"\nimport { Table, Button, Form, Input, Select } from \"antd\"\nimport { assetReducer, INITIAL_STATE, ACTION_TYPE } from \"../pages/status/assetReducer\"\nimport { getAssetinfos } from \"@/service/index\"\nimport { myContext } from \"@/context/index\"\nimport Log from \"../pages/log/log\"\n\n// import \"./status.scss\"\n\nconst TableList = (props) => {\n    const { columns, dataSource, params, rowKey, onChange } = props\n    const [data, setData] = useState()\n    const [loading, setLoading] = useState(false)\n    const [tableParams, setTableParams] = useState({\n        pagination: {\n            current: 1,\n            pageSize: 10,\n            showSizeChanger: false\n        }\n    })\n\n    useEffect(() => {\n        setTableParams({\n            ...tableParams,\n            pagination: { ...tableParams.pagination, ...params.pagination }\n        })\n    }, [params.pagination])\n\n    const handleTableChange = (pagination) => {\n        setTableParams({\n            ...tableParams,\n            pagination: { ...tableParams.pagination, ...pagination }\n        })\n\n        // `dataSource` is useless since `pageSize` changed\n        if (pagination.pageSize !== tableParams.pagination?.pageSize) {\n            // setData([])\n        }\n    }\n    return (\n        <Table\n            columns={columns}\n            rowKey={(record) => record[rowKey]}\n            dataSource={dataSource}\n            pagination={tableParams.pagination}\n            loading={loading}\n            onChange={onChange}\n        />\n    )\n}\n\nexport default TableList\n"
  },
  {
    "name": "index.html",
    "label": "首页 / 工作台",
    "dir": "index.html",
    "file": "index.html",
    "lang": "html",
    "lines": 16,
    "code": "<!DOCTYPE html>\n<html lang=\"en\">\n\n<head>\n  <meta charset=\"UTF-8\" />\n  <link rel=\"icon\" type=\"image/svg+xml\" href=\"/favicon.ico\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>EC rule</title>\n</head>\n\n<body>\n  <div id=\"root\"></div>\n  <script type=\"module\" src=\"/src/main.jsx\"></script>\n</body>\n\n</html>"
  }
]

export default PROJECT_SOURCES
