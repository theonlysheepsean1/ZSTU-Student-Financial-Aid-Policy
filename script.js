// script.js
// 页面加载完成后淡入效果
window.addEventListener("load", () => {
  document.body.classList.add("fade-in");
});


// 获取所有音频
const audioList = [
  document.getElementById("audio1"),
  document.getElementById("audio2"),
  document.getElementById("audio3"),
  document.getElementById("audio4"),
  document.getElementById("audio5"),
  document.getElementById("audio6"),
  document.getElementById("audio7"),
  document.getElementById("audio8"),
  document.getElementById("audio9"),
  document.getElementById("audio10"),
  document.getElementById("audio11"),
  document.getElementById("audio12"),
  document.getElementById("audio13"),
  document.getElementById("audio14"),
];

//标题列表
const titles = [
  "国家奖学金",
  "省政府奖学金",
  "国家励志奖学金",
  "学业奖学金",
  "国家助学金",
  "校内资助",
  "社会资助",
  "校内学生勤工助学",
  "发展性资助计划",
  "国家助学贷款",
  "基层就业学费补偿国家助学贷款代偿",
  "中央专项彩票公益金教育助学项目滋蕙计划",
  "服兵役高等学校学生国家教育资助",
  "学费减免"
];

//更新标题
function updateNowPlaying(index) {
  const label = document.getElementById("now-playing");
  if (index >= 0 && index < titles.length) {
    label.textContent = titles[index];
  } else {
    label.textContent = "无";
  }
}



// 控制按钮
const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const backBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

// 进度条
const progressBar = document.getElementById("progress-bar");

// 当前播放状态
let currentIndex = -1;
let currentAudio = null;

// 播放指定索引的音频
function playAudioAt(index) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  currentIndex = index;
  currentAudio = audioList[index];
  currentAudio.play();
  updateButtonDisplay(true);
  updateNowPlaying(index); // 👈 添加这句
}


// 更新播放/暂停按钮状态
function updateButtonDisplay(isPlaying) {
  if (isPlaying) {
    playBtn.style.display = "none";
    pauseBtn.style.display = "inline-block";
  } else {
    playBtn.style.display = "inline-block";
    pauseBtn.style.display = "none";
  }
}

// 播放按钮点击
playBtn.addEventListener("click", () => {
  if (currentAudio) {
    currentAudio.play();
    updateButtonDisplay(true);
  }
});

// 暂停按钮点击
pauseBtn.addEventListener("click", () => {
  if (currentAudio) {
    currentAudio.pause();
    updateButtonDisplay(false);
  }
});

// 上一首
backBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    playAudioAt(currentIndex - 1);
  }
});

// 下一首
nextBtn.addEventListener("click", () => {
  if (currentIndex < audioList.length - 1) {
    playAudioAt(currentIndex + 1);
  }
});

// 上方按钮点击播放对应音频（如：国家奖学金等按钮）
function toggleAudio(audioId, btnId) {
  const index = audioList.findIndex(a => a.id === audioId);
  if (index === -1) return;

  if (currentAudio === audioList[index] && !currentAudio.paused) {
    currentAudio.pause();
    updateButtonDisplay(false);
    return;
  }

  playAudioAt(index); // 里面已经包含 updateNowPlaying()
}


// 播放进度实时更新
function updateProgress() {
  if (currentAudio && currentAudio.duration) {
    const percent = (currentAudio.currentTime / currentAudio.duration) * 100;
    progressBar.style.width = percent + "%";
  }
  requestAnimationFrame(updateProgress);
}
updateProgress();

// 播放结束后自动切换按钮状态
audioList.forEach(audio => {
  audio.addEventListener("ended", () => {
    updateButtonDisplay(false);
  });
});
