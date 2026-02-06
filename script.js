const filterButtons = document.querySelectorAll(".filter-btn");
const moduleCards = document.querySelectorAll(".module-card");

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    for (const btn of filterButtons) {
      btn.classList.remove("active");
    }

    button.classList.add("active");
    const filter = button.dataset.filter;

    for (const card of moduleCards) {
      const category = card.dataset.category;
      const show = filter === "all" || filter === category;
      card.style.display = show ? "" : "none";
    }
  });
}

const toolSearch = document.getElementById("toolSearch");
const toolCards = document.querySelectorAll(".tool-card");

if (toolSearch) {
  toolSearch.addEventListener("input", () => {
    const query = toolSearch.value.trim().toLowerCase();

    for (const card of toolCards) {
      const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
      const keywords = (card.dataset.keywords || "").toLowerCase();
      const text = `${title} ${keywords}`;
      card.style.display = text.includes(query) ? "" : "none";
    }
  });
}

const tutorialData = {
  split: {
    title: "分割与删除",
    goal: "目标：30秒内完成粗剪，去掉废镜头并保持时间轴连续。",
    steps: [
      "把播放头停在动作峰值或语句停顿点，先按空格预览确认切点。",
      "选中片段后按 `Ctrl+B`（或点工具栏“分割”）执行切割。",
      "选中废片段按 `Delete` 删除，保留有效信息镜头。",
      "开启吸附后拖动片段首尾，让镜头紧贴避免黑帧空隙。",
      "二次播放检查：口型、动作、字幕是否在切点后依然连贯。"
    ],
    tip: "常见错误：一开始就做特效。正确顺序是先粗剪，再做转场、字幕、调色。"
  },
  transition: {
    title: "转场",
    goal: "目标：镜头衔接自然，不让观众感觉“跳”。",
    steps: [
      "确保前后两个镜头都有可用余量，建议各预留 3-6 帧。",
      "点击两段素材中间的过渡图标，进入“转场”面板。",
      "优先使用基础转场（叠化/白闪/推拉），避免过度花哨。",
      "把时长控制在 0.2-0.4 秒；节奏快的视频可降到 0.15 秒。",
      "全屏预览检查是否抢戏，若抢戏就缩短时长或换基础样式。"
    ],
    tip: "同一条视频建议不超过 2 种转场风格，统一感比花样更多更重要。"
  },
  keyframe: {
    title: "关键帧",
    goal: "目标：用关键帧实现镜头推进、跟随和重点放大。",
    steps: [
      "选中片段，打开“视频/基础”参数，定位到关键帧入口。",
      "在起点打第1个关键帧（例如缩放100、位置居中）。",
      "把播放头移动到目标时刻（如 1.2 秒）打第2个关键帧。",
      "修改第二帧参数（例如缩放108-115、位置微调）。",
      "预览并微调曲线，保证运动平滑不过快。"
    ],
    tip: "新手建议缩放变化先控制在 8%-15%，避免画面抖动或过度拉伸。"
  },
  speed: {
    title: "变速",
    goal: "目标：用速度控制节奏，把重点内容卡在音乐节拍上。",
    steps: [
      "选中片段后进入“变速”，先判断用“常规”还是“曲线”。",
      "常规变速用于整体快慢（如 1.25x、1.5x）；曲线用于局部节奏变化。",
      "曲线模式下先打 3-5 个控制点，再拉高或拉低重点段落速度。",
      "语音片段尽量避免过高倍速，必要时开启音高保护。",
      "配合节拍点逐帧检查，确保动作峰值和鼓点一致。"
    ],
    tip: "短视频常见节奏：信息段 1.0x，过渡段 1.2x-1.4x，情绪段回落到 0.9x。"
  },
  caption: {
    title: "智能字幕",
    goal: "目标：快速生成高可读字幕，减少人工打字时间。",
    steps: [
      "进入“文本 > 智能字幕”，选择正确语言后开始识别。",
      "识别完成后先批量纠错：专有名词、数字、品牌词优先改。",
      "把每行字数控制在 8-12 字，避免一行过长影响阅读。",
      "设置统一样式：字号、描边、阴影、行间距全片一致。",
      "关键词可局部高亮，但高亮比例建议低于 15%。"
    ],
    tip: "发布前必须复读一遍字幕，错误字幕会直接拉低专业感和完播率。"
  },
  floating: {
    title: "飘屏与标签",
    goal: "目标：强化重点信息，让观众在3秒内看懂核心点。",
    steps: [
      "先确定信息层级：主标题、次级标签、补充说明各放一层。",
      "新建文本后设置安全区，避免贴边被平台裁切。",
      "入场动画时长建议 0.2-0.35 秒，避免拖沓。",
      "用关键帧让标签跟随主体或重点区域移动。",
      "同一视频统一字体和配色，减少风格跳变。"
    ],
    tip: "标签不是越多越好。单屏建议 1 个主信息 + 1 个补充信息。"
  },
  color: {
    title: "调色",
    goal: "目标：统一整条视频观感，提升清晰度和质感。",
    steps: [
      "选中主镜头，先调基础参数：曝光、对比、饱和、锐化。",
      "通过色温和色调修正偏黄/偏青，保证肤色自然。",
      "高光压制细节，阴影适度抬起，避免死黑和过曝。",
      "完成主镜头后复制参数到同场景素材，再逐段微调。",
      "在不同亮度屏幕预览，确认暗部仍可见。"
    ],
    tip: "饱和度建议小步调整，过高会导致肤色脏和产品颜色失真。"
  },
  mask: {
    title: "抠像与蒙版",
    goal: "目标：做出干净合成边缘和自然画面融合。",
    steps: [
      "把被抠素材放在上轨，背景素材放在下轨。",
      "进入“抠像”选择自动/色度抠图，吸取背景色后微调强度。",
      "边缘不干净时配合“羽化”与“边缘修复”参数。",
      "需要局部显示时使用蒙版形状并调整反转/羽化。",
      "通过关键帧控制蒙版移动，让合成跟随主体。"
    ],
    tip: "抠像前先做基础调色和降噪，边缘会明显更干净。"
  },
  audio: {
    title: "音频处理",
    goal: "目标：人声清晰、音乐不抢、情绪有层次。",
    steps: [
      "先确定主声道（通常是人声），再铺底音乐和环境音效。",
      "人声音量建议保持在 -6dB 到 -3dB 区间。",
      "BGM 建议压到 -22dB 到 -16dB，避免覆盖人声。",
      "开启降噪后微调强度，避免过度处理导致人声发闷。",
      "关键转场处加轻量音效，增强节奏提示。"
    ],
    tip: "用耳机和外放各听一遍，双场景确认后再导出。"
  },
  cover: {
    title: "封面标题",
    goal: "目标：提高点击率，让内容先被点开。",
    steps: [
      "先截取情绪最强或结果最明显的一帧作为封面底图。",
      "标题尽量控制在 8-12 字，突出结果和利益点。",
      "主文字与背景做高对比（亮底配深字或暗底配亮字）。",
      "保留人物/产品主体，避免文字遮挡关键视觉。",
      "至少准备 A/B 两个版本，发布后对比点击数据。"
    ],
    tip: "封面文案公式：对象 + 结果 + 时间/成本，表达越具体越容易点击。"
  },
  m01: {
    title: "01 剪映界面与工程管理",
    goal: "目标：建立标准工程，避免素材混乱和版本丢失。",
    steps: [
      "新建项目后先设置画幅和分辨率（短视频优先 9:16，1080x1920）。",
      "在素材区建立分组：人物、产品、B-roll、音乐、字幕素材。",
      "时间轴轨道按功能分层：V1主画面、V2补充画面、A1人声、A2BGM。",
      "每次大改前复制项目版本，命名为“日期_版本号_内容”。",
      "开启自动保存，并在本地单独建立项目备份文件夹。"
    ],
    tip: "先规范工程，再开始剪辑，能减少后续 50% 返工。"
  },
  m02: {
    title: "02 基础剪辑与镜头衔接",
    goal: "目标：把素材整理成可观看的连贯叙事。",
    steps: [
      "先粗剪：删掉停顿、口误、空镜过长和重复信息。",
      "在关键信息点处分割，保证一段话只表达一个核心意思。",
      "通过吸附把片段首尾贴齐，避免黑帧和空白。",
      "转场优先使用基础样式，时长控制在 0.2-0.4 秒。",
      "从头预览一遍，重点检查口型、动作和字幕是否同步。"
    ],
    tip: "任何高级效果都应放在“剪辑连贯”之后做。"
  },
  m03: {
    title: "03 字幕、标题、标签",
    goal: "目标：让观众快速读懂信息重点。",
    steps: [
      "生成智能字幕后先纠错专有词，再做样式统一。",
      "控制每行字数在 8-12 字，避免阅读压力过大。",
      "关键词高亮但不超过 15%，防止画面过花。",
      "标题和标签放在安全区内，避免平台裁切。",
      "全片保持同一种字体组合和字号体系。"
    ],
    tip: "可读性优先于炫技动效。"
  },
  m04: {
    title: "04 关键帧与动效",
    goal: "目标：用运动路径引导视线并提升节奏。",
    steps: [
      "在起始位置打第1个关键帧，设置初始缩放与坐标。",
      "移动播放头到目标时刻打第2个关键帧并改参数。",
      "常用推进参数建议：100% 到 108%-115%。",
      "有跟随需求时增加第3关键帧，修正主体位置偏移。",
      "逐帧预览，保证运动平滑不卡顿。"
    ],
    tip: "关键帧太多会抖，先少点位再加细节。"
  },
  m05: {
    title: "05 调色与画面清洁",
    goal: "目标：统一风格并提升成片质感。",
    steps: [
      "先调曝光和对比，让画面层次清楚。",
      "修正色温色调，确保肤色或产品色不偏。",
      "压高光、提阴影，避免死白和死黑。",
      "复制参数到同场景镜头，再逐条微调。",
      "最终在亮屏和暗屏各检查一遍细节。"
    ],
    tip: "调色一次不要大幅拉动参数，采用小步迭代。"
  },
  m06: {
    title: "06 音乐与音效设计",
    goal: "目标：做到人声清晰，音乐不抢戏。",
    steps: [
      "先确定主讲人声轨道，再铺底音乐。",
      "人声控制在 -6dB 到 -3dB，BGM 控制在 -22dB 到 -16dB。",
      "关键镜头切换点添加轻量音效加强节奏。",
      "必要时开启降噪并微调，避免声音发闷。",
      "耳机与外放双端试听后再导出。"
    ],
    tip: "听感不刺耳比“声音大”更重要。"
  },
  m07: {
    title: "07 封面与标题转化系统",
    goal: "目标：提高点击率与观看意愿。",
    steps: [
      "选取情绪最强画面做封面底图。",
      "标题控制在 8-12 字，突出结果与利益点。",
      "主文案与背景做高对比，保证一眼可读。",
      "保留人物或产品主体，避免文案遮挡主体。",
      "准备 A/B 两版，按数据保留优胜版本。"
    ],
    tip: "封面文案越具体，点击意图越强。"
  },
  m08: {
    title: "08 Logo制作与品牌包装",
    goal: "目标：建立统一品牌识别与模板体系。",
    steps: [
      "确定品牌主色、辅助色、字体与图形规范。",
      "制作 2-3 秒片头和 2 秒片尾，并保持风格一致。",
      "将字幕条、角标、LOGO统一做成模板预设。",
      "在新项目中直接套用模板，减少重复劳动。",
      "每月复盘一次视觉一致性并更新模板。"
    ],
    tip: "品牌包装最怕每条视频都换一套风格。"
  },
  m09: {
    title: "09 防风控抽帧法（合规认知版）",
    goal: "目标：在平台规则内理解素材重组与风险控制。",
    steps: [
      "先核对素材授权范围与平台内容规范。",
      "通过节奏重组、镜头重排提升内容原创表达。",
      "避免机械重复画面与单一模板批量复用。",
      "发布前做合规检查：版权、敏感词、误导表达。",
      "保留素材来源记录，便于后续溯源。"
    ],
    tip: "任何方法都必须建立在合法授权和平台规则基础上。"
  },
  m10: {
    title: "10 无痕传输与素材协作",
    goal: "目标：多设备协作稳定，不丢素材不丢版本。",
    steps: [
      "建立统一项目目录：素材、工程、导出、归档四层。",
      "跨设备同步时保持文件名和目录结构不变。",
      "传输后先校验素材数量与时长是否一致。",
      "团队协作采用版本号机制，避免多人覆盖同一工程。",
      "项目结束后打包归档并附交付说明。"
    ],
    tip: "目录结构统一，比临时传文件更可靠。"
  },
  m11: {
    title: "11 去水印流程（授权场景）",
    goal: "目标：在授权前提下保证画面干净可交付。",
    steps: [
      "优先使用无水印授权源素材，减少后期处理损耗。",
      "对轻度角标可用裁切或蒙版覆盖处理。",
      "复杂场景可结合画中画或背景重构做视觉替代。",
      "处理后放大检查边缘和细节，避免明显痕迹。",
      "最终确认授权文件齐全再发布。"
    ],
    tip: "合规优先，优先解决素材来源而不是只靠后期处理。"
  },
  m12: {
    title: "12 商业成片交付标准",
    goal: "目标：一次性输出可商用、可发布、可复用成片。",
    steps: [
      "按需求导出横版和竖版双版本，文件命名规范化。",
      "导出参数根据平台设置：分辨率、帧率、码率一致。",
      "交付包包含：成片、封面、标题建议、素材授权说明。",
      "复检清单：字幕错字、音画同步、封面清晰度、结尾行动指引。",
      "归档工程文件和模板，便于后续复用和二次迭代。"
    ],
    tip: "商业交付不是只交视频，还要交完整可复用资产。"
  }
};

