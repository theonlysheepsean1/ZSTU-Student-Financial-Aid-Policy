// script.js
// 页面加载完成后淡入效果
window.addEventListener("load", () => {
  document.body.classList.add("fade-in");
});

// 欢迎页面自动隐藏
const welcomePage = document.getElementById("welcomePage");
const welcomeBtn = document.getElementById("welcome-btn");

if (welcomeBtn) {
  welcomeBtn.addEventListener("click", () => {
    welcomePage.classList.add("hidden");
    setTimeout(() => {
      welcomePage.style.display = "none";
    }, 500); // 等待动画完成
  });
}

  let currentAudio = null;
  let currentButton = null;

  function toggleAudio(audioId, buttonId) {
    const audio = document.getElementById(audioId);
    const button = document.getElementById(buttonId);

    // 如果点击的是当前正在播放的音频，执行暂停
    if (currentAudio === audio && !audio.paused) {
      audio.pause();
      button.textContent = button.textContent.replace("暂停", "播放");
      currentAudio = null;
      currentButton = null;
      return;
    }

    // 如果之前有播放其他音频，先安全地暂停它
    if (currentAudio && currentAudio !== audio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      if (currentButton) {
        currentButton.textContent = currentButton.textContent.replace("暂停", "播放");
      }
    }

    // 播放当前音频
    audio.currentTime = 0; // 重置播放位置
    audio.play().then(() => {
      button.textContent = button.textContent.replace("播放", "暂停");
      currentAudio = audio;
      currentButton = button;
    }).catch((error) => {
      console.error("播放失败：", error);
    });
  }

  // 自动处理播放完毕后的按钮状态
  document.querySelectorAll("audio").forEach((audio, index) => {
    audio.addEventListener("ended", () => {
      const btn = document.getElementById("btn" + (index + 1));
      btn.textContent = btn.textContent.replace("暂停", "播放");
      if (currentAudio === audio) {
        currentAudio = null;
        currentButton = null;
      }
    });
  });