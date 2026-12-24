# CREDITS — soldier

## 原始资产

- **名称**: Soldier (GLB, rigged)
- **作者/发布方**: Grab3D — https://grab3d.com/
- **页面**: https://grab3d.com/models/characters/soldier/
- **下载**: https://grab3d.com/dl/soldier-rigged/soldier-rigged.glb
- **许可**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
  - 页面标注 "CC0 1.0 · public domain"；官方 LICENSE 文件: https://grab3d.com/dl/soldier/LICENSE.txt（原样保存在同目录 `LICENSE`）
- **AI 披露（按 Grab3D 原文）**: "Method: AI-assisted (contains AI-generated content). Base mesh and textures generated with an AI image-to-3D tool (Meshy), then cleaned up, scaled, textured and checked in Blender." 本项目按 Grab3D 要求保留此披露。
- **获取时间**: 2026-12-24
- **原始文件**: `soldier-rigged.glb`，13,566,236 字节
  - sha256: `b1f32017868a6f951c21c45b84646696431e6b4c813d563af37944123f673a59`
- **原始内容**: 171,277 顶点 / 278,969 三角面；24 关节（Mixamo 风格）；2 个动画 `walk` / `run`；3 张 2048×2048 JPEG 贴图（baseColor / normal / metallic-roughness）；A-pose，Y-up，面朝 +Z。

## 本项目修改说明（CC0 允许，无署名要求；此处为可追溯性记录）

1. **减面**: 278,969 → 19,799 三角面（约 7.1%），meshoptimizer `simplifyWithAttributes`（属性权重: normal 0.5 / uv 1 / skin weight 1，`LockBorder`，target error 0.02，实测 error 0.0078）。保留面/头盔/背心/护膝轮廓与蒙皮权重。
2. **骨架规范化**: 由 24 关节重建为 `humanoid-v1` 31 关节（与 `vendor/survivor.glb` 一致）：
   - 重命名: `Spine02→Abdomen`、`Spine→Torso`、`neck→Neck`、`LeftShoulder→ShoulderL`、`LeftArm→UpperArmL`、`LeftForeArm→LowerArmL`、`LeftHand→MiddleHandL`、`RightHand→MiddleHandR`、`LeftUpLeg→UpperLegL`、`LeftLeg→LowerLegL`、`LeftFoot→FootL` 等（去掉点号，匹配 three.js GLTFLoader 清洗后的运行时骨名）。
   - 新增辅助骨: `Bone`、`Body`、`PalmL/R`（腕部）、`FingersL/R`、`Thumb1L/R`、`Thumb2L/R`、`PoleTargetL/R`（无权重，供 IK/挂点使用）。
   - 合并/删除: `Spine01` 权重并入 `Abdomen`（其旋转烘焙进 `Torso`）；`LeftToeBase`/`RightToeBase` 权重并入 `FootL/R`；`head_end`/`headfront`（无权重）删除。
3. **动画**:
   - 保留原始 `walk` / `run`，改名 `Walk` / `Run`；去除无关平移/缩放通道（仅保留旋转 + Hips 位移）；对循环首尾做线性漂移校正（原首尾差最大 1.3 cm / ~7°），循环现在首尾一致。
   - 新增 `Idle`（4.167 s，9 条旋转通道）：从 `vendor/survivor.glb` 的 `HumanArmature|Man_Idle` 以"相对 rest 的四元数增量"重定向到本骨架，保留本骨架 A-pose。
4. **坐标/单位规范化**: 原资产 Armature scale 0.01、关节平移以 cm 计而网格以 m 计（骨架/网格/挂点不同空间）；改为 scale 1、全部关节与 Hips 位移以米计、网格保持米制（高 1.80 m）。验证: Hips 世界 y≈0.97 m 与网格高 1.80 m 同尺度。
5. **贴图/材质**: 3 张 2048×2048 JPEG 贴图与 PBR 参数原样保留（未重新编码）；材质改名为 `Soldier_PBR`；通过角色配置 `preserveMaterials: true` 让引擎跳过调色板改色与 metalness/roughness 压平。
6. **缩略图**: `thumb.png` 由本地渲染截图裁切生成。

## 不构成背书

Grab3D 未审阅或背书本修改版本。原始资产以 CC0 1.0 发布，无署名要求。