const tutorialModal = document.getElementById("tutorialModal");
const tutorialTitle = document.getElementById("tutorialTitle");
const tutorialGoal = document.getElementById("tutorialGoal");
const tutorialSteps = document.getElementById("tutorialSteps");
const tutorialTip = document.getElementById("tutorialTip");
const tutorialClose = document.getElementById("tutorialClose");

function openTutorial(toolId) {
  if (!tutorialModal || !tutorialTitle || !tutorialGoal || !tutorialSteps || !tutorialTip) {
    return;
  }

  const data = tutorialData[toolId];
  if (!data) {
    return;
  }

  tutorialTitle.textContent = data.title;
  tutorialGoal.textContent = data.goal;
  tutorialSteps.innerHTML = "";

  for (const step of data.steps) {
    const li = document.createElement("li");
    li.textContent = step;
    tutorialSteps.appendChild(li);
  }

  tutorialTip.textContent = `实战提示：${data.tip}`;
  tutorialModal.classList.add("open");
  tutorialModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeTutorial() {
  if (!tutorialModal) {
    return;
  }

  tutorialModal.classList.remove("open");
  tutorialModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

for (const card of toolCards) {
  const toolId = card.dataset.tool;
  if (!toolId) {
    continue;
  }

  card.addEventListener("click", () => {
    openTutorial(toolId);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openTutorial(toolId);
    }
  });
}

for (const card of moduleCards) {
  const moduleId = card.dataset.module;
  if (!moduleId) {
    continue;
  }

  card.addEventListener("click", () => {
    openTutorial(moduleId);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openTutorial(moduleId);
    }
  });
}

if (tutorialClose) {
  tutorialClose.addEventListener("click", closeTutorial);
}

if (tutorialModal) {
  tutorialModal.addEventListener("click", (event) => {
    if (event.target === tutorialModal) {
      closeTutorial();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeTutorial();
  }
});

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }
  },
  {
    threshold: 0.12,
  }
);

for (const element of revealElements) {
  observer.observe(element);
}

const STORAGE_KEY = "susan-course-progress";
const tasks = document.querySelectorAll(".task-checkbox");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const resetButton = document.getElementById("resetProgress");

function readProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeProgress(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderProgress() {
  const completed = Array.from(tasks).filter((task) => task.checked).length;
  const total = tasks.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `已完成 ${completed} / ${total}（${percent}%）`;
}

function initChecklist() {
  const state = readProgress();

  for (const task of tasks) {
    const id = task.dataset.task;
    task.checked = Boolean(state[id]);

    task.addEventListener("change", () => {
      const next = readProgress();
      next[id] = task.checked;
      writeProgress(next);
      renderProgress();
    });
  }

  renderProgress();
}

if (tasks.length) {
  initChecklist();
}

if (resetButton) {
  resetButton.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    for (const task of tasks) {
      task.checked = false;
    }
    renderProgress();
  });
}
