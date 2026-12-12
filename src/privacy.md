---
layout: doc.njk
pageTitle: JotBee Privacy Policy · 隐私政策 · freejournal.app
description: "JotBee privacy policy: how journal entries, photos, weather, in-app purchases and optional AI features handle your data. Local-first, no content servers."
ogTitle: JotBee Privacy Policy
ogDescription: How JotBee handles your journal entries, photos, weather and purchases. Local-first, no content servers.
permalink: /privacy.html
---
<section id="en" lang="en">

# JotBee Privacy Policy

<p class="meta">Effective: November 29, 2026 · Developer: ClearSky</p>

<p class="lang-switch"><a href="#zh">中文版</a></p>

<p class="lede">JotBee is a journal app for iOS and macOS. It is local-first: your entries are stored on your device and can optionally sync through your own Apple iCloud account. We do not operate any server that stores your journal content, and we never upload your entries to the developer.</p>

## 1. What data the app handles

- **Notebooks and entries**: titles, text, tags, comments, mood, and photo likes, stars and comments, stored on your device.
- **Photos and optional audio recordings** that you add to entries, stored on your device and synced through your iCloud account if sync is on.
- **Settings**: theme, font, interface language, whether to attach weather, and similar preferences, stored on your device.
- **Optional AI API key**: if you configure an AI service yourself, the key is stored in the system Keychain on your device and is never sent to us.

## 2. iCloud sync (optional)

When enabled, JotBee uses Apple iCloud / CloudKit to sync your notebooks and entries across your devices under your Apple account. This data is handled by Apple under your iCloud account and the [Apple Privacy Policy](https://www.apple.com/legal/privacy/). Without iCloud, your entries stay on the device.

## 3. Weather and location (optional)

Weather and location are off by default. If you turn them on in Settings and grant location permission, the app uses Apple's WeatherKit to attach a weather snapshot and place name to an entry. You can turn them off again in Settings at any time. Writing works normally if weather is unavailable.

## 4. In-app purchases (JotBee Plus)

JotBee Plus is sold as monthly or yearly subscriptions and a lifetime purchase through the App Store. Payment is processed entirely by Apple; we never receive your payment details. The app reads your App Store transaction information on the device to unlock Plus, including the original download date used to recognize early users. This information is not sent to us. You can manage or cancel subscriptions in your Apple account settings.

## 5. Optional AI features

AI features such as AI Reflect and AI chat are optional and off until you configure them. When you use them, JotBee sends the text you choose directly to the service provider you configured with your own API key (for example DeepSeek, Qwen, Kimi or a custom compatible endpoint; on macOS you can also use a local Ollama model).

- Before anything is sent for the first time, the app shows which service will receive your content and asks for your consent. You can decline.
- Photos and audio recordings are never sent to AI services.
- Requests go directly from your device to the provider; JotBee does not relay or keep copies. Content sent to a cloud provider is subject to that provider's own privacy policy. With local Ollama, text is processed only on your device.
- AI features are not available in the App Store for mainland China.

## 6. Permissions

- **Photos / Camera**: only when you add pictures to an entry.
- **Microphone**: only when you record audio for an entry.
- **Location**: only when you allow it, to attach weather or a place name.
- **Network**: for iCloud sync, weather, App Store purchases, and AI requests you configure. Writing itself works offline.

## 7. What we don't do

- No content servers; your entries are never uploaded to ClearSky.
- No advertising SDKs, no analytics, no cross-app tracking, and we never sell personal data.
- No account or sign-in is required.

## 8. Children's privacy

JotBee can be used as a family journal. We do not knowingly collect personal information from children beyond what the features need, and we show no ads.

## 9. Changes

If this policy changes, we will post the update on this page and change the effective date.

## 10. Contact

Questions about privacy: hi@tangzhihong.com

</section>

<hr>

<section id="zh" lang="zh-CN">

# JotBee 隐私政策

<p class="meta">生效日期：2026-11-29 · 开发者：ClearSky</p>

<p class="lang-switch"><a href="#en">English</a></p>

<p class="lede">JotBee 是一款 iOS 与 macOS 日记应用，设计原则是本地优先：日记保存在你的设备上，可选用你自己的苹果 iCloud 账户同步。我们不运营存放日记内容的服务器，也不会把你的日记上传给开发者。</p>

## 一、应用处理哪些数据

- **笔记本与日记**：标题、正文、标签、评论、心情，以及照片的点赞、星标和评论，保存在你的设备上。
- **照片与可选录音**：你主动加入日记的媒体，保存在设备上；开启 iCloud 同步时，通过你的苹果账户在设备间同步。
- **设置与偏好**：主题、字体、界面语言、是否自动附加天气等，保存在设备上。
- **可选 AI 密钥**：若你自行配置 AI 服务，密钥保存在设备的系统钥匙串里，不会发给我们。

## 二、iCloud 同步（可选）

开启后，JotBee 使用 Apple iCloud / CloudKit 在你的苹果账户下同步笔记本与日记。这些数据由 Apple 按你的 iCloud 账户处理，受 [Apple 隐私政策](https://www.apple.com/legal/privacy/) 约束。不使用 iCloud 时，日记只留在本机。

## 三、天气与定位（可选）

天气与定位默认关闭。你在设置中打开并授权定位后，应用才会通过 Apple 的 WeatherKit 为日记附加天气快照与地点名称。你可以随时在设置中再次关闭。获取不到天气时不影响正常写作。

## 四、App 内购买（JotBee Plus）

JotBee Plus 通过 App Store 提供月订、年订和终身购买。付款全部由 Apple 处理，我们拿不到你的付款信息。应用在设备上读取你的 App Store 交易信息来解锁 Plus，其中包括用于识别早期用户的首次下载日期；这些信息不会发给我们。订阅可在苹果账户设置中管理或取消。

## 五、可选 AI 功能

AI 回顾、AI 对话等功能是可选的，你配置之前不会启用。使用时，JotBee 会把你选择的文字直接发往你用自己的 API 密钥配置的服务方（如深度求索、通义千问、Kimi 或自定义兼容接口；macOS 另可选本地 Ollama）。

- 第一次发送前，应用会说明内容将发往哪个服务，并征得你的同意；你可以拒绝。
- 照片和录音不会发送给 AI 服务。
- 请求从你的设备直接发往服务方，JotBee 不中转、不留副本；发往云端服务的内容受该服务方的隐私政策约束。使用本地 Ollama 时，文字只在你的设备上处理。
- 中国大陆 App Store 版本不提供 AI 功能。

## 六、权限说明

- **照片 / 相机**：仅在你往日记里添加图片时使用。
- **麦克风**：仅在你为日记录音时使用。
- **定位**：仅在你允许时，用于附加天气或地点。
- **网络**：用于 iCloud 同步、天气、App Store 购买，以及你配置的 AI 请求；写日记本身不需要联网。

## 七、我们不做的事

- 没有存放日记内容的服务器，日记不会上传到 ClearSky。
- 不含广告 SDK，不做数据分析和跨 App 追踪，不出售个人数据。
- 不需要注册账号或登录。

## 八、儿童隐私

JotBee 可作为家庭日记使用。我们不会有意从儿童处收集超出功能所需的个人信息，也不展示广告。

## 九、政策变更

本政策如有更新，将在本页面公布并更新生效日期。

## 十、联系我们

隐私相关问题请联系：hi@tangzhihong.com

</section>
