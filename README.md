# 跨年小屋

不想带走的事，烧掉吧。一个 3D 的跨年互动小游戏，打开网页就能玩。

- 写下一件不想带去 2027 的事，揉成一团扔进壁炉，换一张新年签
- 零点屋顶会打开放烟花，点天空可以自己放
- 三个场景：新中式暖阁（`#home`）、八音盒跨年夜市（`#market`）、北欧港口雪镇（`#town`）
- 每次随机 12 个玩法，解开一个点亮一个月，凑成一本 2027 年历
- 放一张照片，画成新年小画。照片只在本机处理，不上传

## 加载

首屏只有一个很小的 `index.html`，打开就能点；其余文件都在 `a/`，文件名带内容指纹。只下载当前地图用到的部分，头像模型、贺卡、声音等用到时再取。`sw.js` 负责让第二次打开直接走本机缓存。

## 用到的开源内容

- 3D 渲染：three.js r128（MIT）
- 照片转插画：AnimeGANv2 face_paint_512_v2 权重（bryandlee/animegan2-pytorch，MIT，见 ANIMEGAN2-LICENSE.txt），量化后用 WebGL2 在本机运行，`a/paint.*.bin`
- 人像与人脸定位：MediaPipe Selfie Segmentation / Face Detection 模型权重（Google，Apache License 2.0，https://www.apache.org/licenses/LICENSE-2.0 ），已改写为纯 JS 推理
- 字体：站酷快乐体 ZCOOL KuaiLe、马善政毛笔楷书 Ma Shan Zheng（SIL OFL 1.1，见 FONT-LICENSE.txt）
- 猫的呼噜声：来自 Moodist 项目收录的录音（CC0 / Pixabay 许可）
