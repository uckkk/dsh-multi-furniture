import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "多功能家具";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "multi_furniture",
    description: "多功能家具：按参数返回小户型空间利用方案。",
    parameters: {"need":{"type":"string","description":"区域（客厅/卧室/书房/厨房/玄关），默认客厅"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const need = a.need || "客厅";
  const rows = {
    "客厅": { pick: ["沙发床（客卧两用）", "带收纳茶几", "折叠餐桌", "壁挂电视柜"], tip: "沙发床=客厅+客房" },
    "卧室": { pick: ["榻榻米（储物+睡眠）", "高箱床（床下收纳）", "床头一体柜", "折叠书桌"], tip: "高箱床是收纳王" },
    "书房": { pick: ["折叠书桌（收起变墙）", "书架+书桌一体", "窗台书桌"], tip: "书房+客卧可合一" },
    "厨房": { pick: ["折叠餐桌", "移动岛台", "伸缩置物架", "门后收纳架"], tip: "小厨房榨干垂直" },
    "玄关": { pick: ["换鞋凳+鞋柜一体", "洞洞板（挂物）", "全身镜柜"], tip: "玄关一物多用" },
  };
  const r = rows[need] || rows["客厅"];
  return { output: { need, pick: r.pick, tip: r.tip, note: "多功能家具三问：能折叠吗、能储物吗、能一物两用吗；功能叠加=空间翻倍。" } };
})(args),
  }));
}

export { apply, inject, name };
