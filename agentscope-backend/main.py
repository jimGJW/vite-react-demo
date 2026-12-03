from __future__ import annotations

import json
import uuid
import asyncio
from datetime import datetime, timezone
from typing import Any

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from content import CONTENT, MODULE_ORDER, MODULE_LABELS

HAENESS_PREFIX = '/api/haeness-agent'
REACT_PREFIX = '/api/react-agent'

app = FastAPI(title="AgentScope Backend (mock)", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"ok": True, "service": "agent-scope-backend", "mock": True}


@app.get("/api/agent-scope/catalog")
def catalog():
    modules = [
        {"key": k, "label": CONTENT[k]["title"]} for k in MODULE_ORDER
    ]
    return {"ok": True, "modules": modules, "stamp": datetime.now(timezone.utc).isoformat()}


@app.post("/api/agent-scope/session")
async def create_session():
    thread_id = f"thr_agentscope_{uuid.uuid4().hex[:12]}"
    surface_id = f"srv_agentscope_{uuid.uuid4().hex[:12]}"
    return {
        "ok": True,
        "threadId": thread_id,
        "surfaceId": surface_id,
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/api/agent-scope/run")
async def run_agent(request: Request):
    payload: dict[str, Any] = await request.json()
    input_text: str = payload.get("input", "")
    scope: str = payload.get("scope", "agent-scope")

    async def event_stream():
        # 模拟 AgentScope ReAct 循环：思考 -> 工具调用 -> 观察 -> 回答
        yield _sse("thinking", "收到请求，正在通过 AgentScope ReAct 循环推理……")
        await asyncio.sleep(0.5)
        yield _sse("tool_call", "调用本地知识库工具检索 AgentScope 接入文档……")
        await asyncio.sleep(0.7)

        answer = (
            f"AgentScope 收到你的输入：「{input_text}」（scope={scope}）。\n\n"
            "这是模拟返回。接入真实后端时，在此替换为 agentscope Agent 的 ReAct 循环输出，"
            "前端页面代码无需改动，只需把端点指向真实的 AgentScope Service。\n\n"
            "建议后续步骤：\n"
            "1. uv pip install agentscope fastapi uvicorn\n"
            "2. 编写 agent.py 实现 ReAct Agent\n"
            "3. 用 uvicorn main:app 启动服务\n"
            "4. 前端 /api/agent-scope/run 即可直连"
        )
        for ch in answer:
            yield _sse("text_delta", ch)
            await asyncio.sleep(0.01)
        yield _sse("done", "")

    return StreamingResponse(event_stream(), media_type="text/event-stream")


def _sse(event_type: str, content: str) -> str:
    return f"data: {json.dumps({'type': event_type, 'content': content}, ensure_ascii=False)}\n\n"


def register_agent_routes(prefix: str, name: str):
    """为给定前缀注册 catalog / session / run 三个 mock 路由，前端无感切换。"""

    @app.get(f"{prefix}/catalog")
    def _catalog():
        modules = [{"key": k, "label": MODULE_LABELS[k]} for k in MODULE_ORDER]
        return {"ok": True, "modules": modules, "stamp": datetime.now(timezone.utc).isoformat()}

    @app.post(f"{prefix}/session")
    async def _session():
        return {
            "ok": True,
            "threadId": f"thr_{name}_{uuid.uuid4().hex[:12]}",
            "surfaceId": f"srv_{name}_{uuid.uuid4().hex[:12]}",
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }

    @app.post(f"{prefix}/run")
    async def _run(request: Request):
        payload: dict[str, Any] = await request.json()
        input_text: str = payload.get("input", "")
        scope: str = payload.get("scope", name)

        async def event_stream():
            yield _sse("thinking", f"收到请求，正在通过 {name} 推理循环……")
            await asyncio.sleep(0.4)
            yield _sse("tool_call", f"调用本地知识库工具检索 {name} 接入文档……")
            await asyncio.sleep(0.6)
            answer = (
                f"{name} 收到你的输入：「{input_text}」（scope={scope}）。\n\n"
                "这是模拟返回。接入真实后端时，在此替换为真实 Agent 的推理输出，"
                "前端页面代码无需改动，只需把端点指向真实服务。"
            )
            for ch in answer:
                yield _sse("text_delta", ch)
                await asyncio.sleep(0.01)
            yield _sse("done", "")

        return StreamingResponse(event_stream(), media_type="text/event-stream")


# 为各 Agent 框架 / 平台注册 mock 路由（前后端物理分离，前端只走 HTTP/SSE）
# Microsoft IQ 是企业上下文层（非推理框架），此处复用同一套 catalog/session/run(SSE) mock，
# 前端 /msiq 页面零业务数据，接真后端时只需换端点与安装真 fetch。
register_agent_routes("/api/agent-scope", "AgentScope")
register_agent_routes("/api/haeness-agent", "HaenessAgent")
register_agent_routes("/api/react-agent", "ReActAgent")
register_agent_routes("/api/msiq", "MSIQ")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
