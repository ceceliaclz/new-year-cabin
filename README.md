# 新年小屋 · 2027 跨年

三张会动的小地图，一个 3D 的跨年互动小游戏，打开网页就能玩。

- 写下一件不想带去 2027 的事，揉成一团扔进壁炉，换一张手写的新年签
- 零点屋顶会打开放烟花，点天空可以自己放
- 三个场景：新中式暖阁（`?m=home`）、八音盒跨年夜市（`?m=market`）、北欧港口雪镇（`?m=town`）
- 每次随机 12 个玩法，解开一个点亮一个月，凑成一本 2027 年历；进度存在本机，下次接着玩
- 放一张照片，画成新年小画。照片只在本机处理，不上传

## 加载

先到的是封面：当前地图的场景图和招牌，点一下就能开始。3D 场景先用轻量模型开门，猫、精细模型和贴图随后补上。文件都在 `a/`，文件名带内容指纹；头像模型、声音等用到时再取。`sw.js` 让第二次打开直接走本机缓存。

## 用到的开源内容

- 3D 渲染：three.js r128（MIT）
- 照片转插画：AnimeGANv2 face_paint_512_v2 权重（bryandlee/animegan2-pytorch，MIT，见 ANIMEGAN2-LICENSE.txt），量化后用 WebGL2 在本机运行，`a/paint.*.bin`
- 人像与人脸定位：MediaPipe Selfie Segmentation / Face Detection 模型权重（Google，Apache License 2.0，https://www.apache.org/licenses/LICENSE-2.0 ），已改写为纯 JS 推理
- 字体：站酷快乐体 ZCOOL KuaiLe、站酷庆科黄油体 ZCOOL QingKe HuangYou、马善政毛笔楷书 Ma Shan Zheng、霞鹜文楷 LXGW WenKai Screen、有字库龙藏体 Long Cang、思源宋体 Noto Serif CJK（SIL OFL 1.1，见 FONT-LICENSE.txt）
- 新年签的笔顺：hanzi-writer-data，来自 Make Me a Hanzi，字形出自文鼎 AR PL 楷体（Arphic Public License，见 ARPHICPL.txt）；`a/hz*.json` 只取用到的字，坐标合并成一维数组
- 猫的呼噜声：来自 Moodist 项目收录的录音（CC0 / Pixabay 许可）
