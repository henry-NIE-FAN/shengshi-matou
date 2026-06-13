const templateBox = document.querySelector("#consultTemplate");
const copyButton = document.querySelector("#copyTemplate");
const footerCopyButton = document.querySelector("#footerCopy");
const copyStatus = document.querySelector("#copyStatus");
const estimateText = document.querySelector("#estimateText");
const checklistList = document.querySelector("#checklistList");
const extraNote = document.querySelector("#extraNote");
const resetSelections = document.querySelector("#resetSelections");
const saveStatus = document.querySelector("#saveStatus");
const storageKey = "xianyu-service-selection-v2";
const selectorInputs = document.querySelectorAll(
  'input[name="serviceType"], #dataAmount, #deliveryFormat, #automationNeed, #sampleNeed, #extraNote'
);

function getSelectedServices() {
  const checked = [...document.querySelectorAll('input[name="serviceType"]:checked')].map(
    (input) => input.value
  );
  return checked.length ? checked.join("、") : "未选择";
}

function getSelectionState() {
  return {
    services: [...document.querySelectorAll('input[name="serviceType"]:checked')].map((input) => input.value),
    dataAmount: document.querySelector("#dataAmount").value,
    deliveryFormat: document.querySelector("#deliveryFormat").value,
    automationNeed: document.querySelector("#automationNeed").value,
    sampleNeed: document.querySelector("#sampleNeed").value,
    extraNote: extraNote.value.trim()
  };
}

function estimatePlan() {
  const state = getSelectionState();
  const serviceCount = state.services.length;
  const needsAdvanced =
    state.dataAmount === "1000 条以上" ||
    state.automationNeed === "需要定时运行" ||
    (state.services.includes("Python 小工具") && state.automationNeed !== "不需要，只要结果");
  const needsStandard =
    state.dataAmount === "300–1000 条" ||
    state.dataAmount === "50–300 条" ||
    state.deliveryFormat === "Python 脚本" ||
    serviceCount >= 2;

  if (needsAdvanced) {
    return "进阶版：￥299 起，适合批量自动化、定时运行或带简单界面的小工具。";
  }

  if (needsStandard) {
    return "标准版：￥99 起，适合多页面整理、Excel 自动化或 Python 小脚本。";
  }

  return "基础版：￥39 起，适合简单表格整理和小批量数据处理。";
}

function buildChecklist() {
  const state = getSelectionState();
  const items = [];

  if (
    state.services.includes("网页数据采集") ||
    state.services.includes("竞品价格整理") ||
    state.services.includes("评论/内容整理")
  ) {
    items.push("发 1–3 个公开网页链接或截图示例");
    items.push("说明需要输出的字段，例如标题、价格、链接、时间");
  }

  if (state.services.includes("Excel 表格整理")) {
    items.push("发原始表格，并说明整理后的目标格式");
  }

  if (state.services.includes("Python 小工具")) {
    items.push("说明电脑系统、运行步骤和是否需要脚本文件");
  }

  if (state.services.includes("AI 资料整理")) {
    items.push("说明资料来源、分类规则和想要的摘要风格");
  }

  if (state.dataAmount === "不确定") {
    items.push("如果数据量不确定，可以先发一小部分样例估算");
  }

  if (state.sampleNeed.includes("样品")) {
    items.push("可以先确认 5–10 条样品，再继续完整处理");
  }

  return [...new Set(items)].slice(0, 5);
}

function renderChecklist() {
  const items = buildChecklist();
  checklistList.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function saveSelection() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(getSelectionState()));
    saveStatus.textContent = "已自动保存到本机浏览器";
  } catch (error) {
    saveStatus.textContent = "当前浏览器未保存选择";
  }
}

function loadSelection() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    document.querySelectorAll('input[name="serviceType"]').forEach((input) => {
      input.checked = state.services.includes(input.value);
    });
    document.querySelector("#dataAmount").value = state.dataAmount || "50 条以内";
    document.querySelector("#deliveryFormat").value = state.deliveryFormat || "Excel";
    document.querySelector("#automationNeed").value = state.automationNeed || "不需要，只要结果";
    document.querySelector("#sampleNeed").value = state.sampleNeed || "需要先看 5–10 条样品";
    extraNote.value = state.extraNote || "";
  } catch (error) {
    localStorage.removeItem(storageKey);
  }
}

function resetSelection() {
  localStorage.removeItem(storageKey);
  document.querySelectorAll('input[name="serviceType"]').forEach((input) => {
    input.checked = input.value === "网页数据采集";
  });
  document.querySelector("#dataAmount").value = "50 条以内";
  document.querySelector("#deliveryFormat").value = "Excel";
  document.querySelector("#automationNeed").value = "不需要，只要结果";
  document.querySelector("#sampleNeed").value = "需要先看 5–10 条样品";
  extraNote.value = "";
  updateTemplate();
}

function buildTemplate() {
  const state = getSelectionState();
  const note = state.extraNote || "我想把相关内容整理成表格。";

  return `你好，我想咨询一个自动化任务。
服务类型：${getSelectedServices()}
数据量：${state.dataAmount}
交付格式：${state.deliveryFormat}
是否需要自动运行：${state.automationNeed}
是否需要样品：${state.sampleNeed}
补充说明：${note}
页面参考套餐：${estimatePlan()}
请问大概多少钱、多久可以完成？`;
}

function updateTemplate() {
  estimateText.textContent = estimatePlan();
  renderChecklist();
  templateBox.value = buildTemplate();
  saveSelection();
}

async function copyTemplate() {
  updateTemplate();
  const text = templateBox.value;
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (error) {
      copied = false;
    }
  }

  if (!copied) {
    templateBox.focus();
    templateBox.select();
    copied = document.execCommand("copy");
    window.getSelection().removeAllRanges();
  }

  if (copied) {
    copyStatus.textContent = "已复制，可以粘贴到闲鱼私聊发送。";
  } else {
    copyStatus.textContent = "复制失败，请手动选中文本复制。";
  }

  window.clearTimeout(copyStatus.dataset.timer);
  copyStatus.dataset.timer = window.setTimeout(() => {
    copyStatus.textContent = "";
  }, 3200);
}

selectorInputs.forEach((input) => {
  input.addEventListener("input", updateTemplate);
  input.addEventListener("change", updateTemplate);
});

resetSelections.addEventListener("click", resetSelection);
copyButton.addEventListener("click", copyTemplate);
footerCopyButton.addEventListener("click", () => {
  document.querySelector("#selector").scrollIntoView({ behavior: "smooth" });
  copyTemplate();
});

loadSelection();
updateTemplate();
