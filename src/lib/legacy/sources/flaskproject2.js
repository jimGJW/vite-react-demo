/**
 * lib/legacy/sources/ · flaskProject2 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 flaskProject2，正文已在扫描阶段完成脱敏。
 * 共 2 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "app.py",
    "label": "Flask 应用入口",
    "dir": "app.py",
    "file": "app.py",
    "lang": "python",
    "lines": 140,
    "code": "from flask import Flask , render_template,jsonify,request\r\nimport pymysql\r\napp = Flask(__name__)\r\n\r\ndb_config = {\r\n    'host': 'localhost',\r\n    'user': 'root',\r\n    'password': '911105gjw',\r\n    'database': 'demo',\r\n}\r\n@app.route('/')\r\ndef home():  # put application's code here\r\n    # 在这里调用获取用户表数据的函数\r\n    user_data = get_user_table_data()\r\n    return render_template('index.html', user_data=user_data)\r\ndef connect_db():\r\n    return pymysql.connect(**db_config)\r\n\r\n# 数据库查询函数\r\ndef query(sql, params=None):\r\n    connection = None  # 初始化 connection 变量\r\n    try:\r\n        connection = connect_db()  # 尝试连接数据库\r\n        with connection.cursor() as cursor:\r\n            if params:\r\n                cursor.execute(sql, params)\r\n            else:\r\n                cursor.execute(sql)\r\n            data = cursor.fetchall()\r\n            return data\r\n    except Exception as e:\r\n        print(f\"执行查询时出错：{e}\")\r\n        return []\r\n    finally:\r\n        if connection:\r\n            connection.close()\r\ndef get_user_table_data():\r\n    sql = \"\"\"   \r\n    SELECT warehousecol_code, address,newtime,Planned_storagecapacity,Realtime_inventorynumber,liyonglv FROM warehouse\r\n    \"\"\"\r\n    return query(sql)\r\n\r\n\r\n@app.route('/charts')\r\ndef charts():  # put application's code here\r\n    # 在这里调用获取用户表数据的函数\r\n    sql = \"SELECT warehousecol_code, liyonglv FROM warehouse\"\r\n    data = query(sql)\r\n\r\n\r\n    return render_template('charts.html', warehouse_data=data)\r\n@app.route('/get_warehouse_data/<warehouse_code>')\r\ndef get_warehouse_data(warehouse_code):\r\n    sql = f\"SELECT warehousecol_code, address, newtime, Planned_storagecapacity, Realtime_inventorynumber, liyonglv FROM warehouse WHERE warehousecol_code = '{warehouse_code}'\"\r\n    data = query(sql)\r\n    return jsonify(data)\r\n@app.route('/get_default_warehouse_data')\r\ndef get_default_warehouse_data():\r\n    # 获取默认仓库数据（示例数据）\r\n    sql = \"\"\"   \r"
  },
  {
    "name": "util.py",
    "label": "工具函数",
    "dir": "util.py",
    "file": "util.py",
    "lang": "python",
    "lines": 26,
    "code": "from app import *\r\n\r\ndef get_database():\r\n    db = pymysql.connect(user='root',\r\n    password=\"<已脱敏凭据>\",\r\n    host='127.0.0.1',\r\n    database='test',\r\n    port=3306)\r\n    if db.open:\r\n        cursor = db.cursor()\r\n        return db, cursor\r\n    else:\r\n        raise Exception('数据库连接失败')\r\n\r\ndef close_database(db, cursor):\r\n    cursor.close()\r\n    db.close()\r\n\r\ndef query(sql:str, *args):\r\n    db, cursor = get_database()\r\n    cursor.execute(sql, args)\r\n    result = cursor.fetchall()\r\n    close_database(db, cursor)\r\n    return result\r\n\r\n"
  }
]

export default PROJECT_SOURCES
