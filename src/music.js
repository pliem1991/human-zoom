// Nhạc nền: chỉ tải và phát khi người xem bấm nút (trình duyệt không cho tự phát tiếng).
// File dài 70 giây, 2 giây cuối lặp lại 2 giây đầu, nên vòng lặp 68 giây khép kín dù mp3 có độ trễ đầu file.
const URL_MUSIC = './assets/music.mp3';
const LOOP = 68, LEAD = 0.5, VOLUME = 0.7;

let ac = null, gain = null, loading = null;

async function start() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  gain = ac.createGain();
  gain.gain.value = 0;
  gain.connect(ac.destination);
  const data = await (await fetch(URL_MUSIC)).arrayBuffer();
  const buffer = await ac.decodeAudioData(data);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  src.loopStart = LEAD;
  src.loopEnd = LEAD + LOOP;
  src.connect(gain);
  src.start(0, LEAD);
}

// Bật/tắt nhạc; trả về true nếu sau lời gọi nhạc đang phát.
export async function setMusic(on) {
  if (on) {
    if (!ac) { loading = loading || start(); await loading; }
    await ac.resume();
    gain.gain.cancelScheduledValues(ac.currentTime);
    gain.gain.setTargetAtTime(VOLUME, ac.currentTime, 0.4);
    return true;
  }
  if (ac) {
    gain.gain.cancelScheduledValues(ac.currentTime);
    gain.gain.setTargetAtTime(0, ac.currentTime, 0.15);
    setTimeout(() => { if (gain.gain.value < 0.01) ac.suspend(); }, 900);
  }
  return false;
}
