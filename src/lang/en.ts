export default {
  // 浏览器标签标题：页面名 - 站点名（router meta.titleKey 里引用；有自己 SEO 标题的页面不用）
  pageTitle: {
    siteName: "FansFans",
    recharge: "Recharge",
    rechargeDetails: "Credit Details",
    computingRules: "Credit Rules",
    resetPassword: "Reset Password",
    resetSend: "Forgot Password",
    publishVideo: "Publish Anime Drama",
    publishVideoBatch: "Batch Publish Anime Drama",
    publishClip: "Publish Video",
    publishClipBatch: "Batch Publish Videos",
    publishComic: "Publish Comic",
    publishNovel: "Publish Novel",
    publishImage: "Publish Image",
    publishSuccess: "Published",
    similar: "Similar Content",
    myProjects: "My Projects",
    subscriptionPayment: "Subscribe to Creator",
    paySuccess: "Payment Successful",
    payFailed: "Payment Failed",
    withdrawSuccess: "Withdrawal Successful",
    personal: "Personal Info",
    personalEdit: "Edit Personal Info",
    interactive: "Interaction Data",
    invite: "Invite & Earn",
    revenue: "Revenue",
    subscription: "Subscription Settings",
    dramaMember: "Drama Membership",
    subscriptionEdit: "Edit Subscription Settings",
    kyc: "Identity Verification",
    accountSuccess: "Account Created",
    accountFailed: "Account Creation Failed",
    privacy: "Privacy Settings",
    messages: "Messages",
    account: "Account",
    profile: "Community Settings",
    profileEdit: "Edit Community Settings",
    paymentHistory: "Payment History",
    collection: "Collection",
    collectionSettings: "Collection Settings",
    createCollection: "Create Collection",
    paymentTerms: "Payment Terms",
    search: "Search",
  },
  generatePanel: {
    version: "Model version",
    versionDesc: "Each version supports different resolutions, durations and reference limits; the options below adapt automatically.",
    modeLabel: "Content mode",
    versionLabel: "Version",
    versionLimit: "Resolution {quality} · {min}~{max}s",
    mode: "Creation mode",
    modeDesc: {
      multimodal: "Provide reference images, videos or audio for the model to learn the characters, style or voice from.",
      startEndFrames: "Upload a first and last frame to generate the transition between them.",
      videoModify: "Upload a video and modify it as described.",
      videoExtend: "Upload a video and extend it as described.",
    },
    prompt: "Prompt",
    promptDesc: "Describe the scene, subject, action, camera motion, lighting and mood. The more specific, the better.",
    promptLabel: "Description",
    refLimit: "Up to {images} reference images, ≤ {imageMb}MB each; up to {videos} reference videos, ≤ {videoMb}MB each, {videoSec}s total; up to {audios} reference audio clips, ≤ {audioMb}MB each.",
    photoRefsDesc: "Up to {images} reference images; reference them in the prompt with {'@'} after uploading.",
    photoRefHintUnlimited: "jpg / png / webp · ≤ {mb}MB each · > {min}px per side, up to {max}×{max} pixels · aspect ratio 1:16~16:1",
    output: "Output settings",
    estimatedCost: "Estimated credits",
    start: "Generate",
    photoMode: "Creation mode",
    photoModeDesc: "Generate images from your prompt; upload reference images and {'@'}-reference them in the description.",
    refs: "References",
    refsSummary: "{version} supports up to {images} reference images, {videos} reference videos and {audios} reference audio clips.",
    refsHint: "After uploading, use {'@'}name in the prompt to tell the model how to use each reference.",
    refImages: "Reference images",
    refVideos: "Reference videos",
    originVideo: "Source video",
    refAudios: "Reference audio",
    refImagesUse: " (characters / scenes / style)",
    refVideosUse: " (motion / camera moves)",
    refAudiosUse: " (voice / dialogue / music)",
    dropImages: "Click or drag images here ({left} more allowed)",
    dropImagesPlain: "Click or drag images here",
    frames: "First & last frames",
    framesSwap: "Swap frames",
    framesDesc: "Give the first frame only, or both (with both, the model fills in the motion between them). jpg / png / webp, ≤ {mb}MB each, {min}~{max}px per side, aspect ratio {rmin}~{rmax}.",
    dropVideos: "Click or drag videos here ({left} more)",
    dropAudios: "Click or drag audio here ({left} more)",
    refVideoLimit: "≤ {mb}MB per clip, ≤ {sec}s in total",
    refAudioLimit: "wav / mp3, ≤ 15MB",
    refImageHint: "jpg / png / webp · ≤ {mb}MB each · {min}~{max}px per side · aspect ratio {rmin}~{rmax}",
    refVideoHint: "mp4 / mov · ≤ {mb}MB each · {smin}~{smax}s per clip, {budget}s total · {min}~{max}px per side · aspect ratio {rmin}~{rmax}",
    refAudioHint: "wav / mp3 · ≤ {mb}MB each",
    refAudioHintDur: " · {smin}~{smax}s per clip, {budget}s total",
  },
  markup: {
    markupTitle: 'Markup Edit',
    markupEditAction: 'Markup edit',
    markupHelp: 'Markup edit help',
    markupCloseAria: 'Close',
    markupToolSelect: 'Select/Move',
    markupToolEraser: 'Eraser',
    markupToolBrush: 'Brush/Curve',
    markupToolLine: 'Line',
    markupToolArrow: 'Arrow',
    markupToolRect: 'Rectangle',
    markupToolCircle: 'Circle',
    markupToolMosaic: 'Mosaic',
    markupToolNumber: 'Number tag',
    markupToolText: 'Text',
    markupCtrlSize: 'Size',
    markupCtrlIntensity: 'Intensity',
    markupCtrlFontSize: 'Font size',
    markupCtrlStroke: 'Width',
    markupUndo: 'Undo',
    markupClear: 'Clear',
    markupToolsAria: 'Markup tools',
    markupColorsAria: 'Colors',
    markupLayers: 'Layers',
    markupClearLayers: 'Clear layers',
    markupLayerHint: 'Switch to the Select tool to drag marks; arrow keys to nudge, Delete to remove.',
    markupEmpty: 'No marks yet',
    markupEmptyHint: 'Use the tools below to start marking',
    markupLayerUp: 'Move layer up',
    markupLayerDown: 'Move layer down',
    markupLayerShow: 'Show layer',
    markupLayerHide: 'Hide layer',
    markupLayerDelete: 'Delete layer',
    markupInstruction: 'Edit notes',
    markupInstructionPlaceholder: 'e.g. Remove the circled sign, add warm light to the face…',
    markupSendHint: 'Sending submits the marked image and edit notes together.',
    markupSend: 'Send edit',
    markupSending: 'Sending…',
    markupNeedMarkup: 'Please mark the area to edit on the image first',
    markupNeedInstruction: 'Please enter your edit instructions',
    markupErrorReadImage: 'Unable to read the current image',
    markupErrorSendFailed: 'Failed to send markup edit',
    markupErrorCanvas: 'Unable to create markup canvas',
    markupErrorExport: 'Unable to export marked image',
    markupTextPlaceholder: 'Enter text',
    markupGuideBadge: 'Markup Edit',
    markupGuideTitle: 'Circle the areas to edit directly on the image',
    markupGuideDesc: 'Use brush, eraser, arrow, rectangle, circle, mosaic, number and text. After filling in the edit notes on the right, send the marked image and notes together.',
    markupGuideExample: 'Change to warm lighting here',
    markupGuideGotIt: 'Got it',
    markupGuideDontShow: "Don't show again",
    markupLabelArrow: 'Arrow',
    markupLabelBrush: 'Brush',
    markupLabelCircle: 'Circle',
    markupLabelLine: 'Line',
    markupLabelMosaic: 'Mosaic',
    markupLabelNumber: 'Mark',
    markupLabelRect: 'Rectangle',
    markupLabelText: 'Text',
  },
  grecaptcha: {
    notLoaded: "Grecaptcha not loaded yet completed",
    notAble: 'Grecaptcha execute method not available',
    loading: 'Loading...'
  },
  cancel: "Cancel",
  confirm: "Confirm",
  back: "Back",
  agreeTitle: "Terms of Use",
  closedBetaAgreementTitle: "Closed Beta Agreement",
  closedBetaAgreement: `FansFans is currently in a closed beta testing period, and the official Terms of Service have not yet been published.<br />
<br />
By participating in this test, please follow the instructions and guidance provided by the relevant person in charge or through the recruitment platform, such as CrowdWorks.<br />
<br />
Any infringement of third-party rights, violation of laws or regulations, acts contrary to public order and morals, unauthorized use, or nuisance behavior is prohibited.<br />
<br />
Please confirm the above and proceed only if you agree to the participation conditions for this closed beta test.`,
  communityConvention: `Community Convention<br />
I. General Provisions<br />
Welcome everyone to actively publish works, interact, and communicate, providing the platform with high-quality artificial intelligence visual works full of creativity and imagination. The platform is committed to building a positive, open, harmonious, and creative content community. Therefore, the platform will work hand in hand with all users to create a good community environment and realize this beautiful vision.<br />
<br />
II. Encouragement Regulations<br />
1. The platform advocates positive, healthy, and progressive trends of the times and lifestyles;<br />
2. The platform encourages users to create and upload original, high-quality, and creative works with the help of AI;<br />
3. The platform encourages users to learn and use AI creation tools to generate works they like under the premise of being legal and compliant and respecting the legitimate rights and interests of others;<br />
4. The platform encourages users to actively innovate through the platform and advocates that other users respect, tolerate, and understand others' innovations;<br />
5. The platform encourages users to actively express their love, support, and suggestions for works, welcomes users to like works they appreciate, conduct positive discussions in the comment area, and also encourages everyone to share works in appropriate ways so that more users can enjoy related works together;<br />
6. The platform attaches importance to the standardized use and dissemination of language and writing. Users need to consciously abide by language and writing norms in creation and interaction. For works uploaded to the platform, users are requested to carefully check the text in the title, introduction, and the work itself to avoid typos, special symbols, and grammatical errors.<br />
7. The platform recommends improving network security awareness. If platform works or comments involve network dating, inducement of gambling, loans, rebates, winning prizes, improper marketing, false advertisements, online part-time like collectors and other high-incidence areas of network fraud and related behaviors, please report to the platform in time;<br />
8. While respecting user creativity, the platform encourages users to publish content that does not fabricate or spread rumors;<br />
9. This platform prohibits the publication of real-person pornographic and nude pictures and videos. Anime-style pictures and videos involving exposed scenes need to be mosaiced. If users violate the rules, they will bear full legal responsibility, and the platform has the right to remove works and restrict users' withdrawal of earnings;<br />
10. When users access or use our products and websites, it is deemed that they agree to accept all the contents of this specification. Everyone is welcome to actively report illegal content, practice positive energy, and contribute to creating a good community scope.<br />
<br />
III. Illegal Regulations<br />
The platform prohibits the use of the platform to produce, publish, and disseminate illegal information containing the following contents:<br />
1. Advocating terrorism, extremism, or inciting the implementation of terrorist activities or extremist activities;<br />
2. Spreading rumors, disrupting economic order and social order;<br />
3. Spreading obscenity, pornography, gambling, violence, homicide, terror, or abetting crimes;<br />
4. Insulting or slandering others, infringing upon others' reputation, privacy, and other legitimate rights and interests;<br />
5. Not meeting the requirements of laws and regulations;<br />
6. Carrying out violent threats, threats, and human flesh searches against others;<br />
7. Involving the disclosure, theft, and infringement of others' privacy, personal information, or data;<br />
8. Spreading vulgar language and damaging social public order and good customs;<br />
9. Publishing, transmitting, disseminating, or storing content that infringes upon others' legitimate rights such as reputation rights, portrait rights, intellectual property rights, and trade secrets;<br />
10. Producing, copying, publishing, or disseminating harassment or any information containing sex or sexual hints;<br />
11. Producing, copying, publishing, or disseminating commercial promotion information, advertising information, excessive marketing information, or spam information;<br />
12. The information published is meaningless, or deliberately uses character combinations to evade technical review;<br />
13. Infringing upon the legitimate rights and interests of minors or damaging the physical and mental health of minors;<br />
14. Publishing information about goods or services whose sale/promotion is prohibited or restricted unless legal and sufficient administrative permission is obtained;<br />
15. Impersonating others or using others' names to use this service or disseminate any information, maliciously using registered accounts to cause other users to misunderstand;<br />
16. Including content that is terrifying, violent, bloody, highly dangerous, or endangering the physical and mental health of performers themselves or others, including but not limited to the following situations:<br />
        a. Any violence and/or self-harm behavior content;<br />
        b. Any content that endangers one's own or others' personal and/or property rights through performances using dangerous instruments such as knives that threaten life and health;<br />
        c. Content that incites or induces others to participate in dangerous or illegal activities that may cause personal injury or death;<br />
17. Engaging in or assisting illegal or high-risk activities, such as: military and war, development of weapons, explosives or dangerous materials, management or operation of critical infrastructure (such as transportation, energy), creation or distribution of controlled substances or services, activities with high economic damage risks, including gambling, automatic credit qualification determination, employment and education decisions;<br />
18. Other information that violates laws and regulations, policies, public order and good customs, interferes with the normal operation of the platform and related services, or infringes upon the legitimate rights and interests of other users or third parties.<br />
<br />
IV. Platform Order Norms<br />
(A) Content Quality Norms<br />
The platform encourages high-quality content submissions. If works have watermarks from other platforms, non-standard use of language and writing, serious audio-visual desynchronization, poor audio quality, obvious noise, incomplete sound channels, repeated meaningless repetition of the same content segments, videos with many blurs, flower screens, obstructions, obvious distortion or deformation of content, and other situations with no substantial content output, the platform will reject or remove the relevant content.<br />
<br />
(B) Content Submission Norms<br />
The platform encourages users to actively submit high-quality content. If users submit a large number of similar content with high repetition rate, or repeatedly submit similar content with multiple related small accounts, automatically generate and quickly publish by machines (ignoring quality or viewer experience), ignore community norms and disposal reasons, and repeatedly upload the same illegal content, and other black and gray production behaviors that disrupt platform order, the platform will reject or remove the relevant content, and may ban the relevant accounts.<br />
<br />
(C) Cover Title Norms<br />
To optimize user experience and promote high-quality content, the platform encourages users to provide appropriate titles and introductions when uploading works, and also encourages users to add covers when uploading "short films". If the title/cover of the work uploaded by the user is completely unrelated to the content description of the video, deliberately uses descriptions that are easy to cause misunderstanding or ambiguity, or takes out of context, generalizes, deliberately conceals content to create information gaps, uses subjective speculation or unverifiable excessive exaggeration descriptions of content facts, has deception, misleading, impersonation and other behaviors, uses black screens with no content, solid colors or obviously blurred pictures, the platform will not recommend, reject or remove the relevant content.<br />
<br />
(D) Account Management Norms<br />
1. The platform requires users to register with personal real information. The account information of institutional users should be consistent with the institution's own name, logo, etc., and match the institution's nature, business scope, and industry type. When users register, change names, avatars, covers, profiles, signatures, authentication information and other account information, while complying with relevant laws and regulations, they shall not use or contain the following contents or implement the following behaviors:<br />
(1) Counterfeiting, imitating, or fabricating the names and logos of political parties, party, government, and military organs, enterprises and institutions, people's organizations, social organizations, as well as countries (regions) and international organizations;<br />
(2) Counterfeiting, imitating, or fabricating the names and logos of news websites, newspapers, radio and television institutions, news agencies, etc., or unauthorized use of "news", "report" and other news attributes names, logos, etc.;<br />
(3) Counterfeiting, imitating, or maliciously associating with geographical names and logos of important spaces such as national administrative regions, institutional locations, and landmark buildings;<br />
(4) Counterfeiting, imitating, or fabricating other natural persons' names, portraits, identity information, etc.;<br />
(5) Counterfeiting, imitating, or fabricating brand official identities, names, logos;<br />
(6) With the purpose of harming public interests, harming others' rights and interests, or seeking improper interests, deliberately inserting QR codes, URLs, emails, contact information, etc. in account information, or using homophonic, near-sounding, similar text, numbers, symbols, and letters, etc.;<br />
(7) Using homophonic, near-sounding, similar text, pinyin, numbers, symbols, letters, and meaningless text to infringe upon others' legitimate rights and interests, seek illegal interests, or harm public interests;<br />
(8) Containing content that is inconsistent with the name, exaggerated, etc., which may deceive or mislead the public;<br />
(9) Containing other content prohibited by laws, administrative regulations, and national relevant provisions.<br />
2. The platform prohibits users from implementing the following account dishonest behaviors that disrupt the normal management order of the platform and infringe upon users' rights and interests:<br />
(1) Maliciously registering accounts, including but not limited to frequent, batch registration of accounts;<br />
(2) Without others' consent, using others' names, portraits, creating accounts in others' names, or copying other users' avatars, personal data, works on the platform, making other users easy to misunderstand, confuse, or unable to distinguish the authenticity of accounts;<br />
(3) Without the platform's consent, giving, borrowing, renting, transferring, selling, or otherwise allowing others to use one's own account;<br />
(4) Organizations or individuals prohibited from using platform services register platform accounts by means of deception, concealing true identity, etc.;<br />
(5) After being banned, re-registering with the same or similar account information and cross-platform re-registration;<br />
(6) Other account dishonest behaviors that violate laws and regulations and platform order.<br />
<br />
(E) Network Security Norms<br />
The platform will severely punish behaviors that threaten the stability of network technical services and network information security to ensure that the legitimate rights and interests of the majority of users are not infringed. Users shall not use or contain the following contents or implement the following behaviors:<br />
1. Selling, disseminating cracking software or hardware and related teaching content;<br />
2. Maliciously using website functions through script plugins, cheats, automatic systems, technical vulnerabilities and other abnormal means;<br />
3. Using crawler software, script programs, etc. to illegally crawl data from the platform;<br />
4. Deciphering, disclosing, tampering with platform products, algorithms or source code, etc.;<br />
5. Other behaviors that threaten, destroy, or infringe upon network security, such as network intrusion, data and permission theft, account theft, illegal cash-out and brush, etc.;<br />
6. Other suspected violations of laws related to disrupting computer information systems.<br />
<br />
(F) Other Norms<br />
1. Unauthorized use of trademarks, logos or other intellectual property rights without platform authorization;<br />
2. Unauthorized impersonation, disguise of official accounts, staff, and cooperative organizations without platform certification;<br />
3. Unauthorized use of the platform name to promote accounts or other marketing activities without platform authorization;<br />
4. Using platform or system vulnerabilities to implement data cheating behaviors through any abnormal means, including but not limited to like volume and other business data fraud behaviors;<br />
5. Using artificial or technical means to falsely register accounts, illegally trade accounts or manipulate user accounts in other ways;<br />
6. Promoting other products through the platform, encouraging users to transfer to other platforms to consume content, etc.<br />
<br />
V. Platform Interaction Regulations<br />
The platform encourages users to carry out standardized and appropriate interactive behaviors, including but not limited to expressing support and love for content, putting forward reasonable opinions or suggestions, and conducting meaningful discussions. The platform expects to provide a real, friendly, rational, and innovative interactive space for all users, jointly creating a good community atmosphere and constantly exploring more possibilities.<br />
<br />
(A) Interaction Advocacy Regulations<br />
1. The platform advocates that users can respect creation, respect others' creative achievements, and carry out interactions with a sincere and friendly attitude. Users' respect will greatly encourage more creators to produce high-quality artificial intelligence visual works and share them;<br />
2. The platform encourages users to actively express their love, support, and suggestions for works, welcomes users to like works they appreciate, conduct positive discussions in the comment area, and also encourages everyone to share works in appropriate ways so that more users can enjoy related works together;<br />
3. The platform encourages all users to actively participate in interactions, and be able to discuss with creators on content production, work genre, related technologies and other content that conforms to the platform's tone. Users will have cognitive differences due to factors such as life experience, creative ability, and technical level during discussions, but this cannot become a barrier to user communication. All users' reasonable ideas and creativity are worth expressing and valuing;<br />
4. The platform advocates putting oneself in others' shoes during interactions. Before evaluating others' works and interactive remarks, please try to restore the creator's or user's actual ability, and then give constructive evaluation, which will encourage more potential creators and users to carry out high-quality artificial intelligence visual work production;<br />
5. The platform advocates that users can carry out interactions based on creation content and technology and other topics that conform to the platform's tone. Please do not conduct unnecessary discussions on the creator's own situation (such as age, appearance, gender, occupation, ethnicity, religion, etc.). The platform is always committed to building a positive, open, harmonious, and creative content community.<br />
<br />
(B) Interaction Illegal Regulations<br />
1. The platform prohibits all interactive behaviors that are suspected of violating laws and regulations or not conforming to the community convention, including but not limited to the following forms:<br />
(1) All positive information that violates the first "General Provisions", the second "Encouragement Regulations", the fourth "Platform Order Norms", the sixth "Illegal Handling", and "Supplementary Provisions" of this convention, as well as related derivative discussions, interpretations, analyses and other interactive behaviors that conform to the negative information in the third "Illegal Regulations";<br />
(2) Content that does not comply with platform regulations, such as illegal and illegal, politically inappropriate remarks, feudal superstitions, dissemination of cults, and promotion of illegal goods;<br />
(3) Publishing diversion content, such as publishing links to other platforms, guiding attention to other platform accounts, or inducing users to add friends or join group chats on external platforms under the guise of lucky draws, red envelopes, and welfare;<br />
(4) Publishing high-risk advertising content, such as promoting weight loss, medical beauty, online part-time jobs, financial management, cheating services, foreign marriage introduction and other products or services;<br />
(5) Batch publishing of promotional content by a single account or marketing promotion by multiple accounts;<br />
(6) Special symbol spamming or publishing meaningless long comment content, such as using a large number of disordered special symbols, expressions, letters, etc.;<br />
(7) Using special symbols, pictures and other variant forms to evade platform review;<br />
(8) Inducing users to follow, register, trade, etc. on third-party platforms during interactions;<br />
(9) Under the guise of false dating, illegal fundraising, providing jobs, online part-time jobs, agency joining, teaching related knowledge, etc., or defrauding others of property in other disguised ways;<br />
(10) Attacking, denigrating and other venting behaviors against the platform through various channels, affecting other users' community experience.<br />
2. The platform prohibits any form of online violence, including but not limited to the following ways:<br />
(1) Insulting and谩骂;<br />
● Content that attacks or belittles others based on personal intelligence, appearance, personality traits, professional identity, social status, group status, physical characteristics, health status and hygiene status;<br />
● Content that attacks or belittles victims of violent incidents (such as public violent incidents, sexual assault, domestic violence, school violence, etc.);<br />
● Content that attacks, abuses, moral绑架 or accuses characters in events by virtue of specific events;<br />
● Content that curses others to death, serious illness or other serious injuries;<br />
● Content that spoofs or makes fun of others' portraits, names, videos and other information for the purpose of insult, derogation, satire, etc., except for content that expresses reasonable comments on public figures;<br />
● Content that organizes, instigates, calls, or incites unspecified users to insult or abuse others;<br />
● Other content that infringes upon others' reputation or slanders or belittles others' reputation through insult, abuse and other attack methods;<br />
● During interactions, there are uncivilized terms such as dirty words, vulgar vocabulary, derogatory terms, obscene language, or content involving extreme emotional venting, such as using vulgar口头禅, vulgar, obscene, dirty and other language vocabulary or network terms to vent emotions;<br />
(2) Spreading rumors and slandering;<br />
● Deliberately fabricating false facts against specific individuals or groups and spreading them on the network, or organizing, instigating, calling, or inciting others to spread them;<br />
● Producing and publishing subjective negative information about unproven events and disseminating them;<br />
● Other behaviors of spreading rumors, slandering, and infringing upon others' personality rights;<br />
(3) Harassment and intimidation;<br />
● Sexual harassment information containing pornographic or sexual suggestive text, pictures, videos, etc. in interactive content;<br />
● Ignoring others' wishes, repeatedly and frequently harassing others;<br />
● Maliciously inciting the emotions or behaviors of unspecified people or specific groups, and carrying out irrational behaviors such as attacking, denigrating, and harassing others in a planned and organized manner;<br />
(4) Human flesh search;<br />
● Publishing content that calls for or organizes human flesh searches for others, exposing personal information and privacy;<br />
● Exposing others' accounts, related content that may leak personal information, including but not limited to: ID card numbers, residential addresses, email addresses, phone numbers, bank statements, social security numbers or passport numbers, etc.;<br />
● Inciting, encouraging, threatening or actually implementing extortion, intrusion or leakage of others' personal information;<br />
(5) Other behaviors that may trigger or intensify online violence;<br />
● Publishing negative views and remarks in a form that violates objective logic facts or emotional intensification;<br />
● Prejudiced behaviors that hold unfair and unreasonable negative attitudes towards others for no reason;<br />
● Behaviors involving anti-string smearing, deliberate arguing, provocative ridicule, etc.;<br />
● Without others' consent, stealing or using others' names to publish relevant content on the platform;<br />
● Morally kidnapping others, imposing personal will on others, wearing "colored glasses" to make unobjective and irrational evaluations of others, defining others with derogatory terms, deliberately causing regional, gender, rich-poor, ethnic, religious antagonism and other content;<br />
● Using deep learning, virtual reality, generative artificial intelligence and other new technologies and applications to uglify, defile or forge others' portraits and publish and disseminate them on the platform, or privately disclose others' portraits without others' consent and not in line with the legal "fair use" scope;<br />
● In special scenarios, although no insulting and attacking vocabulary is used, publishing content that causes offense and harassment to others, such as yin and yang strange Qi, malicious ridicule, etc.;<br />
● Deliberately arguing, publishing unconstructive, illogical or offensive refutation remarks.<br />
3. The platform prohibits false interactions and malicious traffic creation behaviors, including but not limited to:<br />
(1) Making unreasonable promises, inducing users to interact with certain content (such as likes, comments, shares) to fulfill the unreasonable promises;<br />
(2) Attracting users to like, share, follow, click or use applications or websites through deceptive means;<br />
(3) Selling video views, likes, comments and other interaction indicators or other platform indicators;<br />
(4) Sharing instructions on how to increase clicks, likes, followers, shares or comments through abnormal means;<br />
(5) Controlling a large number of accounts to artificially or impersonate artificially brush traffic, such as likes, comments, etc.;<br />
(6) Guiding users to interact through malicious attack behaviors such as verbal coercion and curses that cause others to feel disgusted;<br />
(7) Guiding viewers to interact through fraudulent means;<br />
(8) Other behaviors or content that defraud false interactions and maliciously create traffic.<br />
<br />
VI. Illegal Handling<br />
(A) A user may be deemed to have violated the rules if any of the following conditions are met:<br />
1. Manual review or user reports find violations of this convention or other platform rules;<br />
2. The algorithm system captures abnormal data after checking the data within a certain period.<br />
<br />
(B) Illegal Handling Measures<br />
Based on its independently determined facts (nature of violation, severity, etc.), the platform will independently determine to take a combination of the following one or more handling measures:<br />
1. Content handling:<br />
(1) Issue warnings through in-site message notifications, etc., requiring rectification;<br />
(2) Deduct cheating data;<br />
(3) Delete/block relevant links or content, remove, reject works;<br />
(4) Delete/block relevant interactive remarks;<br />
(5) Do not restore deleted content;<br />
(6) Pursue legal responsibility according to law.<br />
2. Account handling:<br />
Including but not limited to the following handling methods:<br />
(1) Restrict/prohibit users from continuing to purchase, use any or multiple services or enjoy corresponding service rights;<br />
(2) Restrict/cancel some or all permissions/functions of the user's account/account;<br />
(3) Restrict/close the comment area of involved works;<br />
(3) Temporarily freeze or permanently ban/freeze the user's user account, etc.;<br />
(4) Immediately interrupt or terminate part or all of the services and corresponding rights without notifying the user, and the service fees paid by the user will not be refunded and no form of compensation/compensation will be obtained;<br />
(5) The platform has the right to require users to return the income or illegal profits obtained (if any);<br />
(6) Pursue legal responsibility according to law.<br />
3. Liability bearing:<br />
(1) Users shall be responsible for their own illegal, improper opening, use of any or multiple services and legal consequences;<br />
(2) If the user's behavior causes any loss to the platform or/and its affiliated companies, the user shall bear full loss compensation responsibility and complete the fee payment within the time limit required by the FansFans platform;<br />
(3) The company and/or platform has the right to require users to compensate the company for losses caused by the user's behavior;<br />
(4) The platform has the right to announce the handling results, and has the right to decide whether to restore the use of related accounts according to the actual situation. For behaviors suspected of violating laws and regulations or suspected of illegal crimes, the platform will save relevant records and has the right to report to relevant authorities, cooperate with relevant authorities to investigate, report to the public security organ, etc. according to law.<br />
<br />
VII. Supplementary Provisions<br />
The conclusion, effectiveness, performance, interpretation and dispute resolution of this convention shall be governed by Japanese law. If some clauses of this convention are invalid for any reason, such clauses shall be re-interpreted and applied in accordance with the principle of approaching the purpose of the clause as much as possible without violating the law, and other clauses of this convention shall still have full effect.<br />
In order to ensure that users can obtain a better user experience during use or due to changes in national laws and regulations, policies, technical conditions, product functions, etc., the platform will timely make necessary revisions to this convention and publish the revised convention. The revised content constitutes a part of this convention.<br />
After this convention is updated, the platform will remind you of the updated content in an appropriate way so that you can timely understand the latest version of this convention. The name of this convention and the headings of each chapter are only for convenience and reading, and do not affect the meaning or interpretation of any clause in the text. Please be aware.<br />
Only for convenience of reading, does not affect the meaning or interpretation of any provision in this convention. This convention shall come into force on December 10, 2025.`,

  agreement: `User Service Agreement<br />
Dear User, welcome to use our products and related services!<br />
Please note that some products and services on this platform are generated based on artificial intelligence models. We strongly require and recommend that you:<br />
● It is strictly prohibited to use the platform’s AI technology to infringe upon the legitimate rights and interests of othersDo not use AI technology to disseminate content that violates laws and regulations or infringes upon the legitimate rights and interests of other users or third parties. You shall not use AI technology to fabricate or spread rumors, maliciously slander others, infringe upon others’ privacy, intellectual property rights, or disseminate illegal information. Otherwise, you shall bear all consequences arising therefrom.<br />
Please read this Agreement carefully, especially the bolded parts. If you have any questions about the content of this Agreement or the prompts on the page, please do not proceed to the next step. You may consult us through the official communication channels (see Article 16 for details) so that we can explain and clarify it for you. Your clicking on the page or directly starting to use the platform’s AI products and related services shall be deemed as your acceptance of this Agreement.<br />
I. Introduction<br />
1.1 This User Service Agreement (hereinafter referred to as “this Agreement”) is an agreement concluded between FansFans Co., Ltd. and you (hereinafter also referred to as “User” or “you”) regarding your access, registration, login, and use of related products and services.<br />
1.2 All other relevant agreements, activity rules, announcements, instructions, in-site notifications, etc. that we have issued, may subsequently issue, and revise from time to time (collectively referred to as “Platform Rules”) are integral parts of this Agreement and shall have the same legal effect as this Agreement.<br />
1.3 Before you start using the services, please read and fully understand this Agreement carefully. If you have any questions about the content of this Agreement or the prompts on the page, please do not proceed to the next step. You may consult us through the official communication channels so that we can explain and clarify it for you. Your confirmation by clicking on the page or directly starting to use the products and related services shall indicate your acceptance of this Agreement.<br />
1.4 If you are a minor under the age of 18 or lack full capacity for civil conduct due to other statutory circumstances, please read this Agreement and other relevant agreements under the guidance and accompaniment of your guardian, pay special attention to the provisions applicable to minors, and use the products and related services only with the consent of your guardian.<br />
1.5 If you are the guardian of a minor under the age of 16, you shall read and agree to this Agreement on behalf of your ward before using the related services.<br />
1.6 It is particularly noted that you shall not use the recharge and consumption-related services provided without the explicit consent of your guardian, and guardians shall earnestly perform their guardianship duties.<br />
1.7 If you have any questions, comments or suggestions regarding the content of this Agreement, you may contact us through the user feedback entrance or by sending an email to support{'@'}fansfans{'.'}ai or join Discord community <a href="https://discord.gg/kWkuYjs9" target="_blank" rel="noopener noreferrer">https://discord.gg/kWkuYjs9</a>.<br /><br />

II. Scope of Application of the Agreement<br />
2.1 This Agreement applies to your access to and use of the functions and services provided by the product service website and client.<br />
2.2 The content of this Agreement includes the main text of the Agreement and various rules that we have issued or may issue in the future (hereinafter collectively referred to as “Platform Rules”). All Platform Rules are integral parts of this Agreement and shall have the same legal effect as the main text. We reserve the right to modify and update this Agreement and/or related Platform Rules in accordance with changes in national laws and regulations or business development needs.In case of any changes, we will announce them via webpage public notice or notify you through other reasonable and feasible means. If you do not agree to the relevant changes, you shall stop using the functions and services as of the effective date of the changes; if you continue to use the services after the changes take effect, you shall be deemed to have agreed to the effective changes.<br />
2.3 The headings set forth before each clause of this Agreement are only for helping you understand the main purpose of such clause and shall not affect or limit the meaning or interpretation of the clauses of this Agreement. To protect your own rights and interests, you are advised to carefully read the specific expressions of each clause.<br />
2.4 If any clause of this Agreement is invalid or unenforceable in whole or in part for any reason, the remaining clauses of this Agreement shall remain valid and binding.<br />
2.5 In addition, when you use products and/or services provided by third parties on our platform, you shall also comply with the service terms of such third parties in addition to the provisions of this Agreement.<br /><br />

III. Service Introduction<br />
3.1 Service ContentWe provide you with AI content generation (text generation, image generation, audio generation, video generation) and other functions based on artificial intelligence (hereinafter referred to as “AI”) model technology. You may input descriptive text, images, audio, and video according to your own needs to obtain text, images, audio, video, etc. generated by AI for you. In addition, we also provide you with information release, interactive communication and other services.<br />
3.2 Service FormYou may use this service by accessing the website or client. We grant you a personal, non-transferable and non-exclusive license, and you may only use this service for the purpose of accessing or using the service.<br />
3.3 Service Scope<br />
3.3.1 You may use, display and run this product on a single terminal device. Without our prior written authorization and permission, you shall not conduct commercial copying, distribution, sale or other commercial activities, such as software pre-installation and bundling.<br />
3.3.2 All other rights not expressly authorized in this clause and other clauses of this Agreement are reserved by us, and you shall obtain our written permission separately when exercising such rights. Our failure to exercise any of the foregoing rights shall not constitute a waiver of such right.<br />
3.3.3 Unless you obtain our prior explicit written authorization, you shall not use the service in any unauthorized form, including but not limited to adaptation, reproduction, dissemination, crawling, mirroring, etc.<br />
3.4 Service Changes<br />
3.4.1 In order to improve user experience and meet more service needs of users, we will continuously strive to develop new services and provide you with service updates from time to time (such updates may take the form of service replacement, modification, function enhancement, version upgrade, suspension or termination of related services, etc.). To ensure the security of this service, the stability of various functions, the need for compliant operation or based on the overall service operation needs, we may also update the services or change or restrict the functional effects of some services.<br />
3.4.2 In view of the particularity of network services, you have the right to stop using our services at any time, although we very much regret this. To the extent permitted by law, we may also change, interrupt or stop part or all of this service at any time.<br />

IV. User Account and Usage<br />
4.1 You understand and confirm that before you start registering to use the services, you shall have the capacity for civil conduct appropriate to your acts as stipulated by law.If you do not have the capacity for civil conduct appropriate to your acts, please read this Agreement carefully and fully understand it accompanied by your legal guardian, and register to use the services only with the consent of your legal guardian. You and your guardian shall bear all consequences arising from your registration and use of the services.If you register on behalf of an enterprise, organization or other legal entity or actually use the services in other ways permitted by us, you represent and warrant that you have been fully authorized and have the right to register and use the services on behalf of such enterprise, organization or other legal entity and be bound by this Agreement. Meanwhile, you understand that failure to comply with the foregoing requirements may result in your inability to register and use the services normally.<br />
4.2 Registration and Login4.2.1 You may complete the registration of a user account through the registration methods provided.<br />
4.2.2 After you fill in the information as prompted on the registration page, read and agree to this Agreement and complete all registration procedures, you may obtain an account and become a user.<br />
4.3 You are responsible for properly keeping the security of your account information and password, and you shall bear legal responsibility for the acts under your account and password. You agree not to disclose your account and password information to others under any circumstances. Please note that we will not take the initiative to ask you for your account password. When you suspect that your account is stolen or other unsafe situations occur, please notify us immediately. Regarding account security, we will strive to protect the security of your account on the server side under the current technical level and constantly update technical measures.<br />
4.4 The ownership of the account belongs to us. After you complete the application and registration procedures, we grant you the right to use the registered account, which is limited to your own use only. Meanwhile, since your account acts (including but not limited to online signing of various agreements, information release and disclosure, etc.) all represent your own acts, you shall properly keep your account information and password and be responsible for the consequences of your account acts. Without our written consent, you shall not lend, rent, gift, transfer, sell or otherwise permit others to use the account in any form; if we find or have reasonable grounds to believe that the user is not the initial registrant of the account, we reserve the right to immediately suspend or terminate the provision of services to such account and permanently disable the account to ensure account security. If your account is operated or used by someone other than yourself, please notify us immediately to avoid expanded losses and consequences; if we judge that the use of your account may endanger your account security and/or platform information security, you agree that we may suspend the provision of corresponding services until you request restoration through a credible method and the threat of such account to platform information security has been eliminated, for the purpose of protecting your property and information security.<br />
4.5 You understand and promise that the account information you set shall not violate national laws, regulations, policies and relevant rules of the services provided. The account name, avatar, personal introduction, personal data and other registration information you set shall not contain illegal or undesirable information. You shall not register an account or set account information in the name of others without others’ permission (including but not limited to fraudulently using others’ name, title, trademark, shop name, portrait, avatar and other unique identifying elements or in a way sufficient to cause confusion), nor shall you maliciously register accounts through frequent registration, batch registration and other acts. Otherwise, we reserve the right to refuse registration or suspend services and take back the account, and you shall bear the losses arising therefrom.<br />
4.6 You understand and agree that you are obliged to maintain the authenticity and validity of the information you provide and update it in a timely manner. If laws explicitly require us, as a service provider, to verify user information, we will verify your information in a timely manner in accordance with the law, and you shall cooperate to provide the latest, true, complete and valid information.<br />
4.7 In accordance with the provisions of relevant national laws and regulations, to use part or all of the service functions, we may require you to fill in real identity information and complete real-name authentication in accordance with the requirements of laws and regulations. If the materials or information you submit are inaccurate, untrue, non-standard, illegal, or we have reasonable grounds to judge them as untrue or illegal materials, we reserve the right to reject your registration application or stop providing relevant services to you, and you may be unable to use the services or the use of some services may be restricted.<br />
4.8 To protect account security and prevent account theft and other situations, we may use one or more methods to verify your identity from time to time (such as email verification, etc.). If you fail to pass the verification successfully, we have reasonable grounds to suspect that the account is stolen or other unsafe situations occur, and may unilaterally decide whether to suspend or terminate the provision of our products and/or services to such account or take further measures according to the seriousness of the case. You agree that our foregoing measures are to protect your account security, and we shall not assume unreasonable liability therefor.<br />
4.9 You are responsible for maintaining the security and confidentiality of your account and bear all legal liabilities for activities conducted in your name. You shall attach great importance to the confidentiality of your account and password and not disclose them to others under any circumstances. Otherwise, unauthorized use shall be deemed as your own act, and you shall bear all losses and consequences arising therefrom. You understand that we need reasonable time to take action on any of your requests, and the actions we take at your request may not avoid or prevent the occurrence or expansion of infringement consequences. Except for our statutory faults, we shall not be liable for consequences that have occurred before taking actions.<br /><br />

V. Personal Information Protection and Information Legality Commitment<br />
5.1 We attach great importance to the protection of users’ personal information. When you use the services, you agree that we collect, store, use, disclose and protect your personal information in accordance with the published Privacy Policy. We hope to clearly introduce to you how we process your personal information through the Privacy Policy, and you shall read the Privacy Policy in full to help you better protect your personal information.<br />
5.2 Guarantee and Authorization of Non-User Personal Information5.2.1 You promise and warrant that the information you upload, use, publish and process will not infringe upon the rights of any third party (including but not limited to portrait rights, copyrights and neighboring rights to copyrights, patent rights, trademark rights, reputation rights, honor rights, property rights, personal information, confidential information, etc.). Otherwise, we reserve the right to delete or block the information you publish in accordance with the law or this Agreement and reserve the right to claim compensation from you.<br />
5.2.2 You shall ensure that the information you publish does not contain the following content:(1) Violating the prohibitive provisions of national laws and regulations;(2) Political propaganda, feudal superstition, obscenity, pornography, gambling, violence, terror or abetting crimes;(3) Fraudulent, false, inaccurate or misleading;(4) Infringing upon others’ intellectual property rights or involving third-party trade secrets or other proprietary rights;(5) Insulting, slandering, intimidating, involving others’ privacy and other acts infringing upon others’ legitimate rights and interests;(6) Containing viruses, Trojans, crawlers and other malicious software or program codes that may damage, tamper with, delete, affect the normal operation of any system or obtain data and personal information of other users without authorization;(7) Other content that violates public interests or public morality or is not suitable for publication on the platform according to the Agreement/Platform Rules.<br /><br />

VI. Third-Party Websites and Applications<br />
6.1 The platform may contain links to third-party websites and platforms, and it is not ruled out that links to external websites are added to the content uploaded or published by other users. You shall carefully read the terms of use and privacy policies of these external websites. To the extent permitted by law, we shall not be liable for the authenticity, legality or security of external websites.<br />
6.2 When you access or use the services and use applications, products, software or services provided by third parties, you may also need to agree to and comply with the agreements or rules of such third parties in addition to the relevant Platform Rules. In case of any disputes, losses or damages arising from third-party applications, products, software and related services, you shall resolve them with the third party on your own, and we shall not be liable to you or any third party therefor.<br /><br />

VII. User Code of Conduct<br />
7.1 User Behavior RequirementsYou shall be responsible for your acts of using the products and related services. Unless permitted by law or with our prior written permission, you shall not engage in or authorize, allow or assist others to take the following acts when accessing and using the services:<br />
7.1.1 Use any plug-ins, add-ons, systems or third-party tools not authorized or permitted by us to interfere with, damage, modify or otherwise affect the normal operation of the products and related services.<br />
7.1.2 Conduct any acts endangering computer network security using or targeting the products and related services, including but not limited to:(1) Activities endangering network security such as illegally intruding into others’ networks, interfering with the normal functions of others’ networks, and stealing network data;(2) Providing programs and tools specially used for engaging in activities endangering network security such as intruding into networks, interfering with normal network functions and protective measures, and stealing network data;(3) Providing technical support, advertising promotion, payment settlement and other assistance to others who are aware that they are engaged in activities endangering network security;(4) Using unauthorized data or accessing unauthorized servers/accounts;(5) Accessing public computer networks or others’ computer systems without permission and deleting, modifying or adding stored information;(6) Attempting to probe, scan, test or other acts that damage system or network security without permission;(7) Attempting to interfere with or damage the normal operation of systems or websites, intentionally spreading malicious programs or viruses and other acts that disrupt normal network information services;(8) Forging TCP/IP packet names or part of names.<br />
7.1.3 Conduct reverse engineering, reverse assembly, compilation or other attempts to discover the source code of the website.<br />
7.1.4 Obtain, copy, modify, add, delete, mount or create any derivative works of the data released into any terminal memory during the operation of the website or its operation, the interactive data between the client and the server during the operation of the software, and the system data necessary for the operation of the website, including but not limited to accessing the website and related systems using plug-ins, add-ons, group control or unauthorized third-party tools/services.<br />
7.1.5 Modify or forge instructions and data during the operation of the website to add, delete or change the functions or operation effects of the website, or operate or disseminate to the public the software or methods used for the above purposes, regardless of whether such acts are for commercial purposes.<br />
7.1.6 Delete the intellectual property information on the website and related content, or modify, delete or avoid any technical measures set up to protect intellectual property rights.<br />
7.1.7 Use, rent, lend, copy, modify, link, reprint, compile, publish, publish or establish mirror sites for the content of which we own intellectual property rights or the content released by other users on the website.<br />
7.1.8 Use the account to participate in any illegal or potentially illegal activities or transactions, including teaching crime methods, selling any illegal drugs, money laundering, fraud, etc.<br />
7.1.9 Other acts in violation of laws and regulations, this Agreement, Platform Rules and infringement upon the legitimate rights and interests of others.<br />
If we have reasonable grounds to believe that any of your acts violate or may violate the foregoing agreements, we may make independent judgments and take necessary measures to deal with them. In case of emergency, we may terminate the provision of services to you without prior notice and pursue relevant liabilities in accordance with the law and the Agreement.<br />`,
  inviteCode: {
    title: "Invite Code",
    enterCode: "Enter Invite Code",
    confirm: "Confirm",
    noCode: "No invitation code? Skip",
    inviteError: "Enter invite code.",
    optional: "(optional)"
  },
  similar: {
    title: "Similar Content Recommendations",
    loading: "Loading...",
    loadingMore: "Loading more...",
    loadFailed: "Failed to load",
    all: "All",
    video: "Video",
    image: "Image",
    article: "Article"
  },

  subscription: {
    prompt: "The subscription function must be enabled to set subscriber-only visibility. Please first go to [Profile Center - Subscription Price Settings] to configure the payment feature, then enable this option.",
    returnEdit: "Return to Edit",
    goToSettings: "Go to Settings"
  },
  emptyState: {
    noProjects: "You haven't generated any works yet, please go to",
    generate: "Generate",
    noMoreData: "No more data"
  },

  novel: {
    untitled: "Untitled",
    generate: "Generate",
    generating: "Generating...",
    completed: "Completed",
    projectName: "Title",
    waitingNote: "You can browse other content while waiting for generation",
    generationProgress: "Generation Progress",
    generationTerminated: "Generation Terminated",
    estimatedTime: "Estimated 30 minutes",
    queueInfo: "There are {count} tasks ahead, estimated {estimatedTime} minutes",
    waiting: "Waiting",
    estimatedMinutes: "Estimated {minutes} minutes",
    novelOutline: "Novel Outline",
    newChapter: "New Chapter",
    generatingStatus: "Generating, go browse other content~~~",
    similarContent: "Similar Content",
    similarRecommend: "Recommended Similar Content",
    similarRefresh: "Next Batch",
    similarExitHint: "Leaving this page will not interrupt generation",
    similarEmpty: "No similar content",
    similarExpand: "Expand",
    similarCollapse: "Collapse",
    outlineWillBeGeneratedHere: "Novel outline will be generated here",
    generateNextChapter: "Generate Next Chapter",
    generateAllChapters: "Generate All",
    nextChapterTitle: "Generate Next Chapter",
    allChaptersTitle: "Generate All",
    charge: "Charge",
    cancel: "Cancel",
    confirm: "Confirm",
    chaptersToGenerate: "Pending Chapters ({count})",
    generationFailed: "Generation Failed",
    basicInfo: "Basic Information",
    totalChapters: "Total Chapters:",
    chaptersLabel: "Chapters",
    wordsPerChapter: "Words per chapter: ",
    wordsLabel: " words",
    genreLabel: "Genre: ",
    writingStyle: "Writing style: ",
    storySummary: "Story Summary",
    characterGallery: "Character Gallery",
    mainCharacter: "Main Character",
    supportingCharacter: "Supporting Character",
    name: "Name",
    description: "Description",
    chapterPlot: "Chapter Plot",
    chapter: "Chapter {chapter}",
    chapterColon: "Chapter: ",
    image: "Image",
    regenerate: "Regenerate",
    insertImageNone: "None",
    insertImage4: "4 Images",
    manualEdit: "Manual Edit",
    aiEdit: "AI Edit",
    outlineEditTooltip: "When manually editing the outline, it is recommended to keep character names consistent and content coherent between characters and chapters, otherwise it will affect the subsequent content generation effect",
    outlineEditWarning: "Once you proceed to the next step,<br/>this section cannot be modified",
    editOutline: "Edit Outline",
    outlineEditPlaceholder: "Please enter outline modification suggestions",
    addCharacter: "Add Character",
    deleteCharacter: "Delete Character",
    characterNameLabel: "Name",
    characterNamePlaceholder: "Enter character name",
    characterNameRequired: "Character name cannot be empty",
    outlineRequiredFieldsTip: "There are required fields not filled in, please complete them before saving",
    characterDescLabel: "Description",
    characterDescPlaceholder: "Enter character description",
    characterDescRequired: "Character description cannot be empty",
    characterTypeLabel: "Type",
    chapterTitleLabel: "Title",
    chapterTitlePlaceholder: "Enter chapter title",
    chapterTitleRequired: "Chapter title cannot be empty",
    chapterDescLabel: "Description",
    chapterDescPlaceholder: "Enter chapter description",
    chapterDescRequired: "Chapter description cannot be empty",
    addChapter: "Add Chapter",
    deleteChapter: "Delete Chapter",
    insertChapterBefore: "Insert Chapter Before",
    insertChapterAfter: "Insert Chapter After",
    maxCharactersLimit: "Maximum 10 character subjects allowed",
    maxChaptersLimit: "Maximum 100 chapters allowed",
    storySummaryLabel: "Story Summary",
    storySummaryRequired: "Story summary cannot be empty",
    outlineEditConfirmExitMsg: "Your changes have not been saved. If you leave, your input will be lost. Do you want to exit?",
    exitBtn: "Exit",
    confirmExitBtn: "Confirm Exit",
    continueEditBtn: "Continue Editing",
    computingPower: "Credits",
    totalWords: "Total Words",
    outlinePlaceholder: "Please enter creative description...",
    send: "Send",
    edit: "Edit",
    complete: "Complete",
    save: "Save",
    minutes: "minutes",
    hours: "hours",
    tenMinutes: "10 minutes",
    maxCoverImages: "Maximum {max} images allowed",
    maxCoverSize: "Image size exceeds limit, maximum supported is {max}MB",
    invalidCoverImageType: "Unsupported image format. Please upload JPG, PNG, or WEBP format images",
    invalidCoverImageTypeUnlimited: "Unsupported image format. {mode} mode only accepts JPG or PNG images",
    imageDimensionError: "Image width and height must be greater than 14 pixels",
    imageAspectRatioError: "Image aspect ratio out of range (width/height should be between 1/16 and 16)",
    uploadFormat: "Supported formats: jpg, jpeg, png, webp, up to 10MB each",
    role: {
      novelExpert: "Novel Writing Expert",
      chapterExpert: "Chapter Writing Expert",
      plotArchitect: "Plot Architect",
      worldDesigner: "World Designer",
      characterDesigner: "Character Designer",
      coverDesigner: "Cover Designer",
      chapterWriter: "Chapter Writer",
      detailWriter: "Detail Writer",
      logicChecker: "Logic Checker",
      allMembers: "All Members"
    },
    outline_active_1: "Forming a professional novel creation team",
    outline_completed_1: "Studio formation completed",
    outline_active_4: "Analyzing creation requirements and refining core theme",
    outline_completed_4: "Core theme refinement completed",
    outline_active_7: "Building basic story framework and world setting",
    outline_completed_7: "Framework construction completed",
    outline_active_10: "Designing core character settings and relationship map",
    outline_completed_10: "Character settings and relationship map completed",
    outline_active_12: "Connecting main and subplot storylines",
    outline_completed_12: "Plotline connection completed",
    outline_active_14: "Collaboratively checking plot logic and optimizing story rhythm",
    outline_completed_14: "Logic check and rhythm optimization completed",
    outline_active_17: "Generating novel cover according to outline style",
    outline_completed_17: "Novel cover generation completed",
    outline_active_19: "Organizing outline and cover",
    outline_completed_19: "Novel outline and cover generation completed",

    chapter_active_1: "Forming a professional novel creation team",
    chapter_completed_1: "Studio formation completed",
    chapter_active_4: "Analyzing novel outline and defining core tasks of this chapter",
    chapter_completed_4: "Core task definition completed",
    chapter_active_7: "Designing scenes, actions and psychological descriptions",
    chapter_completed_7: "Detail design completed",
    chapter_active_9: "Constructing chapter structure and designing conflicts & twists",
    chapter_completed_9: "Plot structure and conflict design completed",
    chapter_active_12: "Checking coherence with previous and next chapters",
    chapter_completed_12: "Coherence check completed",
    chapter_active_14: "Optimizing language and improving reading experience",
    chapter_completed_14: "Language optimization completed",
    chapter_active_16: "Integrating content to generate the complete chapter text",
    chapter_completed_16: "Novel chapter generation completed",
    preparationTitle: "The creation expert is on the way",
    preparationSubtitle: ", there are <span>{count}</span> tasks ahead",
    error: {
      noSessionId: "Missing session ID",
      fetchFailed: "Fetch failed",
      generationFailed: "Generation failed",
      generationFailedMessage: "Sorry, there was an exception during the current generation process",
      copyrightRiskMessage: "The prompt or reference image may contain sensitive content or copyright risks. Please retry or modify the prompt",
      contactSupport: "If you still can't generate normally after clicking retry, please contact customer service and we will handle it for you as soon as possible",
      calcDeductRule: "Failed generation steps will not deduct computing power.",
      supportEmail: "Customer service email: support{'@'}fansfans{'.'}ai\nDiscord community: <a href=\"https://discord.gg/kWkuYjs9\" target=\"_blank\" rel=\"noopener noreferrer\">https://discord.gg/kWkuYjs9</a>",
      emptyProjectName: "Please enter project name",
      emptyRegenerateContent: "Please enter creative description",
      estimateFailed: "Failed to estimate computing power, please try again later",
      emptyChapterContent: "Please enter chapter content",
      emptyChapterTitle: "Please enter chapter title",
      cannotOperateOtherUserProject: "You cannot operate other users' projects",
      staleOperation: "Project progress has been updated, refreshing the latest status, please wait..."
    },
    guide: {
      next: "Next",
      skip: "Skip",
      finish: "Finish"
    },
    retry: "Click to retry",
    language: {
      zh: "Chinese",
      en: "English",
      jp: "Japanese",
      tc: "Traditional Chinese",
      kr: "Korean",
      th: "Thai"
    },
    freezeComputingPower: {
      title: "Freeze Computing Power Notice",
      label: "Freeze computing power for this generation:",
      rules: "1. The estimated computing power is for reference only. Actual consumption may vary slightly.<br />2. Actual computing power consumption will be deducted after the task is completed.<br />3. During task execution, the system will freeze 105% of the estimated computing power. When multiple tasks are running simultaneously, frozen computing power cannot be used for new tasks.<br />4. When generating all chapters in batch mode, computing power for each step will be frozen only when that step is executed. If computing power is insufficient, the task will be interrupted.<br />5. Frozen computing power will be automatically released after the current task is completed and settled.",
      dontShowAgain: "Don't show again"
    },
    unpublished: "Unpublished",
    publish: "Publish",
    published: "Published",
    chapterAlreadyPublished: "This chapter has been published. Refreshing latest chapter status, please wait...",
    batchPublish: {
      batchPublish: "Batch Publish",
      selectChapters: "Select chapters to publish",
      unpublished: "Unpublished",
      selectAll: "Select All ({count})",
      published: "Published",
      publishedCount: "({count} chapters, not operable)",
      nextStep: "Next",
      someAlreadyPublished: "{count} chapter(s) already published in another window, removed automatically",
      chapterLoadError: "Some chapters failed to load, please try again later",
      batchPublishAll: "Batch Publish All Unpublished",
      publishProgress: "Publish Progress",
      publishingWait: "Publishing in progress, please wait...",
      totalProgress: "Total Progress ({current}/{total})",
      publishSuccess: "Published",
      publishing: "Publishing...",
      waiting: "Waiting...",
      publishFail: "Publish Failed",
      unpublishedStatus: "Unpublished",
      successLabel: "Success: ",
      failLabel: "Failed: ",
      unpublishedLabel: "Unpublished: ",
      failMessage: "Chapter {chapter} publish failed.\nUnpublished chapters need to wait for previous chapters to succeed before continuing.",
      exitPublish: "Exit Publish",
      retryAndContinue: "Retry & Continue",
      allPublishSuccess: "All {count} {unit} published successfully!",
      allPublishSuccessUnitChapter: "chapters",
      allPublishSuccessUnitEpisode: "episodes",
      chapterTitleEdit: "Chapter Title Edit",
      chapterTitleLabel: "Chapter Title",
      chapterTitlePlaceholder: "Chapter number + chapter name (e.g.: Chapter 1 Past of the Sanatorium)",
      collectionOrder: "Display order in collection: ",
      publishedInCollection: "({count} chapters already published)",
      batchSettings: "Batch Settings",
      partialStart: "From chapter",
      partialEnd: "onwards, for subscribers only (first 1000 characters free for non-subscribers), other chapters fully public",
      partialEndDrama: "onwards, for paid users only; episodes before it are fully public",
      allPublic: "All Public",
      allPrivate: "All Private",
      cancelOperation: "Cancel Operation"
    },
    novelCover: "Novel Cover",
    insertImageChapter: "Chapter {chapter} Illustration {index}",
    coverPlaceholder: "No cover yet",
    editCover: "Edit Cover",
    modifyImage: "Edit Image",
    coverInputPlaceholder: "Please enter your cover revision comments",
    coverInputEmpty: "Please enter cover description",
    coverGenerated: "Cover generated successfully",
    coverGenerateFailed: "Failed to generate cover",
    coverRenewFailed: "Generation failed, no deduction this time",
    usePrevCover: "Use previous version",
    coverRenewFailedTip: "Cover modification failed. Please click Use previous version to continue",
    coverRenewLoadingTip: "Cover is being modified, please wait until it's done",
    insertImageRenewLoadingTip: "Modifying illustration in chapter {chapter}, please wait until it's done",
    generatingChapterTip: "Currently generating chapter {chapter}, please wait until it's done before operating",
    taskOngoingTip: "A task is currently being generated in this project, please wait until it's done before operating",
    coverHistoryTitle: "Generation History",
    coverHistoryEmpty: "No cover history",
    editImage: "Edit",
    editImageTitle: "Edit \"Illustration\"",
    imageHistory: "History",
    insertImageEditPlaceholder: "Please enter your revision comments",
    insertImageEditEmpty: "Please enter your revision comments",
    imageHistoryTitle: "Generation History",
    imageHistoryEmpty: "No illustration history",
    outlineHistoryTitle: "Generation History",
    outlineHistoryEmpty: "No outline history",
    outlineHistoryUse: "Use",
    outlineHistoryCancel: "Cancel",
    chapterHistoryTitle: "Generation History",
    chapterHistoryEmpty: "No chapter history",
    chapterHistoryUse: "Use",
    chapterHistoryCancel: "Cancel",
    editChapter: "AI Edit Chapter",
    editChapterTitle: "Edit Chapter {chapter}",
    chapterEditPlaceholder: "Enter your editing suggestions for this chapter",
    generatingCover: "Regenerating cover image...",
    modifiedCover: "Modified Cover",
    abandon: "Abandon",
    use: "Use",
    coverNote: "Cannot be undone after selection",
    confirmExitEdit: "Confirm Exit Edit?",
    exitEditMessage: "After exiting, the generated content will not be saved. And the computing power consumed for modifications will not be refunded.",
    exit: "Exit",
    insufficientBalance: "Insufficient computing power, please recharge",
    insufficientBalanceNoDeduct: "No computing power will be deducted for this generation",
    insufficientBalanceInterrupt: "Generation interrupted due to insufficient computing power, please recharge and retry",
    insufficientBalanceFrozenInfo: "This step requires an estimated {estimated} computing power, {frozen} computing power needs to be frozen in advance",
    insufficientBalanceDetailLine1: "Estimated frozen computing power for this generation: {estimated}",
    insufficientBalanceDetailLine2: "Available balance: {available} computing power ({frozen} computing power frozen)",
    insufficientBalanceMessage: "If there are ongoing tasks, the system will temporarily freeze part of the computing power balance, which is temporarily unavailable; after the generation task ends and completes settlement, the freeze will be automatically lifted.",
    goRecharge: "Go to recharge",
    taskLimitExceeded: "The number of ongoing tasks has exceeded the limit",
    taskLimitExceededMessage: "For novel, comic, and manhua generation tasks, a maximum of 2 tasks can be in progress simultaneously for each type. Please wait for the ongoing tasks to complete before initiating new tasks.",
    iKnow: "I know",
    computingPowerEstimate: "Computing Power Estimate Explanation",
    computingPowerEstimateNote: `1.This estimated computing power is for reference only, and there may be slight differences in actual consumption.<br />
    2.The actual computing power will be deducted uniformly after the task is completed.<br />
    3.During the task completion period, the system will temporarily freeze part of the computing power balance; when multiple new tasks are started simultaneously, the frozen computing power cannot be used.<br />
    4.The frozen computing power will be automatically released after the current task is completed and settled.`,
    confirmComputingPower: "Confirm Estimated Computing Power",
    confirmComputingPowerPrefix: "This generation consumes an estimated {power} computing power, ",
    confirmComputingPowerSuffix: "do you confirm generation?",
    confirmComputingPowerFrozen: "This step will freeze {frozen} computing power, ",
    coverGenerateConfirmWarning: `After generation starts, if it is determined as \"generation failed\" by our system, the consumed computing power will be automatically refunded.<br /><br />
    If you manually cancel the generation, or the generation has completed normally but the output does not meet your expectations, it is not eligible for refund.`,
    coverGenerateConfirmBtn: "Start Generation",
    confirmGenerate: "Confirm Generation",
    confirmGenerateAllChapters: "Novel Outline",
    estimatedConsumption: "This generation is estimated to consume <span>{power}</span> computing power<br />Estimated time is approximately {time}, do you confirm generation?",
    novel_outline_generation: "Novel Outline Generation",
    novel_chapter_generation: "Novel Chapter Generation",
    // Outline generation steps
    outline_step_1: "Novel Creation Expert: Assembling a professional novel creation team",
    outline_step_2: "Studio assembly completed",
    outline_step_3: "Invited 'Plot Architect' to join the studio",
    outline_step_4: "Plot Architect: Analyzing creative requirements and refining core concept",
    outline_step_5: "Core concept refinement completed",
    outline_step_6: "Invited 'Worldview Designer' to join the studio",
    outline_step_7: "Worldview Designer: Building story foundation framework and background settings",
    outline_step_8: "Framework construction completed",
    outline_step_9: "Invited 'Character Designer' to join the studio",
    outline_step_10: "Character Designer: Designing core character settings and relationship map",
    outline_step_11: "Character settings and relationship map design completed",
    outline_step_12: "Plot Architect: Connecting main and subplot storylines",
    outline_step_13: "Storyline connection completed",
    outline_step_14: "All members: Collaboratively verifying plot logic and optimizing story rhythm",
    outline_step_15: "Logic verification and rhythm optimization completed",
    outline_step_16: "Invited 'Cover Designer' to join the studio",
    outline_step_17: "Cover Designer: Generating novel cover based on outline temperament",
    outline_step_18: "Novel cover generation completed",
    outline_step_19: "Novel Creation Expert: Organizing outline and cover",
    outline_step_20: "Novel outline and cover generation completed",
    // Chapter generation steps
    chapter_step_1: "Novel Chapter Expert: Assembling a professional novel creation team",
    chapter_step_2: "Studio assembly completed",
    chapter_step_3: "Invited 'Chapter Screenwriter' to join the studio",
    chapter_step_4: "Chapter Screenwriter: Analyzing novel outline and clarifying chapter core tasks",
    chapter_step_5: "Core task clarification completed",
    chapter_step_6: "Invited 'Detail Describer' to join the studio",
    chapter_step_7: "Detail Describer: Designing chapter scenes, actions and psychological descriptions",
    chapter_step_8: "Detail design completed",
    chapter_step_9: "Chapter Screenwriter: Building chapter plot structure and designing conflict turning points",
    chapter_step_10: "Plot structure and conflict turning point design completed",
    chapter_step_11: "Invited 'Logic Verifier' to join the studio",
    chapter_step_12: "Logic Verifier: Verifying coherence with previous and subsequent plot",
    chapter_step_13: "Coherence verification completed",
    chapter_step_14: "Detail Describer: Optimizing language expression and enhancing reading experience",
    chapter_step_15: "Language optimization completed",
    chapter_step_16: "Novel Chapter Expert: Integrating content to generate complete chapter text",
    chapter_step_17: "Novel chapter generation completed",
    accessDeniedTitle: "This project cannot be accessed",
    accessDeniedDesc: "The project may have been deleted, moved, or you do not have access permission.",
    accessDeniedBtn: "Back to Home",
  },
  privacy: `Privacy Policy<br />
Welcome to use our products and related services! Please carefully read, understand and comply with this Privacy Policy.<br />
“the Platform” refers to the official website and mobile application legally owned and operated by ACG Worlds Co., Ltd. (hereinafter referred to as “we”, “us” or “our company”) under the name of ACG Worlds. On the Platform, we provide you with services including AI content generation (text generation, image generation, audio and video generation), community publishing and other related services.<br />
As the operator of the Platform, we fully understand the importance of your personal information, and your trust is of great value to us. We will protect your personal information and privacy security in accordance with laws and regulations and with reference to industry best practices. We have formulated this Privacy Policy and hereby remind you: please carefully read and understand this Privacy Policy before using the products and related services (hereinafter collectively referred to as “the Services”) so that you can make appropriate choices.<br />
This Privacy Policy will help you understand:<br />
We will collect and use your information in accordance with this Privacy Policy. We will not collect personal information in a bundled manner merely because you have agreed to this Privacy Policy.<br />
When you use or enable relevant functions or Services, we will collect and use relevant information as necessary for the realization of such functions and Services. Except for the necessary information required to realize business functions or in accordance with laws and regulations, you may refuse to provide such information without affecting other functions or Services. We will specify the information to be collected item by item in this Privacy Policy.
In addition to this Privacy Policy, under specific scenarios, we will also explain to you the purpose, scope and method of corresponding information collection through immediate notices (including pop‑ups, page prompts, etc.) and function update instructions. Such immediate notices and function update instructions shall form part of this Privacy Policy and have the same legal effect.<br />
The following sections will help you understand in detail how we collect, use, store, disclose and protect personal information, and how you can manage your personal information. This Privacy Policy is closely related to your use of our Services. We recommend that you carefully read and understand the full content and make choices you deem appropriate.<br />
How we collect and use personal information<br />
How we use cookies and similar technologies<br />
Partners involved in data usage, and transfer and disclosure of personal information<br />
How we store personal information<br />
How we protect the security of personal information<br />
Algorithmic mechanism of the model<br />
Management of your personal information<br />
Terms for minors<br />
Amendment and notice of the Privacy Policy<br />
Contact us<br />
1. How We Collect and Use Personal Information<br />
1.1 Account Services<br />
1.1.1 Account Registration and Login<br />
To help you become a user of the Platform and complete account creation so that we can provide you with registered user services, we provide multiple registration channels for your own choice. When you choose to register with an email address or Google account, you need to provide us with your email address or Google account information. We use such information to send verification codes to verify the validity of your identity. If the email address or Google account you provided has not been registered on the Platform before, you will register a Platform account when you complete verification with the relevant contact information, and you may log in and use the Platform through such account.<br />
If you only use browsing services, you do not need to register as a user or provide the above information.<br />
1.1.2 Authentication<br />
When you use identity authentication functions or related services, in accordance with relevant laws and regulations and to ensure the security of your account or other users’ accounts, we may collect your real identity information to complete real‑name verification. You may refuse to provide such information; if you refuse, you may not be able to obtain relevant services, but this will not affect the normal use of other functions and services.<br />
1.2 Content Generation and Editing Services<br />
1.1.2 Service Content<br />
Based on generative artificial intelligence (hereinafter referred to as “AI”) model technology, we provide you with AI content generation services including text, image, audio and video generation. To provide you with such services, we will collect the original materials such as text, images, audio and video you actively select or input and transmit them to the server for processing.<br />
When you use services such as uploading, creating, editing and publishing audio, video, images or text, we will request your authorization for permissions including camera, clipboard, photos, microphone, album, media library, storage (including SD card) and vibration (for music highlight points), as well as device information (including device model, operating system version, device settings, unique device identifiers (Android ID, OAID for Android; IDFV, IDFA for iOS; different identifiers vary in validity period, user resetability and acquisition methods) and online browsing records (including browsing history, software usage records, click records and interaction records). If you do not agree or withdraw authorization, you will not be able to use the corresponding functions, but this will not affect your normal use of other functions.<br />
For technical reasons, to realize relevant functions, we need to upload the original materials you actively select or upload to the server for processing. Some functions require analysis and processing of materials containing faces and voices. Please rest assured that the aforementioned materials are only used to achieve the generation effects of functions and services such as text‑to‑image, text‑to‑video and voice cloning, and will not be used for other purposes such as identifying specific individuals or verifying personal identity.<br />
For example, when you use our services to perform AI creation on portrait‑containing content, we will analyze the original materials you upload to identify feature points (such as vector points of eyes, nose, mouth, etc.) and contours for portrait processing. During this process, our analysis and processing adopt secure encryption measures. Unless otherwise explicitly stated and with your consent, we will not use your facial pixel information for any other purpose or share it with third parties.<br />
To realize cross‑platform transmission and interaction of the aforementioned content and synchronize it to all your logged‑in devices, we will store the uploaded and generated content (including facial information).<br />
You may manually delete the aforementioned content on the history generation interface. Once deleted, we will no longer store such content.<br />
1.3 Content Browsing and Information Publishing<br />
When you browse content or publish information, we will record your usage activities including clicks, browsing, following, liking, feedback, sharing, downloading and publishing.<br />
When you use the publishing function, you may choose to upload images from your album, take photos or record videos as covers. We will obtain your album permission. If you refuse to enable album permission, you will not be able to upload images or videos from your album as covers, but this will not affect your normal use of other functions.<br />
Based on your publishing/interaction needs, the AI model system will process the original portrait information you actively upload. Such information is necessary for providing the Services. In accordance with legal requirements, we adopt strict encryption measures during the collection, transmission and storage of such information to ensure your information security.<br />
When you share information or receive shared information, we will read contents such as codes and links in the clipboard to realize redirection and sharing of information content.<br />
1.4 Interaction and Communication<br />
When you conduct interactive communication, we will collect and publicly display your interaction records and content, including browsing, liking, commenting, following, collecting, reposting, sharing and {'@'} other users.<br />
When you share or receive shared content, activity information and other materials, we need to access your clipboard to read codes, sharing links and URLs to realize services such as redirection, sharing, benefit collection and activity linkage, helping users open relevant content and improving user experience. We only identify clipboard content locally and upload it to the server only when it belongs to our instructions.<br />
In addition, we may need to access your album to facilitate your sharing or receiving of shared videos or images.<br />
1.5 Feedback<br />
When you file a complaint, inquiry or appeal with us, to facilitate contacting you or helping resolve your issues, we may require you to provide personal information such as your name, mobile phone number, email address and other valid contact information. If you refuse to provide the above information, we may not be able to promptly feedback relevant processing results to you.<br />
1.6 Operation and Security Operation / Assurance<br />
1.6.1 Operation and Security Assurance<br />
We are committed to providing you with a safe and reliable product and usage environment. Providing high‑quality and reliable services and information is our core objective. To maintain the normal operation of our services and protect the legitimate interests of you, other users or the public from loss, we will collect necessary information to maintain the safe and stable operation of products or services.<br />
We may use your device information, network‑related information, device parameter information, hardware and software operating system information for identity verification, customer service, security prevention and fraud detection, to prevent, detect and investigate fraud, security‑endangering, illegal or breach‑of‑contract acts that violate our agreements, policies or rules, so as to protect the legitimate rights and interests of you, other users, us and the public.<br />
For the Android client, in case of system crashes during use, we need to check background log information and will request your permission for phone status.<br />
1.6.2 Device Information and Log Information<br />
a. To ensure the safe operation of products and services and the quality and efficiency of operations, we will collect your hardware model, system version and browser information.b. To prevent malicious programs and ensure operation quality and efficiency, we will collect product usage, frequency, application crashes and performance data.c. We may use your account information, device information, service logs and information provided by our affiliates and partners with your authorization or in accordance with the law to judge account and transaction security, conduct identity verification, identify violations, detect and prevent security incidents, and take necessary recording, analysis and handling measures in accordance with the law.<br />
1.7 Operational Activities<br />
1.7.1<br />
We will launch operational activities from time to time to help you better understand our products and services or enhance your experience and enjoyment of using the Platform’s products and services. When you participate in our operational activities, we may collect and use your device information, network‑related information, device parameter information, hardware and software operating system information, Platform account information, avatar, nickname, name, delivery address, location information, postal code, identity information, mobile phone number, bank or payment transaction account information or other relevant information as required, subject to the activity rules announced at that time. If you share and interact with others during operational activities, we will collect and display friend relationships, friend avatars and nicknames, number of participants and participant avatars. When you participate in some operational activities such as rankings and leaderboards, you may need to publicly display your Platform account, avatar and nickname. The actual information collected and used for operational activities shall be subject to the display on the specific activity page you participate in.<br />
1.7.2<br />
If an operational activity involves benefits provided to you by a third party, to facilitate your receipt of specific benefits, we may provide the above collected information to third‑party benefit providers, subject to the display on the specific activity page you participate in. To ensure that the benefits you receive/redeem are delivered smoothly, safely and accurately, we will provide delivery information (name, mobile phone number, delivery address, subject to page display) to logistics service partners. You understand and agree that the corresponding logistics service partners will inevitably obtain and use your delivery information to complete delivery. For the purpose of providing you with after‑sales and dispute resolution services, we need to timely learn and confirm delivery progress and status. You agree that we may collect logistics information related to delivery progress from logistics service partners.<br />
1.8 Message Notifications<br />
You hereby acknowledge and agree that we may send various notifications to one or more of your contact details (e.g., phone number, email address) provided during your use of products or services for purposes including user messaging, identity verification, security verification and user experience surveys.<br />
1.9 Changes to Products and Services<br />
Please understand that with the development of our business, we may adjust and change the functions and services of the Platform. In principle, when new functions or services are related to our current functions or services, the personal information collected and used will be directly or reasonably related to the original processing purpose. If the purpose, method and scope of personal information processing by the adjusted products or services change, we will notify you again and obtain your consen<br />t in accordance with relevant legal requirements.<br />
1.10 Payment Services and Invoicing
To help you complete paid services, you need to provide us with information related to transaction completion, including name, ID number, bank card type and number, validity period and mobile phone number, order information, device information (OAID, Android ID, IDFA), transaction product and/or service information, transaction amount, order time, order number, order status, payment method, payment serial number, payment status and other necessary information required by anti‑money laundering laws. We collect such information to help you complete transactions smoothly, ensure transaction security, query order information and provide customer services. ID numbers and bank card‑related information are sensitive personal information and necessary for payment functions. Refusal to provide such information will result in your inability to use such functions, but will not affect the normal use of other functions.<br />
After you purchase technical services provided by us, you may request us to issue a receipt and support downloading the receipt locally. You need to provide us with your email address. If you refuse to provide the aforementioned information, we will not be able to assist you in completing receipt issuance.<br />
1.11 Third‑Party Services<br />
To adapt to the use of the Platform and third‑party platform services on different mobile devices and realize device identity authentication, device security, third‑party account login and information sharing via third‑party platforms, the Platform integrates third‑party SDKs. Some third‑party SDKs may call your device permissions and obtain relevant information to enable you to normally use corresponding functions on different mobile devices or third‑party platforms. Different third‑party SDKs may call different types of device permissions and obtain different information, which may include obtaining your location information, reading/writing external storage cards, reading phone status and identity, viewing WLAN connections, retrieving running applications/Bluetooth. For the specific device permission types called by third‑party SDKs and how they collect and use your personal information, we recommend you refer to the relevant service agreements and privacy policies of third‑party SDKs. If you wish to learn more about the third‑party SDKs we integrate, please read our Third‑Party Data Cooperation List.<br />
1.12
If you use services provided by the Platform APP, during service provision, to ensure your normal use of product functions, we will apply to the system for the following device permissions. We will seek your consent before application, and you may choose “Allow”, “Agree”, “Deny” or “Disagree”. After your authorization, we will enable relevant permissions. You may withdraw authorization in the system at any time. Withdrawal of authorization will result in your inability to use relevant business functions, but will not prevent you from using other business functions.<br />
Permission display and disabling methods may vary on different devices. Please refer to the instructions or guidelines of your device and system developer.<br />
1.13 Fulfillment of Legal Obligations<br />
When we discover illegal or inappropriate information, we will report relevant records to competent authorities. Therefore, we will need to record and may provide log information such as your account, operation time, operation type, network source and target address, network source port, client hardware characteristics and personal information such as your input content to competent authorities. Processing of your personal information under such circumstances will not require your consent.<br />
1.14 Other Purposes<br />
1.14.1
We process personal information through technical de‑identification measures, making de‑identified information unable to identify individuals. Please understand and agree that we have the right to use de‑identified information under such circumstances. Without disclosing your personal information, we have the right to analyze and commercially use the user database.<br />
1.14.2
When displaying your personal information, we will desensitize your information through methods including content replacement and anonymization to protect your information security.<br />
1.14.3
Interaction based on device motions. When using our products/services, we may collect your sensor information to adapt to your device status. We use gyroscopes, acceleration sensors and gravity sensing to switch screen orientation for a better experience. We only process your sensor data locally. Please note that sensor data does not constitute personal information and cannot directly or in combination with other information associate or identify your identity.<br />
1.14.4
When we intend to use your personal information for purposes not specified in this policy, or use information collected for specific purposes for other purposes, we will obtain your consent in advance. Please understand that the services we provide are constantly updated. If you choose to use other functions not listed in this Privacy Policy, before we collect your personal information, we will explain to you the purpose, method and scope of information collection in detail through agreements or page prompts and obtain your explicit consent. If you do not agree to provide the aforementioned information, you may not be able to use such services, but this will not affect your use of other services.<br />
1.15 Exceptions to Authorization<br />
Please understand that under the following circumstances, in accordance with laws and regulations, we do not need to obtain your authorization to collect and use your personal information:<br />
1.15.1 Necessary for concluding or performing a contract at your request;<br />
1.15.2 Related to the performance of our obligations under laws and regulations;<br />
1.15.3 Directly related to national security and defense security;<br />
1.15.4 Directly related to public security, public health and major public interests;<br />
1.15.5 Directly related to criminal investigation, prosecution, trial and judgment execution;<br />
1.15.6 Necessary to protect vital legitimate rights and interests such as life and property of you or others but difficult to obtain your authorization;<br />
1.15.7 Processing personal information you have disclosed yourself or other lawfully disclosed personal information within a reasonable scope (such as information lawfully disclosed through legitimate news reports, government information disclosure, etc.);1.15.8 Other circumstances stipulated by laws and regulations.<br />
Special notice: if information cannot identify your personal identity alone or in combination with other information, it does not constitute your personal information under law. When your information can identify your personal identity alone or in combination with other information, or when we combine data that cannot be linked to any specific personal information with your other personal information, such information will be treated and protected as your personal information in accordance with this Privacy Policy during combined use.<br />
2. How We Use Cookies and Similar Technologies<br />
Cookies and similar device identification technologies are widely used on the Internet. When you use our services, we may use relevant technologies to send one or more cookies or anonymous identifiers (hereinafter “Cookies”) to your device to collect, identify and store information about your use of the Services.<br />
Cookies are mainly used to ensure the safe and efficient operation of product functions and services, confirm the security status of your account and transactions, troubleshoot exceptions such as crashes and delays, and help you save steps such as repeatedly filling forms and entering search content for a smoother experience. We promise not to use Cookies for any purposes other than those described in this Privacy Policy.<br />
You may manage or delete Cookies according to your preferences. Most browsers provide users with functions to clear cached data. You may clear Cookie data in browser settings. However, after clearing, you may not be able to use functions or services provided by us that rely on Cookies.<br />
3. How We Share, Transfer and Publicly Disclose Your Personal Information<br />
3.1 Sharing<br />
3.1.1 Principles<br />
a. Legality: Data processing activities shall comply with the principle of legality.b. Legitimacy and necessity: Data usage must have legitimate purposes and be limited to what is necessary to achieve such purposes.c. Security and prudence: We will prudently evaluate partners’ purposes of data usage, comprehensively assess their security capabilities, and require them to comply with legal cooperation agreements. We conduct strict security monitoring on software development kits (SDKs) and application programming interfaces (APIs) used by partners to obtain information to protect data security.<br />
3.1.2 Entrusted Processing<br />
For scenarios involving entrusted processing of personal information, we will sign relevant processing agreements with entrusted partners in accordance with the law and supervise their personal information usage activities.<br />
3.1.3 Joint Processing<br />
For scenarios involving joint processing of personal information, we will sign relevant agreements with partners and stipulate respective rights and obligations in accordance with the law to ensure compliance with legal provisions and data security during the use of relevant personal information.<br />
3.1.4 Cooperation Scenarios<br />
If specific functions and scenarios involve services provided by our affiliates or third parties, the scope of partners includes our affiliates and third parties.<br />
3.1.4.1 Realization of Functions or Services<br />
Payment services: To ensure transaction security and complete payment for goods/services, third‑party institutions cooperating with us may need to process your name, ID number, bank card type and number, validity period and mobile phone number, order information, device information (OAID, Android ID, IDFA). ID numbers and bank card‑related information are sensitive personal information and necessary for payment functions. Refusal to provide such information will result in your inability to use such functions, but will not affect the normal use of other functions.<br />
3.1.4.2 Data Usage for Security and Statistical Analysis<br />
Usage security: We attach great importance to account, service and content security. To protect the account and property security of you and other users and safeguard your and our legitimate rights and interests from illegal infringement, our partners may use necessary device, account and log information.<br />
3.1.4.3 Purchase of Platform AI API Services<br />
If you purchase Platform AI API services, to assist you in completing account authentication and provide better services, your name, ID number, bank card type and number, validity period and mobile phone number, order information, device information (OAID, Android ID, IDFA), transaction product and/or service information, transaction amount, order time, order number, order status, payment method, payment serial number, payment status and other necessary information required by anti‑money laundering laws may be shared with affiliates within our group.<br />
For details of third‑party data cooperation involving personal information sharing, please refer to the Third‑Party Data Cooperation List.<br />
3.2 Transfer<br />
If we need to transfer personal information due to merger, division, asset transfer, dissolution, bankruptcy declaration or other reasons, we will notify you of the name and contact information of the recipient. We will require the recipient to continue to perform the obligations under this Privacy Policy. If the recipient changes the original processing purpose and method, it will obtain your consent again.<br />
3.3 Public Disclosure<br />
We will not actively disclose information you have not disclosed yourself unless required by national laws and regulations or with your consent.<br />
3.4 Exceptions to Sharing, Transfer and Public Disclosure<br />
In accordance with laws and regulations, we may share, transfer or publicly disclose your personal information without your consent under the following circumstances:<br />
Necessary for concluding or performing a contract to which you are a party, or for human resource management in accordance with legally formulated labor rules and regulations and legally signed collective contracts;<br />
Necessary for performing legal duties or obligations;<br />
Directly related to national security and defense security;<br />
Directly related to criminal investigation, prosecution, trial and judgment execution;<br />
Necessary to respond to public health emergencies or protect the life, health and property safety of natural persons in emergency situations;<br />
Processing personal information within a reasonable scope for news reports, public opinion supervision and other acts for public interests;<br />
Processing personal information you have disclosed yourself or other lawfully disclosed personal information within a reasonable scope in accordance with relevant legal provisions;<br />
Collecting personal information from lawfully and publicly disclosed information;<br />
Other circumstances stipulated by laws and administrative regulations.<br />
4. How We Store Personal Information<br />
4.1 Storage Location<br />
In accordance with laws and regulations, personal information collected and generated during operations in Japan will be stored in Japan. If your personal information is transferred from Japan to overseas, we will strictly comply with legal provisions or obtain your separate consent.<br />
4.2 Storage Period<br />
4.2.1 Generally, we retain your personal information only for the period necessary to achieve the purpose and within the retention period stipulated by laws and regulations.4.2.2 If the Platform terminates services or operations, we will notify you of the termination in advance via delivery or announcement, and delete or anonymize your personal information within a reasonable period after termination.4.2.3 If you cancel your account, actively delete personal information or the necessary period expires, we will delete or anonymize your personal information, except for the following circumstances:(1) Compliance with legal requirements on information retention;(2) Reasonable extension for financial, audit, dispute resolution and other purposes.<br />
5. How We Protect the Security of Personal Information<br />
5.1 We attach great importance to the security of your personal information and will strive to take reasonable security measures (technical and managerial) to protect your personal information from improper use or unauthorized access, public disclosure, use, modification, damage, loss or leakage.<br />
5.2 We use encryption technologies, anonymization and other reasonable and feasible measures no lower than industry standards to protect your personal information and adopt security mechanisms to prevent malicious attacks.<br />
5.3 We will establish specialized security departments, security management systems and data security processes to protect your personal information. We adopt strict data usage and access systems to ensure only authorized personnel can access your personal information and conduct timely security audits on data and technologies.<br />
5.4 Although we have taken reasonable and effective measures and complied with relevant legal standards, please understand that due to technical limitations and potential malicious methods, it is impossible to always guarantee 100% information security in the Internet industry even with the best security efforts. We will do our utmost to ensure the security of the personal information you provide to us.<br />
5.5 You acknowledge and understand that the systems and communication networks you use to access our services may encounter problems due to factors beyond our control. Therefore, we strongly recommend that you take active measures to protect your personal information, including but not limited to using complex passwords, regularly changing passwords, and not disclosing your account password and relevant personal information to others.<br />
5.6 Once you leave the Platform and related services to browse or use other websites, applications, services and content resources, we have no ability or direct obligation to protect any personal information you submit on software or websites outside the Platform and related services, regardless of whether your login, browsing or use of such software or websites is based on links or guidance from the Platform.<br />
6. Algorithmic Mechanism of the Model<br />
To provide you with rich and diverse products and services and ensure the safe operation of products, our product functions use algorithmic services. We will explain in detail the algorithmic services we use, their basic principles, purposes and main operating mechanisms to help you fully understand our algorithmic services and protect your right to know and choose.<br />
6.1 Based on generative AI model technology, we provide you with AI content generation services (text, image, audio and video generation). To provide you with such services, we will collect and analyze instructions such as text, images, audio and video you actively input to better generate content in line with your instructions.6.2 You shall ensure that the content you input is legal and compliant, does not infringe any third‑party rights, does not involve inappropriate information, and does not contain content related to politics, violence or pornography. If any third‑party rights are damaged due to your improper use, you will bear corresponding legal responsibilities in accordance with the law. All output content of the Platform is generated by algorithms. The Platform does not make any guarantees for generated content and assumes no legal liability. Content generated by algorithms does not represent the attitude, opinion or position of the Platform.<br />
7. Management of Your Personal Information<br />
We attach great importance to your management of personal information and do our utmost to protect your rights to access, copy, correct, supplement, delete, withdraw consent and authorization, cancel accounts, file complaints and reports, and set privacy functions, so that you can protect your privacy and information security.<br />
Please understand that specific business functions and services require your information to be completed. When you withdraw consent or authorization, we will no longer be able to provide you with the corresponding functions and services or process your relevant personal information. However, your decision to withdraw consent or authorization will not affect our previous personal information processing based on your authorization.<br />
7.1 Your Rights to Personal Information<br />
If you or other eligible subjects have any claims, requests or questions regarding the exercise of personal information rights conferred by relevant laws and regulations, you may contact us via email at support{'@'}fansfans{'.'}ai or join Discord community <a href="https://discord.gg/kWkuYjs9" target="_blank" rel="noopener noreferrer">https://discord.gg/kWkuYjs9</a>. We will review the relevant issues as soon as possible.
7.2 System Permission Management<br />
You may directly access the settings function of your device system to manage permissions including location, contacts, microphone, camera, album, calendar, storage, phone status (permission names vary on different devices, subject to the system permission names of your device) to change the scope of authorization or withdraw your authorization.<br />
7.3 Account Cancellation<br />
You may contact us via email at support{'@'}fansfans{'.'}ai or join Discord community <a href="https://discord.gg/kWkuYjs9" target="_blank" rel="noopener noreferrer">https://discord.gg/kWkuYjs9</a> to apply for cancellation of your account.<br />
We will process your application in a timely manner upon receipt and respond to your request within the time limit required by laws and regulations. Before you cancel your account, we will verify your personal identity, security status, device information, etc.<br />
You acknowledge and understand that account cancellation is irreversible. After you cancel your account, we will delete or anonymize your relevant information unless otherwise stipulated by laws and regulations.<br />
After account cancellation, you will no longer be able to log in to the Platform with such account or retrieve any content or information related to the account. You will still be responsible for your use of the Platform before account cancellation.<br />
7.4 Feedback, Complaints and Reports<br />
You may file complaints or reports in accordance with our publicized rules. If you have any comments, believe your personal information rights may have been infringed, or discover clues of infringement, you may submit clues on the Platform's user feedback page or actively contact the Platform via email at support{'@'}fansfans{'.'}ai or join Discord community <a href="https://discord.gg/kWkuYjs9" target="_blank" rel="noopener noreferrer">https://discord.gg/kWkuYjs9</a>.<br />
7.5 Operation Termination Notice<br />
If we cease operations, we will promptly stop collecting your personal information, notify you of the termination via individual delivery or announcement, and delete or anonymize your personal information related to the terminated products or services.<br />
7.6 Rights of Deceased Users’ Accounts<br />
If a Platform user passes away, an uncanceled account may become a memorial account. We will continue to protect the security of personal information in memorial accounts. Close relatives of the deceased may contact us through the method specified in “Contact Us” in this Privacy Policy. Without violating the deceased’s arrangements and infringing the legitimate interests of others and the public, they may, after completing identity verification procedures, access, copy, correct and delete the deceased’s personal information to exercise legitimate rights and interests stipulated by laws and regulations.<br />
8. Terms for Minors<br />
We attach great importance to the protection of minors’ personal information.<br />
8.1 If you are a minor under the age of 18, before using the Platform and related services, you should read and agree to this Privacy Policy under the supervision and guidance of your parents or other guardians.<br />
8.2 If you are the guardian of a minor under the age of 14, before using the Platform and related services, you should read and agree to this Privacy Policy for your ward.<br />
8.3 We protect minors’ personal information in accordance with relevant national laws and regulations. We will only collect, use or disclose minors’ personal information when permitted by law, explicitly consented by parents or other guardians, or necessary for the protection of minors. If we find that we have collected minors’ personal information without obtaining verifiable consent from parents or other guardians in advance, we will delete the relevant information as soon as possible.<br />
8.4 If you are the guardian of a minor and have questions regarding the minor’s personal information under your guardianship, please contact us through the contact information publicized in this Privacy Policy.<br />
9. Amendment and Notice of the Privacy Policy<br />
9.1 To provide you with better services, the Platform and related services will be updated and changed from time to time. We will amend this Privacy Policy accordingly. We will not reduce your rights under the currently effective Privacy Policy without your explicit consent.<br />
9.2 After this Privacy Policy is updated, we will publish the updated version on the Platform website or remind you of the updated content through announcements or other appropriate methods before the updated terms take effect, so that you can timely understand the latest version of this Privacy Policy.<br />
9.3 We may also help you better manage your personal information through function updates. Please pay attention to relevant function instructions.<br />
10. Contact Us<br />
If you have any questions, complaints, comments or suggestions regarding personal information protection and AI generation services, you may contact us via email at support{'@'}fansfans{'.'}ai or join Discord community <a href="https://discord.gg/kWkuYjs9" target="_blank" rel="noopener noreferrer">https://discord.gg/kWkuYjs9</a>.`,
  agreeTip: "Please read these Terms to the end.",
  agreeBtn: "Agree",
  pleaseAgreeAgreement: "Please agree to the user agreement",
  checkAgreeText: "I agree to the Terms of Service",
  termsContent: `<h3>User Agreement</h3>`,
  header: {
    title1: `Home`,
    title2: "Create",
    title3: "My Projects",
    title4: "Character Library",
    title6: "Ranking",
    title5: "My Homepage",
    title7: "Arena",
    menuTitle: "Menu",
    recharge: "Add Credits",
    register: "Sign up",
    contribution: "Publish",
    type1: "AI Creations",
    type2: "Drama",
    type3: "Comic",
    type4: "Novel",
    type5: "Image",
    type6: "Video",
    aiTip: `You don't have any generated works yet. Please go generate them first.`,
    login: "Sign in",
    logout: "Sign out",
    noRegister: "Don't have an account? ",
    goRegister: "Go to Register",
    logoutConfirm: "Are you sure you want to sign out?",
    registerTip: {
      newUser: "New user sign up bonus",
      benefit: "Free credits pack · Instant delivery",
    },
    userCard: {
      subscribeLabel: "Subscribe",
      followersLabel: "Follow",
      fansLabel: "Fans",
      postLabel: "Work",
    },
    menu: {
      personalCenter: "Personal Center",
      personalHomepage: "Personal Homepage",
      myWorks: "My AI Works",
      logout: "Sign out",
    },
    reset: {
      title: "Reset Password",
      tip: "Please enter the email address for password reset",
      btn: "Send Mail",
      link: "Reset password via email link",
      login: "Log In(After Reset)",
      info1:
        "1.An email with a password reset link has been sent. Please check your email and set a new password.",
      info2:
        '2.Once your new password is set successfully, click the "Sign In" button below to log in with your new password.',
      resend: "Resend Email",
    },
  },
  auth: {
    backHome: "← Back to home",
    backLogin: "← Back to login",
    or: "or",
    emailLabel: "Email address",
    emailPh: "you@example.com",
    pwLabel: "Password",
    pwPh: "Password",
    pwPh820: "8–20 characters",
    pwHintLen: "8–20 characters (letters, numbers, and symbols only; no spaces)",
    pwHintOk: "This password works",
    codeLabel: "Verification code",
    codePh: "6 digits from your email",
    sendCode: "Send code",
    resend: "Resend",
    codeSent: "✓ Verification code sent (demo)",
    inviteLabel: "Invite code (optional)",
    invitePh: "Enter only if you have one",
    forgotLink: "Forgot your password?",
    agree: "I agree to the {terms} and {privacy}",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    login: {
      badge: "WELCOME TO FansFans",
      brandTitle: "Welcome back.\nKeep on drawing.",
      brandCopy: "Yesterday's draft, and the next episode you've yet to see—your world is waiting right here.",
      perk: "",
      title: "Log in",
      sub: "Welcome back. Please log in to your account",
      google: "Continue with Google",
      submit: "Log in",
      noAccount: "Don't have an account?",
      toRegister: "Sign up",
    },
    register: {
      badge: "WELCOME TO FansFans",
      brandTitle: "Where a single line\nbecomes a story.",
      brandCopy: "A full episode's storyboard in seconds. Today, the world in your head reaches someone for the very first time.",
      perk1: "◆ Free sign up with computing power",
      perk2: "",
      title: "Sign up",
      sub: "Create an account and start creating",
      google: "Sign up with Google",
      submit: "Create account",
      hasAccount: "Already have an account?",
      toLogin: "Log in",
    },
  },
  mentions: {
    postDeleted: "Post has been deleted",
    commentDeleted: "Comment has been deleted"
  },
  user: {
    // 漫剧会员（平台会员）
    dramaMember: {
      title: "Drama Membership",
      banner: "Watch all paid dramas while your membership is active",
      bannerSub: "Unlocks the paid episodes of every drama on the site",
      statusActive: "Membership active",
      currentPlan: "Current plan:",
      validUntil: "Valid until:",
      validRange: "Valid: ",
      nextRenew: "Next renewal: ",
      autoRenew: "Auto-renewal:",
      on: "On",
      off: "Off",
      allPlans: "All plans",
      planMonth: "Monthly",
      planQuarter: "Quarterly",
      planHalfYear: "Half-yearly",
      planYear: "Yearly",
      planDays: "{days}-day",
      perMonth: "/month",
      perQuarter: "/3 months",
      perHalfYear: "/6 months",
      perYear: "/year",
      perDays: "/{days} days",
      renewNote: "Renews automatically every {period} at {price}; cancel anytime.",
      periodMonth: "month",
      periodQuarter: "quarter",
      periodHalfYear: "6 months",
      periodYear: "year",
      periodDays: "{days} days",
      confirm: "Subscribe",
      loginFirst: "Please log in first",
      paySuccessTitle: "Payment successful!",
      paySuccessLine1: "Your membership will be active within a few minutes. Please refresh later.",
      paySuccessLine2: "If it is still not active after 1 hour, please contact support.",
      backHome: "Back to home",
      payFailTitle: "Payment failed!",
      payFailMessage: "Please check your payment account or balance, then go back and try again.",
      backToPay: "Back to payment",
      manage: "Manage renewal",
      inEffect: "Active",
      switchNote: "To change plans, cancel auto-renewal on your current plan first. You keep access until {date}, then you can choose a new plan.",
      autoRenewOnShort: "Auto-renewing",
      autoRenewOffShort: "Renewal cancelled",
      expired: "Expired",
    },
    sidebar: {
      title: "Personal Center",
      personalInfo: "Personal Info",
      account: "Account Management",
      profile: "Profile Settings",
      subscription: "Subscription Settings",
      dramaMember: "Drama Membership",
      inviteRevenue: "Earn & Invite",
      revenue: "Revenue",
      mySubscriptions: "My Subscriptions",
      interactive: "Interactive Data",
      messages: "Messages",
      privacy: "Privacy Settings",
      logout: "Logout",
    },
    materialProvider: {
      uploadFailed: "Upload failed, please try again",
      title: "Material Provider Dashboard",
      howItWorks: "How Material Provider Works",
      introTitle: "Material Provider Registration Form",
      introDesc: "This form collects identity verification, rights confirmation, and contact information for users who wish to provide materials on FansFans. Submitted information is used for review purposes only.",
      personalInfoSection: "Personal Information",
      personalInfoNote: "Please enter the same information as your submitted identity document.",
      fullName: "Full Name",
      fullNamePlaceholder: "Taro Yamada",
      lastName: "Last Name",
      firstName: "First Name",
      lastNamePlaceholder: "Last Name",
      firstNamePlaceholder: "First Name",
      lastNameKanaPlaceholder: "Yamada",
      firstNameKanaPlaceholder: "Taro",
      fullNameKana: "Full Name (Katakana)",
      fullNameKanaPlaceholder: "Yamada Taro",
      postalCode: "Postal Code",
      postalCodePlaceholder: "Please enter postal code",
      lookup: "Address Lookup",
      prefecture: "Prefecture",
      selectPlaceholder: "Please Select",
      prefectures: [
        "Hokkaido", "Aomori", "Iwate", "Miyagi", "Akita", "Yamagata", "Fukushima",
        "Ibaraki", "Tochigi", "Gunma", "Saitama", "Chiba", "Tokyo", "Kanagawa",
        "Niigata", "Toyama", "Ishikawa", "Fukui", "Yamanashi", "Nagano",
        "Gifu", "Shizuoka", "Aichi", "Mie",
        "Shiga", "Kyoto", "Osaka", "Hyogo", "Nara", "Wakayama",
        "Tottori", "Shimane", "Okayama", "Hiroshima", "Yamaguchi",
        "Tokushima", "Kagawa", "Ehime", "Kochi",
        "Fukuoka", "Saga", "Nagasaki", "Kumamoto", "Oita", "Miyazaki", "Kagoshima", "Okinawa"
      ],
      addressLine1: "City / Street",
      addressLine1Placeholder: "1-1-1 Shibuya, Shibuya-ku",
      addressLine2: "Building / Room Number",
      addressLine2Placeholder: "XX Building 301",
      contactEmail: "Contact Email",
      contactEmailPlaceholder: `example{'@'}mail{'.'}com`,
      contactEmailHint: "Used for review result notifications, missing document requests, and additional document requests.",
      idDocumentSection: "Identity Document",
      idDocumentReqTitle: "Acceptance Requirements",
      idDocReq1: "Must be within validity period",
      idDocReq2: "Must show name, date of birth, and facial photo",
      idDocReq3: "All necessary information including all four corners must be clearly visible",
      idDocReq4: "No blurring, reflection, overexposure, or shooting in dark places that affect recognition",
      idDocReq5: "No alterations, obscurations, or image edits",
      idDocReq6: "No damage, dirt, or other issues that affect identity verification",
      idDocumentType: "Identity Document Type",
      idTypeLicense: "Driver's License",
      idTypePassport: "Passport",
      idTypeMynumber: "My Number Card",
      licenseFront: "Driver's License (Front)",
      licenseBack: "Driver's License (Back)",
      passportFront: "Passport (Photo Page)",
      passportBack: "Passport (Address Page)",
      mynumberFront: "My Number Card (Front)",
      uploadClick: "Click to Upload",
      uploadPdf: "Click to Upload File",
      uploadHint: "JPG / JPEG / PNG / WEBP (Max 10MB)",
      uploadHintImage: "JPG / JPEG / PNG / WEBP (Max 10MB)",
      errorFileSize: "File size exceeded (Max {max})",
      errorFileType: "Unsupported file format (only {types})",
      errorListTitle: "Please confirm the following items",
      errorRequired: "Please enter {field}",
      errorSelectCountryFirst: "Please select a country first",
      cityTown: "City/Town",
      cityTownPlaceholder: "Enter city/town",
      stateProvinceCounty: "State/Province/County",
      stateProvinceCountyPlaceholder: "Enter state/province/county",
      streetAddress: "Street Address (including house number, street name; optional floor/unit)",
      streetAddressPlaceholder: "Enter street address",
      backConfirmTitle: "Exit",
      backConfirmText: "Are you sure you want to exit the current editing screen? All changes made during this edit will not be saved.",
      backConfirmCancel: "Cancel",
      backConfirmOk: "Exit",
      errorEmailFormat: "Incorrect email format",
      errorSendCodeFirst: "Please send the email verification code",
      errorPostalFormat: "Postal code cannot contain Chinese characters, please use letters, numbers, or symbols",
      errorPostalJpFormat: "Please enter a valid zip code (e.g. 123-4567)",
      errorKatakana: "Please use katakana for {field}",
      errorInvoiceFormat: "Invoice registration number must start with T followed by 13 digits (e.g. T1234567890123)",
      errorAgreements: "Please check all agreement items",
      errorModalOk: "Confirm and Edit",
      currentStatus: "Current Status",
      status: {
        not_applied: "Not Applied",
        reviewing: "Under Review",
        verified: "Identity Verified",
        rejected: "Insufficient Documents",
      },
      statusDesc: {
        not_applied: "Please submit an application using the form below.",
        reviewing: "Under review, usually takes 5-7 business days.",
        verified: "Identity verification complete. You can register materials and manage revenue.",
        rejected: "There was an issue with your submitted documents. Please confirm and resubmit.",
      },
      rejectionTitle: "Insufficient Documents Notice",
      rejectionDesc: "Please resubmit the following items:",
      rejectedField: {
        personal_info: "Personal Information",
        id_document: "Identity Document",
        self_photo: "Self Photo",
        rights: "Rights Ownership",
        organization: "Organization Information",
      },
      resubmit: "Resubmit",
      resubmitting: "Resubmitting...",
      reviewingTitle: "Under Review",
      reviewingDesc: "Thank you for your submission. Identity document review usually takes 5-7 business days. We will notify you of the review result by email.",
      revenueWithdrawable: "Withdrawable Revenue",
      revenueFrozen: "Frozen Period Revenue",
      withdrawBtn: "Request Withdrawal",
      withdrawComingSoon: "Withdrawal function coming soon",
      materialsListTitle: "Registered Materials",
      addMaterial: "Register Material",
      uploadComingSoon: "Material registration function coming soon",
      materialStatus: {
        approved: "Registered",
        reviewing: "Under Review",
        rejected: "Rejected",
      },
      registeredAt: "Registration Date",
      usageCount: "Usage Count",
      detailBtn: "Details",
      mynumberWarning: "Please submit only the front of your My Number Card. Images where the My Number can be identified cannot be accepted.",
      selfPhotoSection: "Self Photo",
      selfPhotoReqTitle: "Acceptance Requirements",
      selfPhotoReq1: "Applicant's face and upper body must be clearly visible",
      selfPhotoReq2: "Must be facing forward with face clearly visible",
      selfPhotoReq3: "No hats, masks, sunglasses, or other items covering the face",
      selfPhotoReq4: "No image processing, filters, or beauty filters",
      selfPhotoReq5: "No blurriness, over-darkness, backlighting, or other issues affecting identity verification",
      selfPhotoReq6: "No third parties other than the applicant in the photo",
      selfPhotoReq7: "Must be a recent photo that can be compared with the identity document photo",
      selfPhoto: "Self Photo",
      rightsSection: "Rights Ownership of Materials to Be Provided",
      rightsHolderType: "Rights Holder",
      rightsHolderSelf: "Myself",
      rightsHolderOrg: "Organization Other Than Myself",
      orgSection: "Organization Information",
      orgType: "Organization Type",
      orgTypeCorp: "Corporation",
      orgTypeSole: "Sole Proprietorship",
      orgName: "Corporation Name / Shop Name",
      orgNamePlaceholder: "XX Corporation / XX Shop",
      orgPostalCode: "Organization Location - Postal Code",
      orgPrefecture: "Organization Location - Prefecture",
      orgAddressLine1: "Organization Location - City / Street",
      orgAddressLine2: "Organization Location - Building / Room Number",
      corporateRegistry: "Corporate Registry",
      corporateRegistryHint: "Within 6 months of issue (PDF or image)",
      soleProp: "Business Start Notification",
      invoiceRegistered: "Invoice Registration Status",
      invoiceYes: "Registered",
      invoiceNo: "Not Registered",
      invoiceNumber: "Invoice Registration Number",
      agreementSection: "Agreements",
      agreeTruthfulness: "I confirm that all submitted information and documents are true, accurate, and up to date.",
      agreeAdditionalDocs: "I agree to submit additional documents if requested by the operator.",
      agreeRights: "I confirm that I have the necessary copyrights and all other rights to the materials to be provided, or have legally obtained usage permission.",
      agreeTerms: "I agree to the User Agreement and Guidelines.",
      agreeTermsAnd: "and",
      agreeTermsSuffix: ".",
      termsOfService: "User Agreement",
      materialProviderTerms: "Material Provider Agreement",
      aboutMaterial: "What is Material Provider?",
      submit: "Submit Application",
      submitting: "Submitting...",
      submitHint: "Please fill in all required fields and check all agreement items.",
      submitSuccess: "Application received. We will notify you of the review result by email.",
      submitError: "Submission failed. Please try again later.",
      searchCountryPlaceholder: "Search country...",
      noCountryFound: "No country found",
      registeredInfoTitle: "Registered Information",
      registeredInfoDesc: "You can update information using the \"Edit\" button to the right of each item. Submitting a correction will change the status back to Under Review.",
      withdrawMaterial: "Withdraw Material Registration",
    },
    account: {
      title: "Account Management",
      email: "Email",
      google: "Google",
      notBound: "Not bound",
      link: "Link",
      change: "Change",
      unbind: "Unbind",
      changeEmail: "Change Email",
      emailAddress: "Email Address",
      newEmail: "New Email",
      newEmailPlaceholder: "Enter new email address",
      verificationCode: "Verification Code",
      codePlaceholder: "Enter verification code",
      sendCode: "Send A Code",
      confirm: "Confirm",
      unbindConfirm:
        "You can still use our app after unlinking, but you’ll need to log in with another method next time.",
      unbindSuccess: "Unbound successfully",
      tipPrefix: "By signing up, you agree to our ",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      and: " and ",
      success: {
        title: "Account Created Successfully",
        message: "Future earnings will be withdrawn through this account.",
        back: "Return to Subscription Settings"
      },
      failed: {
        title: "Account Creation Failed",
        message: "The link has expired or creation failed. Please return and try again.",
        back: "Return to Subscription Settings"
      }
    },
    inviteRevenue: {
      title: "Earn & Invite",
      inviteText: `Join FansFans, generate videos with one click using AI, and earn money by sharing videos! Register here → [<a href="{link}">{link}</a>], enter invitation code [{code}]. Invite new users and get rewards instantly!`,
      copy: "Copy Invite Link",
      copyText: `Join FansFans, generate videos with one click using AI, and earn money by sharing videos! Register here → [{link}], enter invitation code [{code}]. Invite new users and get rewards instantly!`,
      firstPurchaseStars: "Total Registered & First-Time Recharge (Users)",
      totalRevenue: "Total Invitation Rewards (Computing Power)",
      credits: " Credits",
      rulesTitle: "Promotion Rules:",
      rule: `When others register for FansFans using your invitation code, you will receive a commission reward.<br />
      Commission rule: A successful invitation is counted when the invited user registers and completes their first purchase. You will receive 3% of the first purchase credits for each successful invitation.<br />
      These rules may be updated periodically. The revised rules will be announced on the official website before taking effect.<br />
      Continuing to use the service after the updated rules take effect means you have read, understood, and accepted the revised rules.`,
      copySuccess: "Invitation link copied",
      viewDetails: "View Reward Details"
    },
    messages: {
      title: "Messages",
      tab1: "Subscription Expiring",
      tab2: "Followers",
      tab3: "Subscribers",
      tab4: "Likes Received",
      tab5: "Comments Received",
      tab6: "Mentions",
      subscribeNow: "Subscribe Now",
      expireText: "Your subscription is about to expire",
      expiredText: "Your subscription has expired",
      subscribedText: "subscribed to your content",
      likedText: "Liked your work",
      commentedText: "Commented on yours:",
      repliedText: "Replied to you:",
      replyComment: "Replied to [Comment]:",
      followText: "followed you",
      mentionsText: "Mentioned you",
    },
    personal: {
      title: "Personal Info",
      tip: "To access all features, please complete your profile.",
      username: "Username",
      usernameText: "Enter your username",
      usernameWarning: `{'#'} {'@'} and spaces are not allowed`,
      avatar: "Avatar",
      upload: "Upload",
      confirm: "Confirm",
      nameTip: "Please enter your username",
      idPrefix: "ID",
      sensitive: "Show Sensitive Content",
      sensitiveTip:
        "(Toggle unlocks at 18+. When enabled, the platform permits sensitive content and AI-generated content.)",
      kyc: "Identity Verification",
      kycBtn: "Apply for Verification",
      kycUnverified: "Unverified",
      kycStatus: {
        unverified: "Identity Unverified",
        reviewing: "Under Review",
        verified: "Identity Verified",
        rejected: "Rejected",
      },
      kycInfoTitle: "Registered Identity Information",
      kycInfoTip: "Only email can be modified during review. Other information can be modified if review fails.",
      rejectionReason: "Rejection Reason:",
      editEmail: "Edit Email Only",
      changeEmailTitle: "Change Contact Email",
      edit: "Edit",
      birthdayCannotEdit: "(Once you fill in your birthday, it cannot be modified. Please ensure you fill it in correctly.)",
      codePlaceholder: "Enter verification code",
      idDocumentFront: "ID Document (Front)",
      idDocumentBack: "ID Document (Back)",
      applicantPhoto: "Applicant Photo",
      idDocumentSection: "ID Documents",
      applicantPhotoSection: "Applicant Photo",
      kycButton: "Verify Identity",
      kycFormTitle: "Identity Verification Application Form",
      kycFormDesc: "Identity verification is required before withdrawal. Please fill in the information below.",
      kycSubmit: "Submit Verification",
      kycSubmitSuccess: "Your identity verification application has been received. We will notify you of the review result by email.",
      kycWarning: "No resubmission is allowed during review or after approval. Please verify all information before submitting.",
      step1Label: "Personal Info",
      step2Label: "ID Verification",
      step3Label: "Confirm & Submit",
      step1Title: "Personal Information",
      step1Hint: "Please enter information matching your submitted ID document",
      lastName: "Last Name",
      firstName: "First Name",
      country: "Country or Region",
      countryJP: "Japan",
      addressCity: "City/Street",
      addressCityPlaceholder: "Enter city/street",
      addressBuilding: "Building/Room No.",
      addressBuildingPlaceholder: "Enter building/room number",
      emailCode: "Email Verification Code",
      emailCodePlaceholder: "Please enter verification code",
      sendCode: "Send Code",
      step2Title: "Identity Document",
      step2Hint: "Please select and upload one type of document",
      docRequirements: "Requirements",
      docReq1: "Must be valid",
      docReq2: "Name, date of birth, and facial photo must be clearly visible",
      docReq3: "All necessary information including document corners must be clearly visible",
      docReq4: "No blurriness, glare, overexposure, or dark conditions affecting readability",
      docReq5: "No alterations, obscuration, or editing modifications",
      docReq6: "No damage, dirt, or other conditions affecting identification",
      step2Desc: "Please select and upload one type of document",
      idDocumentType: "Identity Document Type",
      driverLicense: "Driver's License",
      passport: "Passport",
      myNumberCard: "My Number Card",
      idFront: "Driver License (Front)",
      idBack: "Driver License (Back)",
      idLicenseFront: "Driver License (Front)",
      idLicenseBack: "Driver License (Back)",
      idPassportPhoto: "Passport (Photo Page)",
      idPassportAddress: "Passport (Address Page)",
      idMyNumberFront: "My Number Card (Front)",
      myNumberNotice: "Please submit only the front of your My Number Card. Images where the My Number can be identified cannot be accepted.",
      clickUpload: "Click to Upload",
      uploadFormat: "JPG / JPEG / PNG / WEBP (Max 10MB)",
      step3Title: "Self Photo",
      photoRequirements: "Requirements",
      photoReq1: "Applicant's face and upper body must be clearly visible",
      photoReq2: "No hats, masks, or sunglasses that obscure facial features",
      photoReq3: "No blurriness, excessive darkness, or backlighting that affects identity verification",
      photoReq4: "Must be an up-to-date photo for comparison with ID documents",
      photoReq5: "Must be front-facing with entire face clearly visible",
      photoReq6: "No image processing, filters, or beauty edits",
      photoReq7: "No third parties in the photo",
      agreementTitle: "Agreements",
      agree1: "I confirm that all submitted information and documents are true, accurate, and up-to-date.",
      agree2: "I agree that I may be required to submit additional materials if deemed necessary by the operator.",
      agree3: "Terms of Service",
      agree3Suffix: " (I agree)",
      prevStep: "Previous",
      nextStep: "Next",
      submit: "Submit Identity Verification",
      errorEmailRequired: "Please enter your email address first",
      codeSent: "Verification code sent",
      errorAgreements: "Please confirm and agree to all terms",
      errorFillAllFields: "Please fill in all required fields or correct errors",
      agreeTermsOnlySuffix: " (I agree)",
      registeredInfoTitle: "Registered Identity Information",
      registeredInfoDesc: "You can update each item using the \"Edit\" button on the right. Submitting a correction will change the status back to Under Review.",
      editField: "Edit",
      save: "Save",
      cancel: "Cancel",
      correctionSubmitted: "Your correction request has been received. Status has been changed to Under Review.",
      idDocFront: "Document (Front)",
      idDocBack: "Document (Back)",
      chooseFile: "Choose File",
      replaceFile: "Choose Another File",
      correctionConfirmTitle: "About Correcting Identity Information",
      correctionConfirmBody: "Correcting your identity information requires re-review by our team. Please note that you will be unable to withdraw earnings during the review period.",
      correctionConfirmOk: "Submit Correction",
    },
    profile: {
      title: "Community Settings",
      edit: "Edit",
      bio: "Bio",
      headerImage: "Header Image",
      defaultBio: "Welcome to my homepage~",
      sizeText: "Size: Max 10MB • Format: jpg, png, webp • Resolution: 1440×280",
      save: "Save",
    },
    privacy: {
      title: "Privacy Settings",
      subscribe: "Follow List Visible Only to Me",
      followers: "Followers List Visible Only to Me",
      anonymous_follow: "Anonymous Follow",
      anonymous_subscribe: "Anonymous Subscription",
      anonymous_comments: "Anonymous Comments",
      save: "Save",
    },
    subscription: {
      title: "Subscription Plan Settings",
      edit: "Edit",
      tip: "A 5% platform fee (including the amount equivalent to consumption tax) will be deducted from fan club revenue based on the set price, so the amount actually received is, in principle, 95% of the set price.",
      priceLabel: "Monthly Price",
      priceLimit: "(Note:Price can only be changed once per day)",
      modalSubtitle: "Subscribers can view all paid works on this account",
      priceChangeLimit: "Price can only be changed once per day. You have already made changes today. Please try again tomorrow.",
      perMonth: "/ month",
      benefitsLabel: "Benefits Description",
      benefitsText: "Subscribers can view all paid content during the subscription period.",
      disabled: "Subscription Function Disabled",
      cancel: "Cancel Subscription",
      accountTitle: "Payment Account:",
      accountContent: "(Will be used as withdrawal account after enabling subscription)",
      createAccount: "Create",
      accountCreated: "Created",
      accountFailed: "Verification Failed",
      paymentAccountTitle: "Payment Accounts",
      tokenAccount: "Token Payment Account",
      cashAccount: "Cash Payment Account",
      accountTip: "(There are two types of payment accounts: Token and Cash. Fans can only pay using an account that has been enabled, and creators can withdraw through the corresponding method.<br/>Token payment is enabled by default. Cash payment requires manual creation and approval.)",
      viewAccount: "View Account",
      changeAccount: "View Account",
      priceRulesTitle: "Price Settings Instructions",
      priceRules: "1. Price can only be changed once per day. Please confirm the information before clicking confirm.<br>2. The first price setting takes effect immediately. Subsequent price changes take effect 30 days after confirmation.<br>3. Closing or opening subscription is considered a price change.<br>4. Only modifying the benefits description does not occupy the price change quota.",
      active: "Active",
      pending: "Pending",
      pendingDesc: "Will take effect in 30 days",
      setting: "Settings",
      changePrice: "Change Price",
      kycRequiredTitle: "Identity Verification",
      kycRequiredMessage: "Please complete identity verification before setting up subscription.",
      goKyc: "Verify Now",
      kycReviewingTitle: "Under Review",
      kycReviewingMessage: "Subscription settings cannot be made until verification is approved.<br>Please wait for review, which takes up to 7 business days.",
      viewKycInfo: "View Review Info",
      accountRequiredMessage: "Please create a payment account before setting up subscription.",
      accountFailedMessage: "Payment account verification failed. Please modify your certification information and resubmit for review.",
      goModify: "Modify",
      selectCountryTitle: "Select Your Region",
      searchCountry: "Search country...",
      noCountryFound: "No country found",
    },
    myFollowsSubs: {
      title: "My Follows and Subscriptions",
      tabFollows: "My Follows",
      tabSubs: "My Subscriptions",
      unfollow: "Unfollow",
      following: "Following",
      autoRenewOn: "Auto-Renewal",
      autoRenewOff: "Turn Off Auto-Renewal",
      validDate: "Valid: {start}~{end}",
    },
    paymentHistory: {
      title: "Payment History",
      processing: "Subscribing",
      orderHistory: "Order History",
      subscribe: "Subscribe",
      aiToolRecharge: "AI Tool Recharge",
      tabSubscribe: "Creator Subscription",
      tabRecharge: "AI Tool Subscription",
      tabTopUp: "AI Tool Top-Up Pack",
      issueInvoice: "Issue Invoice",
      viewInvoice: "View Invoice",
      downloadInvoice: "Download Invoice",
      modalTitle: "Please confirm your email address",
      modalTip: "This receipt's email can't be changed after use. Please check your input.",
      emailLabel: "Email Address",
      emailPlaceholder: "Enter email address",
      subscriptionType: "My Monthly Subscription",
      invoiceSuccess: "Invoice issued successfully",
      emailRequired: "Please enter your email address",
      valid: "Valid:",
      id: "ID:",
      month: "/Month",
      quantity: "1",
      viewAll: "View All Payment History",
      infoTooltip: "Visit here to open receipt",
    },
    withdraw: {
      title: "Withdraw",
      total: "Total Withdrawable:",
      method: "Select Withdrawal Method",
      agree: "Agree",
      terms: "Payment Terms",
      btn: "Withdraw",
    },
    interactive: {
      title: "Interactive Data",
      fansTotal: "Fans Total",
      likesTotal: "Total Likes",
      commentsTotal: "Total Comments",
      tabFan: "Fan Data",
      tabWork: "Work Data",
      overall: "Overall Data",
      individual: "Individual Work Data",
      download: "Download CSV",
      csvFileName: "interactive-data",
      startDate: "Start Date",
      endDate: "End Date",
      selectDateRange: "Select Date Range",
      cancel: "Cancel",
      apply: "Apply",
      selectBothDates: "Please select both start and end dates",
      maxThreeMonths: "Date range cannot exceed 3 months",
      maxOneYear: "Date range cannot exceed 1 year",
      date: "Date",
      dailyLikes: "Daily Total Likes",
      dailyComments: "Daily Total Comments",
      workTitle: "Work Title",
      followerChange: "Follower change",
      totalFollowers: "Total followers",
      noData: "No data available",
      downloadFailed: "Download failed",
      csvHeaders: {
        date: "Date",
        change: "Follower Change",
        total: "Total Followers",
        likes: "Likes",
        comments: "Comments",
        title: "Work Title"
      },

    },
    revenue: {
      yen: "JPY",
      total: "Total Revenue",
      withdrawn: "Frozen Cash Earnings",
      pending: "Withdrawable Token Earnings",
      cashPending: "Withdrawable Earnings",
      withdraw: "Token Withdrawal",
      withdrawRecord: "Token Withdrawal Record",
      tokenWithdrawDetail: "Token Withdrawal Details",
      recordStatus: "Status",
      recordApplyTime: "Apply Time",
      recordSuccessTime: "Success Time",
      recordWallet: "Wallet Address",
      recordAmount: "Applied Amount",
      recordRealAmount: "Received",
      deductFee: "(Fee deducted)",
      withdrawPending: "Pending",
      withdrawSuccess: "Withdrawn",
      cashWithdrawRecord: "Cash Withdrawal Record",
      cashWithdraw: "Cash Withdrawal",
      tokenWithdrawing: "Withdrawal Pending",
      cashWithdrawing: "Withdrawal Processing",
      tabDetail: "Revenue Detail",
      time: "Time",
      period: "Subscription Period",
      revenue: "Revenue",
      modalTitle: "Withdraw all pending earnings",
      confirm: "Confirm Withdrawal",
      confirmWithdraw: "Confirm Withdraw",
      agreeTerms: "Agree to Payment Terms",
      agreePrefix: "Agree to the",
      terms: "Terms of Service",
      totalWithdrawable: "Total Withdrawable Amount",
      withdrawTip: "No violations of the",
      communityRule: "Community Guidelines",
      withdrawTipEnd: " during platform use, then withdrawal is allowed.",
      tokenWithdrawTip: "Withdrawal can be requested when withdrawable token earnings reach 2 USDT.\nTokens will be sent to the designated wallet address within 30 days after application",
      withdrawMinTip: "Withdrawable amount must be at least 2 USDT to request withdrawal",
      cashWithdrawTip: "Cash withdrawal is processed automatically. After the 7-day cash freeze period, funds will be automatically transferred to the linked credit card",
      withdrawAmount: "Withdrawal Amount",
      reserveFee: "({fee} USDT reserved in account as withdrawal fee deposit)",
      feeNote: "1% deducted as withdrawal fee (minimum 1 USDT), actual received {actual} USDT",
      selectWallet: "Select Payment Wallet",
      noWalletRegister: "No wallet? How to register?",
      confirmApply: "Confirm Application",
      withdrawSuccessTitle: "Withdrawal Application Submitted Successfully!",
      withdrawSuccessDesc: "Tokens will be automatically sent to the designated wallet address within 30 days",
      backToRevenue: "Back to Revenue",
      noProfit: "There is no withdrawable income temporarily.",
      kycRequiredMessage: "Please complete identity verification before setting up withdrawal.",
      kycReviewingMessage: "Withdrawal cannot be made until verification is approved.<br>Please wait for review, which takes up to 7 business days.",
      noData: "No data available",
      csvFileName: "revenue-data",
      csvHeaders: {
        time: "Time",
        period: "Subscription Period",
        revenue: "Revenue",
        withdraw: "Withdrawal Amount"
      },
    },
  },
  pagination: {
    prev: "Previous",
    next: "Next",
    page: "Page",
    go: "Go",
  },
  search: {
    placeholder: "search by keywords",
    resultsFor: "Search results for ",
    posts: "Posts",
    users: "Users",
    all: "All",
    video: "Video",
    image: "Image",
    article: "Article",
    likes: "likes",
    noResults: "No results found",
    loading: "Loading...",
    loadingMore: "Loading more...",
    follow: "Follow",
    following: "Following",
    followed: "Followed",
    unfollow: "Unfollow",
    followFailed: "Failed to follow user",
    enterKeyword: "Please enter a keyword to search",
    searchFailed: "Search failed, please try again",
  },
  register: {
    step1: "Step1",
    step2: "Step2",
    emailLabel: "Email Address",
    email: "Enter your email address",
    passwordLabel: "Password: 8–20 characters, must contain both letters and numbers; symbols allowed, spaces are not allowed",
    password: 'Enter your passwords',
    passwordError: "Password: 8–20 characters, must contain both letters and numbers; symbols allowed, spaces are not allowed",
    codeLabel: "Verification Code",
    code: "Enter verification code",
    send: "Send A Code",
    resend: "Resend",
    sendTip: `I didn't receive the verification code. `,
    sendIntro: "Please check your spam folder.",
    spamTip: "Verification code may go to spam.",
    forgetLabel: "Forgot your password? Reset it",
    next: "Next",
    or: "OR",
    google: "With Google",
    hasRegister: "Please check the information you entered. If you already have an account, please try logging in.",
    tipInfo: `By registering for this service, <br />you agree to the `,
    terms: "Terms of Service",
    infix: "and",
    privacy: "Privacy Policy",
    tipEnd: "",
    loginTip: `By logging into this service,<br /> you agree to the `,
    freeComputing: "Sign up for free credits",
    haveAccount: "Already have an account?",
    toLogin: "Log in",
  },
  birthday: {
    title: "Please Enter Your Date of Birth",
    label: "Date of Birth",
    month: "Month",
    day: "Day",
    year: "Year",
    confirm: "Confirm",
    adultLabel: "Are you 18 or older?",
    yes: "Yes",
    no: "No",
  },
  userInfo: {
    title: "Please Enter Your User Info",
    username: "Username",
    usernamePlaceholder: "Username",
    avatar: "Avatar",
    upload: "Upload",
    confirm: "Confirm",
    skip: "Skip",
  },
  noData: "No content available at the moment",
  noNews: "There is no news at present.",
  success: "Successful",
  wait: "Please wait...",
  upload: "Uploading...",
  report: {
    title: "Report",
    reason: "Report Reason",
    description: "Report Description",
    evidence: "Image Evidence",
    placeholder: "Please describe the problem...",
    cancel: "Cancel",
    submit: "Submit",
    next: "Next",
    success: "Report submitted successfully",
    failed: "Failed to submit report",
    uploadLimit: "Max 3 images",
    reasons: {
      porn: "Pornographic & Obscene",
      political: "Politically Sensitive",
      scam: "Scam Information",
      racist: "Racist Content",
      traffic: "Off-Platform Traffic Diversion",
      illegal: "Illegal & Rule-Breaking",
      spam: "Spam/Unqualified Ads",
      unfriendly: "Unfriendly & Provocative",
      other: "Other",
      // User specific
      fake: "Fake Sales",
      attack: "Abusive Attack",
      black: "Black/Grey Market Account",
      minor: "Involving Minors",
      impersonation: "Impersonation",
      violence: "Cyber Violence",
      // Comment specific
      suicide: "Suspected Self-harm/Suicide",
      irrelevant: "Content Irrelevant",
      // Detail specific
      publicOrder: "Violation of Public Order",
      danger: "Endangering Personal Safety",
      clickbait: "Clickbait",
      uncomfortable: "Causing Discomfort",
      induce: "Inducing Likes/Follows",
      plagiarism: "Plagiarism/Reprinting",
      copyright: "Copyright Infringement",
      notInList: "Not in the list above",
    },
    userTitle: "Report User",
    commentTitle: "Report Comment",
    workTitle: "Report Work",
  },
  myProjects: {
    title: "My Projects",
    sub: "Manage all the works you've created in one place",
    tabs: {
      novel: "Novel",
      manhua: "Comic",
      manju: "Drama",
      photo: "Image",
      video: "Video",
    },
    status: {
      unpublished: "Unpublished",
      released: "Released",
    },
    buttons: {
      publish: "Publish",
      edit: "Edit",
    },
    labels: {
      projectCover: "Project Cover",
      play: "Play",
    },
    menu: {
      rename: "Rename",
      delete: "Delete"
    },
    renameModal: {
      title: "Rename",
      workTitle: "Work Title",
      enterNewTitle: "Enter new title",
      cancel: "Cancel",
      confirm: "Confirm"
    },
    confirm: {
      delete: "Are you sure you want to delete this project?"
    }
  },
  characterLibrary: {
    title: "Character Library",
    sub: "Call the characters you've made into the spotlight anytime.",
    createNew: "Create a new character",
    prevPage: "Previous",
    nextPage: "Next",
    of: "of",
    castBtn: "Cast Them",
    applyToComic: "Apply to Comic",
    applyToDrama: "Apply to Drama",
    loading: "Loading...",
    retry: "Retry",
    error: {
      loadFailed: "Failed to load characters. Please try again."
    },
    emptyState: {
      title: "No Characters Yet",
      description: "Create your first character to get started"
    }
  },
  home: {
    // Banner 推广位文案（占位，替换成正式文案即可）。sub 走 v-html，支持 <br> 换行和 <em> 强调色
    promoBanner: {
      title: "Want realistic <em>18+</em> videos with her face?",
      sub: "Upload any photo on <em>FansFans AI</em> and get 18+ videos in minutes.",
    },
    popularCreator: "Popular Creators",
    feedTitle: "Fresh from everyone",
    feedSub: "Check out just-posted works",
    eventModal: {
      heading: "Event news!!",
      badge: "Limited time",
      title: "Fan creation event is on now!!",
      body: "Join now for generous rewards! Log in daily during the event for extra gifts. Come create your work!",
      detail: "Learn more",
      later: "Maybe later",
      dontShow: "Don't show this again",
    },
    guide: {
      label: "FansFans GUIDE",
      step1Title: "Welcome to FansFans!",
      step1Body: "A creative platform for making manga, novels, and animation—we'll show you how in 30 seconds!",
      step2Title: "First, type one line",
      step2Body: "Just enter the story you want to create and tap Generate. You can also choose a mode: novel, comic, drama, image, or video.",
      step3Title: "Recommended creators",
      step3Body: "Check out fast-rising creators and their latest works right here.",
      step4Title: "Popular works",
      step4Body: "See trending works at a glance on the ranking.",
      step5Title: "Trending works",
      step5Body: "Browse published trending works.",
      step6Title: "Let's get started!",
      step6Body: "Write a single line and share your story with the world!",
      skip: "Skip",
      back: "Back",
      next: "Next",
      start: "Get started",
    },
    popularCreatorSub: "Creators on the rise!",
    popularBook: "Popular Works",
    popularBookSub: "The hottest talk of the moment!",
    fansLabel: "Fans",
    worksLabel: "Works",
    followBtn: "Follow",
    followingBtn: "Following",
    seeMore: "See more",
    viewAll: "View all",
    latestWork: "Latest",
    published: "Published",
    readMore: "＼ Read more new works! ／",
    viewList: "List",
    viewRing: "Ring",
    hero: {
      title: "Train Your Girl, In Your Words",
      sub: "Just type the world you dreamed up. A full episode's storyboard in seconds."
    },
    howto: "How it works",
    pauseAnim: "Pause/play background animation",
    mode: {
      normal: "Normal Mode",
      unlimited: "NSFW",
      switched: {
        normal: "Switched to Normal Mode",
        unlimited: "Switched to NSFW Mode"
      }
    },
    video: "Video",
    audio: "Audio",
    novel: {
      placeholder: "Please enter novel outline..."
    },
    totalWords: "Total Words",
    insertImage: "Illustration",
    insertImageNone: "None",
    insertImage4: "4 Images",
    unlimitedMode: {
      title: "Enable NSFW Mode?",
      description: "NSFW Mode is restricted to users aged 18+. Results may vary and are not guaranteed to match your expectations. Credits are non-refundable once generation begins. Please proceed at your own discretion.",
      cancel: "Cancel",
      confirm: "Confirm"
    },
    underageNoBirthday: {
      title: "Are you 18 or older?",
      description: "Only users aged 18 and above can enable NSFW mode",
      yes: "Yes",
      no: "No",
      cancel: "Cancel",
      confirm: "Confirm"
    },
    underage: {
      description: "Only users aged 18 and above can enable NSFW mode",
      ok: "I know"
    },
    sensitiveContent: "Allow sensitive content",
    sensitiveContentAdultConfirm: {
      title: "Sensitive content, only visible to users aged 18 and above.",
      description: "Only users aged 18 and above can enable sensitive content display",
      yes: "Yes",
      no: "No",
      cancel: "Cancel",
      confirm: "I confirm I am 18+, enable browsing"
    },
    sensitiveContentUnderage: {
      description: "Only users aged 18 and above can enable sensitive content display",
      ok: "I know"
    },
    sensitiveContentConfirm: {
      title: "Allow sensitive?",
      description: "After users aged 18+ enable the switch<br />sensitive content will be visible in recommended lists and user communities.",
      cancel: "Cancel",
      confirm: "Confirm",
      dontAsk: "Don't ask again"
    },
    tab: {
      text: "Text",
      file: "File",
      suggested: "For You",
      following: "Follow",
      subscriptions: "Subscribed",
      content: "Post",
      user: "User"
    },
    user: {
      fans: "{count} Fans",
      follow: "Follow",
      following: "Following",
      unfollow: "Unfollow",
      followSuccess: "Followed successfully",
      unfollowSuccess: "Unfollowed successfully"
    },
    input: {
      placeholder: "Please enter your plot to generate a short video. e.g.: A transfer student arrives at a high school in another world and discovers all his classmates have various superpowers.",
      placeholderNovel: "One line in. A whole novel out. e.g. I inherited my grandmother's house, her cat, and apparently—her enemies.",
      placeholderComic: "Please enter your creative description to generate a comic.",
      placeholderDrama: "One line in. A whole motion comic out. e.g. \"Run.\" My dog had never spoken before. I ran.",
      placeholderPhoto: "One line in. A photo out. e.g. A cat napping on a stone lantern, in the quiet of a misty morning street.",
      placeholderVideo: "One line in. A world unfolds. e.g. They share one umbrella under the cherry blossoms, rain falling soft between them.",
      placeholderMakeSimilar: "Replace characters or modify the plot to make a similar video",
      placeholderMakeSequel: "Describe what happens next",
      placeholderMakeVideo: "Using Image 1 as reference, describe the video you want",
      placeholderMakeSimilarVideo: "Upload a reference image and tell me which character in Video 1 to replace with Image 1"
    },
    img: 'Image',
    unreferencedFiles: {
      title: 'Notice',
      description: `{files} not referenced in the prompt and will not take effect. Add {'@'}reference?`,
      descriptionPrefix: '',
      descriptionSuffix: ` not referenced in the prompt and will not take effect. Add {'@'}reference?`,
      imageLabel: 'Reference Image ',
      videoLabel: 'Reference Video ',
      audioLabel: 'Reference Audio ',
      characterLabel: 'Reference Character ',
      skip: 'Generate Without Reference',
      goBack: 'Go Back to Add Reference'
    },
    imageSizeExceed: 'Image size cannot exceed 10MB',
    option: {
      character: "Character",
      reference: "Reference",
      script: "Script",
      style: "Style",
      settings: "Settings",
      optimizePrompt: "Optimize Prompt",
      originalPrompt: "Original Prompt"
    },
    photoSettings: {
      quality: "Quality",
      ratio: "Ratio"
    },
    file: {
      placeholder: "Click or drag files to upload",
      uploaded: "File uploaded successfully"
    },
    event: {
      title: "Fan-Made Creation Event Launched",
      join: "Join Now"
    },
    characterSelect: {
      title: "Select Character",
      edit: "Edit",
      delete: "Delete",
      new: "New Character",
      cancel: "Cancel",
      confirm: "Confirm",
      limit: 'You can select a maximum of 7 characters',
      noCharacters: "No characters available",
      officialCharacters: "Official Characters",
      myCharacters: "My Characters",
      alreadySelected: "Character already selected"
    },
    character: {
      selected: "Character selected",
      deleted: "Character deleted"
    },
    styleSelect: {
      title: "Style",
      loading: "Loading styles...",
      cancel: "Cancel",
      confirm: "Confirm",
      empty: "No styles available",
      error: {
        loadFailed: "Failed to load styles. Please try again."
      }
    },
    styleCategory: {
      all: "All",
      anime: "Anime",
      realistic: "Photorealistic",
      cartoon: "Cartoon",
      fantasy: "Fantasy"
    },
    style: {
      selected: "Style selected"
    },
    filter: {
      trending: "Trending",
      latest: "Latest"
    },
    chapter: "Ch.",
    chapterSuffix: "",
    chapterFormat: "Ch.{chapter}",
    episode: "Ep.",
    episodeSuffix: "",
    episodeFormat: "Ep.{episode}",
    totalChapterFormat: "{chapter} chapters",
    totalEpisodeFormat: "{episode} episodes",
    statusFinished: "Completed",
    updateTime: {
      hoursAgo: "Updated {hours} hours ago",
      daysAgo: "Updated {days} days ago",
      monthsAgo: "Updated {months} months ago",
      yearsAgo: "Updated {years} years ago",
      justNow: "Just updated"
    },
    search: {
      placeholder: "Search works or users"
    },
    content: {
      title: "AI Generated Content",
      description: "This is an AI generated content example"
    },
    author: {
      name: "Creator"
    },
    error: {
      emptyInput: "Please enter your plot",
      maxItemsReached: "You can upload a maximum of {max} characters and reference images",
      videoAudioDurationLimit: "Total video/audio duration cannot exceed 14 seconds",
      videoDurationTooShort: "Video duration cannot be less than {min} seconds",
      videoDurationTooLong: "Video duration cannot exceed {max} seconds",
      videoLoadFailed: "Failed to load video",
      imageRatioLimit: "Image aspect ratio must be between {min} and {max}",
      imageDimensionLimit: "Image width and height must be between {min} and {max} pixels",
      imageAreaLimit: "Image pixel count must be between 196 and 36 million (width × height up to 6000×6000)",
      imageTotalPixelsLimit: "Image total pixels must be between 196 and 36 million",
      videoRatioLimit: "Video aspect ratio must be between 0.4 and 2.5",
      videoDimensionLimit: "Video width and height must be between 300 and 6000 pixels",
      videoAreaLimit: "Video total pixels must be between 407,696 and 8,295,044 (614×664 ~ 3326×2494)",
      maxVideoClips: "You can add at most {max} reference videos",
      maxAudioClips: "You can add at most {max} reference audio files",
      videoDurationLimit: "Total video duration cannot exceed {max} seconds",
      maxPhotoReached: "Maximum {max} photos allowed",
      maxItemReached: "Up to {max} characters and reference images in total",
      maxPhotoSize: "Image size exceeds limit, maximum supported is {max}MB",
      invalidPhotoFormat: "Unsupported image format. Please upload JPG, PNG, or WEBP format images",
      invalidVideoFormat: "Unsupported video format. Please upload MP4 or MOV videos",
      invalidAudioFormat: "Unsupported audio format. Please upload MP3 or WAV audio",
      corruptedImage: "The image file is corrupted and cannot be recognized. Please reselect or save it again before uploading",
      onlyOneImage: "Only one image can be selected",
      maxVideoSize: "Single video size cannot exceed {max}MB",
      maxAudioSize: "Single audio size cannot exceed {max}MB",
      maxVideoCount: "Maximum {max} videos allowed",
      maxAudioCount: "Maximum {max} audios allowed",
      audioDurationTooShort: "Audio duration cannot be less than {min} seconds",
      audioDurationTooLong: "Single audio duration cannot exceed {max} seconds",
      audioTotalDurationLimit: "Total audio duration cannot exceed {max} seconds",
      videoUploadedDuration: "Single video duration should be {min}~{max}s",
      audioUploadedDuration: "Single audio duration should be {min}~{max}s",
      startFrameRequired: "Please upload the start frame image",
      videoExtendDurationLimit: "Uploaded video should be between 2-30s",
      videoModifyDurationLimit: "Uploaded video should be between 4-30s",
      videoModifyRequired: "Please upload a reference video",
      videoExtendDurationExceed: "Generation duration should be greater than the video length to be extended",
      videoDurationSumExceed: "The total duration of generated video and reference video cannot exceed 30s",
      unlimitedModeRestricted: "Due to age or region restrictions, unlimited mode content generation is not supported",
      unlimitedNoAudio: "Audio upload is not supported in unlimited mode",
      maxInputLimit: "Maximum input limit of {max} characters reached",
      generateFailed: "Generation failed. Please try again later",
      makeVideoImageInvalid: "The image format does not meet video generation requirements. Please try another image."
    },
    generate: {
      started: "Video generation started",
      completed: "Video generation completed"
    },
    loading: "Loading...",
    noMore: "More hot clips are coming ...",
    emptyContent: "More hot clips are coming ...",
    loadMore: "Load More",
     retry: "Retry",
     makeSimilar: "Remix",
     makeSimilarVideo: "Remix",
     makeSimilarChinaNotSupported: "This region does not support generating NSFW content",
     makeSequel: "Make the next episode",
     makeSequelPrompt: "Extend video 1 based on the description: ",
     makeSequelSubscribeTitle: "This work is only available to subscribed users for creation",
     makeSequelSubscribeGo: "Get Creation Access",
     makeVideo: "Make Video",
     // 做同款 / 做续集 / 图片做视频：输入框上方那行来源标签
     makeSourceTip: {
       makeSame: "{type} · Remix",
       toVideo: "{type} · Make video",
       videoModify: "Tell me what to replace",
       videoSequel: "What happens next in the story?",
     },
     modeSwitch: {
       // 切模型版本：多模态 / 视频编辑 / 视频续写，会连引用标签一起删
       fileNotSupported: "Some reference files do not meet the requirements of the model version you are switching to. Those files and their references will be deleted after switching. Switch anyway?",
       // 切模型版本：首尾帧，只有图片
       imageNotSupported: "Some images do not meet the requirements of the model version you are switching to. Those images will be deleted after switching. Switch anyway?",
       // 切视频模式：参考文件本来就不跨模式带，确认后清掉
       modeChangeFiles: "The reference files you uploaded and their references will be deleted after switching modes. Switch anyway?",
     },
     contentType: {
       all: "All",
       drama: "Drama",
       comic: "Comic",
       novel: "Novel",
       video: "Video",
       article: "Text",
       myFavorites: "My Favorites",
       myWorks: "My Works",
        image: "Image",
        photo: "Image"
      },
    videoSettings: {
      title: "Video Settings",
      language: "Language",
      languages: {
        english: "English",
        japanese: "Japanese",
        chinese: "Chinese"
      },
      aspectRatio: "Aspect Ratio",
      quality: "Quality",
      ratio: "Ratio",
      ratioAuto: "Auto",
      duration: "Duration",
      durationAuto: "Auto",
      cancel: "Cancel",
      confirm: "Confirm",
      confirmed: "Video settings confirmed"
    },
    videoMode: {
      multimodal: "Multimodal Reference",
      startEndFrames: "Start and End Frames",
      videoExtend: "Video Extend",
      videoModify: "Video Modify"
    },
    nsfwVersion: {
      fast: "Fast",
      enhanced: "Plus",
      super: "Super"
    },
    start: "Start",
    end: "End",
    help: {
      title: "Creation Guide",
      item1: "The following descriptions may cause generation to fail, please try to avoid:",
      item2: "1. Content involving pornography, violence, horror, etc.",
      item3: "2. Content involving politics, religion, and other sensitive topics",
      item4: "3. Text or images with sensitive words"
    }
  },
  recordList: {
    publish: "Publish",
    regenerate: "Regenerate",
    edit: "Edit",
    title: "Generate",
    all: "All",
    photo: "Image",
    video: "Video",
    audio: "Audio",
    resolution: "Resolution",
    quality: "Quality",
    ratio: "Ratio",
    duration: "Duration",
    download: "Download",
    share: "Share",
    empty: "No creation history",
    photoGenerate: "Image Generate",
    videoGenerate: "Video Generate",
    delete: "Delete",
    image: "Image",
    generateFailed: "Generation failed. The information you uploaded does not comply with platform rules. Please revise and try again.",
    pollNetworkError: "Network error. Refresh the page to see the latest status",
    generateFailedInsufficientBalance: "Insufficient account balance. Recharge to continue generating.",
    generateFailedModeMismatch: "Incorrect mode selected. Please switch to Video Edit mode and generate again. Failed tasks will not consume computing power.",
    // 生成内容有版权风险：后端 status_message 里带 copyright restrictions
    generateFailedCopyright: "Copyright-restricted material detected. Please replace it with copyright-free material and try again. Failed tasks will not consume computing power.",
    generateFailedSensitive: "The content contains prohibited information. Please revise the material or prompt and try again. Failed tasks will not consume computing power.",
    generateFailedPixelTooSmall: "The uploaded image is too small. Please use a higher-resolution image. Failed tasks will not consume computing power.",
    generateFailedTextTooLong: "The prompt is too long. Please shorten the description. Failed tasks will not consume computing power.",
    generateFailedInputVideoDuration: "The input video length plus the generation length exceeds the 30-second limit. Please shorten it. Failed tasks will not consume computing power.",
    // 上游模型接口故障：后端 status_message 里带 Upstream task
    generateFailedUpstream: "Model generation error. Please tap regenerate. Failed tasks will not consume computing power.",
    // 上游故障的文案也拆成三段：只换前缀，「重试」和后半句复用 generateFailedRetry 那两个 key
    generateFailedUpstreamPrefix: "Model generation error. Please tap ",
    // 视频未知失败的兜底文案
    generateFailedRetry: "Generation failed. Please tap regenerate. Failed tasks will not consume computing power.",
    // 失败文案拆成三段：中间那段是可点的「重试」，点了走重新生成回填
    generateFailedRetryPrefix: "Generation failed. Please tap ",
    generateFailedRetryAction: "regenerate",
    generateFailedRetrySuffix: ". Failed tasks will not consume computing power.",
    deleteConfirm: "Confirm deletion of this batch of generated results?",
    deleteWarning: "Deleted history records cannot be recovered"
  },
  submit: {
    tabs: {
      novel: "Novel",
      manhua: "Comic",
      manju: "Drama",
      photo: "Image",
      video: "Video",
      image: "Comic",
      article: "Novel",
    },
    titleLabel: "Title",
    articleTitleLabel: "Article",
    insertImage: "Insert image",
    selectPublishChapter: "Please select a chapter to publish",
    selectPublishEpisode: "Please select an episode to publish",
    titlePlaceholder: "Enter title here...",
    titleRequired: "Please enter a title",
    uploadDocument: "Upload Document",
    uploadDocumentInfo: `Supported formats: <span>.doc .docx .pdf .txt</span><br />Words: <span>no more than 50000 characters</span><br />Size: <span>no more than 10M</span>`,
    fileTooLarge: "File size cannot exceed 10M",
    invalidFileFormat: "Unsupported file format",
    uploadSuccess: "Upload successful",
    uploadFailed: "Upload failed, please try again",
    loginRequired: "Please log in first",
    sessionExpired: "Your session has expired. Please log in again",
    coverLabel: "Cover Image",
    coverInfo: "Image Format(PNG/JPG/Webp),Image Size(≤ 10MB),Image dimension(4:3)",
    reupload: "Set Cover",
    descriptionLabel: "Description",
    descriptionPlaceholder: "Enter description...",
    fanOnly: "Member-Only Content",
    permission: "Visibility",
    permPublic: "Public",
    permPartial: "Subscribers Only",
    permPaid: "Paid Users Only",
    revenueShare: "80% revenue share",
    priceSetting: "Price settings",
    singlePrice: "Series price",
    memberOnly: "Members only",
    memberOnlyNoBuy: "Members only (no single purchase)",
    dramaPriceSetting: "Pricing for this drama",
    perSeries: "series",
    paidDramaPromptTitle: "You've published {count} paid dramas. Set up subscription pricing?",
    paidDramaPromptDesc: "Subscribers can watch all paid works on this account while their subscription is active.",
    paidDramaPromptHint: "You can change this later in Profile - Subscription Settings",
    noSubscription: "Not now",
    confirmSetting: "Confirm",
    permPrivate: "Self Visible",
    imgtip: "(First image public)",
    articleTip: "(First 1000 words public)",
    publicSettings: "Public Settings",
    subscriptionTip: 'The subscription feature is not activated. Please go to [Personal Center - Subscription Pricing Settings] to set the price before enabling this option',
    category: "Category",
    keywords: "Keywords",
    contentSettings: "Contains sensitive content?",
    yes: "Yes",
    no: "No",
    language: "Language",
    langEn: "English",
    langJp: "Japanese",
    langZh: "Chinese (Simplified)",
    langTc: "Chinese (Traditional)",
    langKo: "Korean",
    langTh: "Thai",
    interactiveSettings: "Interactive Settings",
    allowComments: "Allow Comments",
    allowRepost: "Allow Repost",
    submit: "Publish",
    count: "Count",
    type1: "Comic",
    type2: "Novels",
    type3: "Animation",
    type4: "Merchandise",
    type5: "Cosplay",
    type6: "Illustrations",
    keywordsHelp:
      "Separate multiple keywords with commas (,) (e.g., illustration, original art, original character)",
    disableComments: "Disable Comments",
    video: {
      videoLabel: "Video",
      uploadCta: "Click to upload or drag and drop your video here",
      uploadBtn: "Upload Video",
      specFormat: "Video Format:",
      formatInfo: "MP4, MOV",
      specSize: "File Size:",
      sizeInfo1: "≤5GB",
      sizeInfo2: "Duration: ≤1 hours",
      specResolution: "Recommended Resolution:",
      resolutionInfo: "Recommended:1080P",
      remove: "Remove",
      preview: "Preview Duration",
      second: "seconds",
      previewTail: "(Cannot exceed full video length)",
      uploadSuccess: "Upload Successful",
      uploadFailed: "Upload Failed",
      reupload: "Re-upload",
      play: "Play Video",
      uploading: "Uploading...",
      uploadInProgress: "Uploading in progress...",
      reuploadBtn: "Re-upload",
      transcodingLocked: "The video is still being processed, please try again later",
      restoreOriginalBtn: "Keep original video",
      playBtn: "Play",
      format: "Format",
      size: "Size",
      duration: "Duration",
      previewTitle: "Preview Video",
      toastUploadFirst: "Please upload a video first",
      toastUploadFailed: "Video upload is not complete, please upload again",
      toastEnterTitle: "Please enter a title",
      toastSetCover: "Please set a cover image",
      clipBatchItemEdit: "Edit work details",
      clipBatchItemLabel: "No. {n}",
      clipUnit: "clips",
      clipCoverGenerating: "Generating cover...",
      clipBatchFailMessage: "No. {chapter} failed to publish.\nThe remaining works will continue once the previous ones succeed.",
      toastAgreeTerms: "Please agree to the terms of service",
      toastTopicLimit: "You can add up to 5 topics only",
      publishSuccess: "Published Successfully",
      uploadFromHistory: "Select from generation history",
      localUpload: "Local upload",
      selectEpisode: "Select episode",
      pendingEpisodes: "Unpublished Episodes",
      publishedEpisodes: "Published Episodes",
      publishedEpisodeCount: "({count} episodes, non-operational)",
      selectAllEpisodes: "Select All ({count})",
      pendingEpisode: "Unpublished",
      episode: "Episode {episode}",
      noVideoContent: "No video content available",
      selectProject: "Novel project name",
      selectVideoFirst: "Please select a video first",
      episodeAlreadyPublished: "This episode has been published, the latest episode status will be refreshed automatically, please wait",
      sizeError: "Video file size cannot exceed 5GB",
      formatError: "Unsupported video format. Only MP4, MOV are supported",
      multiSelectError: "Please select only one video file",
      batchUploadCta: "Click to upload or drag videos here, up to {max} at a time",
      batchLimit: "You can select up to {max} videos at a time",
      batchAddMore: "Add more",
      batchRetry: "Retry",
      batchRemove: "Remove",
      batchMoveUp: "Move up",
      batchMoveDown: "Move down",
      batchWaiting: "Waiting",
      batchNotFinished: "Some videos are still uploading. Wait for them to finish or remove the failed ones",
      batchNoFile: "Please select videos first",
      batchSkipped: "{count} file(s) skipped: {reasons}",
      batchSkipFormat: "unsupported format",
      batchSkipSize: "over 5GB",
      batchSkipDuration: "longer than 1 hour",
      batchSkipTimeout: "read timeout",
      batchSkipCorrupted: "corrupted file",
      batchUploading: "Uploading videos",
      batchUploadingWait: "Videos are uploading. Please don't close or refresh the page. You can continue once the upload finishes.",
      batchUploadProgress: "Completed {current}/{total}",
      corruptedError: "The video file is corrupted or unplayable, please try another",
      readTimeoutError: "Timed out reading the video. Please check the file or try another",
      durationLimit: "Video duration cannot exceed 1 hour, please try another",
      published: "公開済み",
      projectView: {
        detail: "Details",
        publishEpisode: "Publish this episode",
        published: "Published",
        episodeSummary: "Episode Summary",
        publishedIndicator: "Indicates published",
      },
    },
    teamMessage: {
      invited: "Has invited",
      joinStudio: "to join the studio",
    },
    cover: {
      generating: "Generating cover...",
      set: "Set Cover",
      select: "Select Cover",
      upload: "Upload Cover",
      loadingFrames: "Loading cover...",
      dragOrClick: `Drag files here or <span>click to select.</span>`,
      uploadTip: "Image Format(PNG/JPG/Webp),Image Size(≤ 10MB)",
      reupload: "Upload new cover",
      confirm: "Confirm",
      aiGenerate: "AI Generate",
      power: "Power",
      generatingAlert: "The cover is still being generated. Please wait for it to complete, or switch to another cover.",
      aiGeneratingAlert: "AI is generating cover. Exiting will cancel the generation. Are you sure you want to exit?",
      aiGenerationAlertMessage: "The cover is still being generated. Please wait for it to complete, or switch to another cover.",
      cancel: "Cancel",
      ok: "OK",
      aiGenerateTitle: "AI Generate Cover",
      aiGeneratePlaceholder: "Please enter requirements for generating cover",
      aiGenerateStart: "Start Generating",
      minCharacters: "Please enter at least 10 characters",
    cover: "Cover",
    coverChange: "Cover Change",
      selectBackground: "Please select a background",
      generationFailed: "Cover generation failed, no computing power deducted for this generation",
      generationTimeout: "Cover generation timed out, please retry",
      noPowerDeducted: "No computing power deducted for this generation",
      avoidCopyright: "When retrying, please avoid entering copyrighted IP information",
      close: "Close",
      retry: "Retry",
      exit: "Exit",
      maxLength: "Maximum 45 characters",
      exitWarning: "After exiting, the AI-generated cover will not be saved. And the computing power consumed will not be refunded.",
      selectImage: "Please select an image"
    },
    topic: "Add topic",
    mention: "Tag people",
    image: {
      imageLabel: "Image",
      uploadCta: "Click to upload or drag images here. Max 12 images.",
      uploadBtn: "Upload Image",
      uploadFormatError: "Please upload image files (PNG/JPG/Webp).",
      sizeError: "Image width and height must be between 300 and 6000 px",
      ratioError: "Image aspect ratio (width / height) must be between 0.4 and 2.5",
      uploadFirst: "Please upload an image first",
      setCover: "Please set a cover image",
      uploadTip: "The uploaded image size must not exceed 10MB!",
      multiSelectError: "Please select only one image",
      maxSelectTip: "You can select up to 12 images",
      setting: "Setting",
      specFormat: "Image Format:",
      formatInfo: "PNG/JPG/Webp",
      specSize: "Image Size:",
      sizeInfo: "≤ 10MB",
      specResolution: "image dimension:",
      resolutionInfo: "Recommended ratio: 9:16 or 16:9",
      remove: "Remove",
      preview: "Preview",
      photo: "photos",
      previewTail: "(Cannot exceed the number of uploaded images)",
      add: "Add More",
      uploadFromHistory: "Select from generation history",
      localUpload: "Local upload",
      novelName: "Novel name",
      selectProject: "Video project name",
      selectEpisode: "Select episode",
      selectChapter: "Select chapter",
      pendingChapters: "Unpublished Chapters",
      publishedChapters: "Published Chapters",
      publishedCount: "({count} chapters, non-operational)",
      selectAll: "Select All ({count})",
      pending: "Unpublished",
      pendingEpisodes: "Unpublished Episodes",
      publishedEpisodes: "Published Episodes",
      publishedEpisodeCount: "({count} episodes, non-operational)",
      selectAllEpisodes: "Select All ({count})",
      pendingEpisode: "Unpublished",
      episode: "Episode {episode}",
      selectNovelFirst: "Please select a novel first",
      selectComicFirst: "Please select a comic first",
      noChapterContent: "No chapter content available",
      noUnpublishedChapters: "No unpublished episodes available",
      noChapters: "No chapters available",
      episodeNotUnpublished: "This chapter has been published, the latest chapter status will be refreshed automatically, please wait",
      episodeAlreadyPublished: "This episode has been published, the latest episode status will be refreshed automatically, please wait",
      published: "Published",
      projectView: {
        detail: "Detail",
        publishEpisode: "Publish This Episode",
        publishChapter: "Publish This Chapter",
        published: "Published",
        episodeSummary: "Episode Summary",
        chapterDescription: "Chapter Details",
        publishedIndicator: "Indicates published",
      },
    },
    article: {
      articleLabel: "Main Text",
      preview: "Public Reading Word Count",
      char: "chars",
      previewTail: "(Maximum cannot exceed the total input length)",
      next: " Next Step",
      titleRequired: "Title is required",
      contentRequired: "Content is required",
      coverRequired: "Cover is required",
    },
    confirm: {
      leaveTip:
        "After exiting this type of submission editing, the entered content will be lost. Do you confirm to exit?",
      continueEdit: "Continue Editing",
      confirmExit: "Confirm Exit",
    },
    success: {
      title: "Published successfully!",
      back: "Back to My Homepage",
      post: "Post Another",
    },
    agree: "I agree to the ",
    terms: "Community Guidelines",
    cancelBtn: "Cancel",
    confirmBtn: "Confirm",
    sensitiveConfirmTitle: "Confirm to include sensitive content?",
    sensitiveTip:
      "Once set as containing sensitive content, it will no longer be shown to users who have blocked sensitive content. This action will affect the display of all chapters in the collection.",
    sensitiveConfirmText:
      "Notice: On this platform, images and videos that are live-action or appear photorealistic are subject to stricter review than anime- or illustration-style content. Realistic expressions with sexual or grotesque intent or implications may be prohibited from posting even if they are classified as NSFW (18+).\n\nIn addition, even for anime-style images and videos, if they include direct depictions of genitalia, body parts suggestive of genitalia, points of penetration, or other detailed expressions that we deem inappropriate, mosaic censoring, concealment, or other processing specified by us is required.\n\nIf a user violates the Terms or Guidelines, the user shall respond at their own responsibility and expense, and we may take necessary measures such as hiding or deleting the work, restricting functions, withholding payout of earnings, or other actions.",
    sensitiveDontAsk: "Don't ask me again",
    confirmTitle: "Confirm Action",
    collection: "Collection",
    permissionInfo: `<span>Subscriber Only:</span> Only paid subscribers can view the full content; non-subscribers can only view the first image for free. This mode requires the subscription payment feature to be enabled first.`,
    collectionInfo: `<span>Episode in Collection:</span> Used to specify the sorting order of the current work in the collection.`,
    sensitiveContent: "<span>If set as containing sensitive content, it will no longer be shown to users who have turned off sensitive content display. This operation will affect the display of all chapters in the collection.</span><br />\n<span>Notice:</span> On this platform, images and videos that are live-action or appear photorealistic are subject to stricter review than anime- or illustration-style content. Realistic expressions with sexual or grotesque intent or implications may be prohibited from posting even if they are marked as sensitive content. Even for anime-style images and videos, if they include direct depictions of genitalia, body parts suggestive of genitalia, points of penetration, or other detailed expressions that we deem inappropriate, mosaic censoring, concealment, or other processing specified by us is required. If the Terms or Guidelines are violated, the user shall respond at their own responsibility and expense, and we may take necessary measures such as hiding or deleting the work, restricting functions, withholding payout of earnings, or taking other necessary actions.",
    sensitiveToggleTip: "Are you sure you want to change the sensitive content setting?",
    publishing: 'Publishing...'
  },

  deleteConfirm: {
    title: "Confirm Deletion",
    message: "After deleting the comment, all replies under the comment will be deleted. Are you sure you want to delete it?",
    cancel: "Cancel",
    confirm: "Confirm"
  },
  detail: {
    commentHidden: "This comment is hidden",
    prev: "Previous",
    next: "Next",
    first: "First",
    last: "Last",
    follow: "Follow",
    following: "Following",
    followed: "Following",
    unfollow: "Unfollow",
    report: "Report",
    expand: "Expand",
    exitCollectionReadMode: "Exit collection reading mode",
    exitCollectionPlayMode: "Exit collection play mode",
    collapse: "Collapse",
    share: "Share",
    collect: "Collect",
    comments: `Total {num} comments`,
    commentsDisabled: "Comments disabled",
    writePlaceholder: `#topic, {'@'}Mention`,
    addComment: "Add comment...",
    topicMention: `#topic, {'@'}Mention`,
    maxTopicsReached: "Maximum 5 topics allowed",
    uploadTip: 'Comments support uploading up to 1 video or 4 images, and cannot upload both images and videos simultaneously',
    videoFormatError: 'Only MP4 / MOV videos are supported',
    videoSizeError: 'Video size must not exceed 200MB',
    videoDurationError: 'Video duration must not exceed 5 minutes',
    videoCorruptedError: 'The video file is corrupted or unsupported',
    post: "Post",
    reply: "Reply",
    expandReplies: "Expand",
    moreReplies: "replies",
    collapseReplies: "Collapse replies",
    loadMoreReplies: "Load more replies",
    commentPosted: "Comment posted successfully",
    replyPosted: "Reply posted successfully",
    reportSuccess: "Report submitted successfully",
    edit: "Edit",
    delete: "Delete",
    loading: "Load more comments...",
    noMore: "No more comments",
    loadMore: "Load more comments...",
    loadingComments: "Loading comments...",
    needLogin: "Please log in to continue",
    enterComment: "Please enter comment content",
    uploading: "Uploading...",
    perm: {
      public: "Public",
      onlyMe: "Only Me",
      partial: "Subscribers Only",
      private: "Private",
    },
    type: {
      comic: "Comic",
      novel: "Novel",
      drama: "Drama"
    },
    lock: {
      tip: "Subscribers can view the full content",
      unlockOtherWorks: "All other works linked to this user have been unlocked as well.",
      lastChapterTip: "Enter any idea,\nand AI completes the work in one click",
      goGenerate: "Generate",
      subscribe: "Subscribe",
      sensitiveContent: "Sensitive content, only visible to users aged 18 and above",
      profileSettings: "I confirm I am 18+, enable browsing",
      nsfwBrowseTitle: "Enable NSFW content browsing?",
      nsfwBrowseDesc: "After users aged 18+ turn on the switch,<br />sensitive content will be visible in the recommendation list and community.",
      enableNsfw: "Enable NSFW",
      chinaNotSupported: "Sensitive content is not available to users in mainland China",
    },
    authorClosedSubscription: "This creator has disabled subscriptions",
    permissionText: {
      partial: "Subscribers Only",
      private: "Only Me",
      public: "Public"
    },
    videoLoadingFailed: "Video loading failed.",
    videoUrlInvalid: "Video URL is invalid. Please try again.",
    videoPlayFailed: "Video play failed",
    videoUrlCopied: "Video URL copied",
    subtitle: "Subtitles",
    subtitleNone: "None",
    detail: "Details",
    collection: "Collection",
    lastUpdated: "Last updated",
    prevChapter: "Previous chapter",
    nextChapter: "Next chapter",
    tableOfContents: "Table of Contents",
    totalComments: "Total {count} comments",
    totalChapters: "Total {count} chapters",
    showMoreReplies: "Show more replies ({count})",
    commentSubmitted: "Comment submitted",
    comment: "Comment",
    chapters: "Chapters",
    loadingCollections: "Loading collections...",
    noMoreCollections: "No more collections",
    loadingChapters: "Loading chapters...",
    noMoreChapters: "No more chapters",
    playing: "Playing",
    reading: "Reading",
    subscribed: "Subscribed",
    unsubscribed: "Unsubscribed",
    subscribe: "Subscribe",
    paid: "Paid",
    memberOnly: "Members",
    bought: "Purchased",
    memberUnlockedTip: "Your membership unlocks this drama",
    bookUnlockedTip: "You have unlocked this drama",
    subscribeToView: "Subscribe to view full content",
    updatedToEpisode: "Updated to episode {count}",
    readToEpisode: "Read to episode {count}",
    readToChapter: "Read to chapter {count}",
    continueReading: "Continue Reading",
    updatedChapters: "Updated {count} chapters",
    viewCollectionInfo: "View Collection Info",
    enterCollectionMode: "Click here to enter collection and read next chapter",
    viewCollection: "View Collection",
    nextEpisode: 'Next Episode',
    commentDeleted: "Comment has been deleted"
  },
  aiRecharge: {
    title: "AI Recharge",
    selectPlan: "Select Recharge Plan",
    viewDetails: "View Computing Power Details",
    agreeTerms: "I agree to the Terms of Service",
    subscribeNow: "Recharge Now",
    usageRules: "About Credits",
    rule1: "Video within 1 minute consumes xx computing power",
    rule2: "1 image generation consumes xx computing power",
    computingPowerRules: "About Credits",
    pointsDetails: "Points Details",
    valid6Months: "Valid for 6 months from issuance",
    valid12Months: "Valid for 12 months from issuance",
    credits: "Credits",
    compute: "Credits",
    monthlyAutoRenew: "Monthly Auto-Renew",
    quarterlyAutoRenewal: "Quarterly Auto-Renewal",
    semiAnnualAutoRenewal: "Semi-Annual Auto-Renewal",
    annualAutoRenewal: "Annual Auto-Renewal",
    computePack: "Compute Pack",
    validityPeriod: "Valid for {months} months from issuance",
    permanentValid: "Valid long-term",
    periodMonth: "/month",
    period3Month: "/3month",
    period6Month: "/6month",
    periodYear: "/year",
    unit: 'JPY',
    zeroPlanRules: '0 Yen Plan Rules',
    zeroRule: `1. New registered users can participate once each.<br />
    2. Validity period: within 2 months after registration.<br />
    3. How to participate: Complete tasks released by official accounts to receive exclusive vouchers. The voucher can only be used when purchasing 1 package and can fully offset the package price for the first month at 0 Yen.<br />
    4. Auto-renewal from the second month will be charged at the original price.`,
    originalPrice: 'Original Price',
    coupon: 'Coupon',
    addCoupon: 'Add Coupon',
    actualAmount: 'Actual Payment Amount',
    yen: 'JPY',
    firstMonthZeroPurchase: 'First Month 0 Yen',
    couponComingSoon: 'Coupon feature coming soon',
    cancelCoupon: 'Cancel Use',
    couponInfo: 'If payment is not made after creating an order, the coupon will be refunded after 30 minutes',
    walletTab: 'Cash',
    usdtTab: 'USDT',
    subscriptionTab: 'Subscription',
    creditsPackTab: 'Credits Pack',
    creditsPackTip: 'You need to subscribe to a monthly plan before purchasing Credits Pack',
    firstMonth30Off: 'First month 30% off',
    firstMonth30OffPrefix: 'First month',
    firstMonth30OffSuffix: '30% off',
    firstMonth30OffThen: 'First month 30% off, then {price}{unit}/{period}',
    firstMonth30OffThenPrice: 'then {price}{unit}',
    includesCredits: 'Includes {credits} Credits',
    includes: 'Includes',
    bonusCredits: 'Bonus {credits} Credits',
    bonusGift: 'Bonus Gift',
    estimatedOutput: 'Generated Content Estimate',
    novelLabel: 'Novel',
    novelUnit: ' ch.',
    comicLabel: 'Comic',
    comicUnit: ' ep.',
    mangaLabel: 'Drama',
    mangaUnit: ' ep.',
    imageLabel: 'Image',
    imageUnitSuffix: ' pcs.',
    videoLabel: 'Video',
    videoUnitSuffix: ' clips.',
    unknownPlan: 'Unknown Plan'
  },
  coupon: {
    addCoupon: 'Add Coupon',
    inputCoupon: 'Enter Coupon',
    placeholder: 'Please enter coupon code',
    confirm: 'Confirm',
    success: 'Coupon added successfully'
  },
  aiRechargeDetails: {
    title: "Charge Details",
    selectPeriod: "Select Period",
    date: "Date",
    type: "Type",
    amount: "Amount",
    status: "Status",
    balance: "Balance",
    recharge: "Recharge",
    paymentHistory: "Payment History",
    all: "All",
    consumption: "Consumption",
    earned: "Earned",
    rechargeTab: "Recharge",
    inviteRewards: "Invite Rewards",
    subscribe: "Subscribe",
    boostPack: "Boost Pack",
    generate: "Generate",
    expired: "Expired",
    invited: "New User",
    other: "Other",
    novelGenerate: "Novel Generation",
    comicGenerate: "Comic Generation",
    videoGenerate: "Drama Generation",
    imageGenerate: "Image Generation",
    simpleVideoGenerate: "Video Generation",
    frozenPower: "Frozen Computing Power: ",
    frozenPowerTitle: "Frozen Computing Power Explanation",
    frozenPowerRules: "1. During task processing, the system will freeze 105% of the estimated computing power; when multiple new tasks are started simultaneously, the frozen computing power cannot be used.<br />2. When generating all chapters in batch mode, computing power for each step will be frozen only when that step is executed. If computing power is insufficient, the task will be interrupted.<br />3. Frozen computing power will be automatically unfrozen after the current task is completed and settled."
  },
  computingPowerRules: `What is "Computing Power"?<br />
    "Computing Power" is a virtual item designed by us to allow users to access more platform services through relevant consumption.<br />
    "Computing Power" may only be obtained and used by registered users on the platform to redeem the right to use specified functions or value-added services.<br />
    For the avoidance of doubt, the "Computing Power" service refers to the network technology and related services provided by the platform to users. It is not a network payment service. "Computing Power" is not a token, virtual currency, or prepaid voucher, and has no monetary or prepaid value.<br /><br />

    What are the types, validity periods, acquisition methods, and consumption rules of "Computing Power"?<br />
    Obtained upon registration: Valid for 7 days from the date of acquisition.<br />
    Obtained via recharge: Valid for 1 year from the date of recharge.<br />
    Consumed for generation: Using AI creation and other functions will consume Computing Power. The specific amount shall be subject to the display on the relevant interface. Corresponding Computing Power will be deducted when a generation request is submitted; if generation fails, the deducted Computing Power will be refunded.<br />
    Note: Product strategy adjustments may change the validity period and applicable consumption rules of Computing Power. The revised rules shall take effect upon publication. Users' paid service rights purchased before the adjustment will not be affected. For details, please refer to the in-system announcements, usage query channels, or contact platform customer service.<br /><br />

    What are the pricing standards for purchasing Computing Power?<br />
    Standard pricing: 1 USD = 100 Computing Power.<br />
    Promotional pricing: We may launch occasional purchase promotions. Promotional prices are subject to the display on the relevant product interface and event rules.<br />
    We may update and optimize "Computing Power" services, functions, pricing plans, and user rights from time to time. The final amount of "Computing Power" you receive shall be subject to the display on the relevant product service promotions and payment pages.<br /><br />

    What is the consumption order of Computing Power?<br />
    Computing Power is consumed based on its remaining validity period: Computing Power with a shorter remaining validity period is used prior to that with a longer remaining validity period.<br />

    What can Computing Power be used for and how to use it?<br />
    Currently, after recharging Computing Power, users may consume it to use AI creation and other functions on the platform and our cooperative platforms. Specific services are subject to the display on the relevant interface.<br /><br />

    How to check Computing Power balance and usage details?<br />
    You may view your Computing Power usage details via:<br />
    Web: [Navigation Bar] – [Computing Power Details]
  `,
  usdtPay: {
    confirmTitle: "Confirm USDT payment",
    amount: "Amount",
    network: "Network",
    recipient: "Recipient address",
    copy: "Copy",
    copied: "Copied",
    wallet: "Paying wallet",
    orderNo: "Order ID",
    txHash: "Transaction hash",
    confirmNote: "One transfer will be sent from your current wallet to the address above. Check the amount and address before confirming.",
    priceChanged: "The price has changed from {old} USDT to {amount} USDT. Please confirm before paying.",
    pay: "Pay now",
    cancel: "Cancel",
    ok: "OK",
    signing: "Transfer sent. Sign in your wallet to verify the payment.",
    signLaterTitle: "Signature needed",
    signLater: "Your transfer was sent but not yet verified. Tap USDT payment on this page again and sign with the same wallet. Do not pay again.",
    signMismatch: "The signing wallet doesn't match the paying wallet. Sign with the original wallet.",
    wrongWallet: "Switch back to the paying wallet {wallet}",
    pendingTitle: "Verifying payment",
    pendingText: "Your payment is being verified. Do not pay again. It will be credited automatically once verified.",
    reviewTitle: "Manual check needed",
    reviewText: "This payment can't be verified automatically right now. Do not pay again. Send the order ID and transaction hash to support.",
    resumeTitle: "A payment needs verification",
    resumeText: "This order has already been paid. Sign with the original wallet to finish verification. Do not pay again.",
    resumeOk: "Continue verification",
    badOrder: "USDT payment isn't available right now. Try again later or choose another method.",
    wrongNetwork: "Your wallet is on a different network. Switch to {network} and try again.",
    needUpdate: "This page version can't take USDT payments. Refresh the page and try again, or choose another payment method.",
    done: "Payment confirmed. Your purchase is now active."
  },
  subscribe: {
    title: "Subscribe",
    insufficientUsdtBalance: "{network}, insufficient USDT balance",
    insufficientUsdtOrGas: "Insufficient USDT or gas balance",
    switchingChain: "Switching to {network}...",
    switchChainFailed: "Failed to switch chain. Please switch manually in your wallet.",
    addChainFailed: "Failed to add chain to wallet. Please add {network} manually.",
    chainSwitchRejected: "Chain switch was rejected. Please approve to continue.",
    month: "Month",
    desc: "By subscribing, you agree to our terms and conditions. If you choose automatic renewal, the subscription will auto-renew at the end of each period using the saved payment method. You can cancel anytime from your payment history.",
    method: "Select Payment Method",
    agreeAutoRenew: "Agree to auto-renew upon expiration",
    autoRenewTerms: "Auto-Renewal Terms",
    agree: "Agree",
    paymentTerms: "Payment Terms",
    agreeFirst: "Please agree to the payment terms first",
    pay: "Pay",
    cashPay: "Cash Payment",
    usdtPay: "USDT Payment",
    selectWallet: "Select Payment Wallet",
    autoRenewalNote: "Note: This package is an auto-renewal service. Renewal will be charged at the latest current price. You may manually turn off auto-renewal in your payment records at any time.",
    usdtNote: "Subscribing means you agree to our Terms of Service.",
    success: {
      title: "Payment Successful!",
      line1: "Your subscription will take effect within a few minutes. Please refresh and check later.",
      line2: "If it is still not active after 1 hour, please contact customer service.",
      supportEmail: "Support Email: ",
      discord: "Discord Community: ",
      back: "Back to Sub Community",
      backToHome: "Back to Home",
      backToMyProjects: "Back to My Projects"
    },
    failed: {
      title: "Payment Failed!",
      message: "Please check your payment account information or balance, then go back and try again.",
      back: "Back to Payment"
    }
  },
  userHome: {
    defaultBio: "Welcome to my profile~",
    history: {
      today: "Today",
      yesterday: "Yesterday",
    },
    verified: "Verified",
    posts: "Posts",
    following: "Following",
    fans: "Fans",
    likes: "Likes",
    showMore: "Show More",
    showLess: "Show Less",
    subscribe: "Subscribe",
    subscribed: 'Subscribed',
    subscribePrice: "Subscribe {price} USDT/mo",
    subscribePriceOnly: "{price} USDT/mo",
    alreadySubscribed: "Already subscribed",
    subscribeUnlock: "Subscribers can unlock all other works by this user",
    subscribeSuccess: "Subscribed successfully",
    editProfile: "Edit Community",
    share: "Share",
    shareSuccess: "Address copied",
    report: "Report",
    block: "Block",
    unblock: "Unblock",
    blockTip: "Hide their posts and comments, and prevent them from seeing my posts",
    blockConfirm: "Confirm Block",
    blockSuccess: "Blocked successfully",
    unblockSuccess: "Unblocked successfully",
    blockedMessage: "You have blocked this user and cannot view their posts",
    unblockTip: "Are you sure you want to unblock? You will be able to view this user's posts again",
    contentType: {
      novel: "Novel",
      comic: "Comic",
      video: "Drama",
      myFavorites: "My Favorites",
      watchHistory: "Watch History",
      myWorks: "My Works",
      image: "Image",
      photo: "Video"
    },
    collection: {
      all: "All",
      items: "items",
      editName: "Edit Collection",
      delete: "Delete Collection",
      nameUpdated: "Collection name updated",
      create: "Create Collection",
      pin: "Pin",
      pinned: "Pinned",
      updated: "Updated {count} episodes",
      updatedChapter: "Updated {count} chapters",
      updatedEpisode: "Updated {count} episodes",
      unpin: "Unpin",
      settings: "Collection Settings",
      chapterManage: "Chapter Management",
      pinnedSuccess: "Pinned Successfully",
      unpinnedSuccess: "Unpinned Successfully",
      selectCover: "Select Cover",
      uploadCover: "Upload Cover"
    },
    sort: {
      newest: "Newest",
      oldest: "Oldest",
      mostLiked: "Most Liked"
    },
    tabs: {
      all: "All",
      video: "Videos",
      image: "Images",
      article: "Articles",
      following: "Following",
      fans: "Fans",
    },
    privacy: {
      hidden: "List hidden by user privacy settings.",
    },
    followList: {
      unfollow: "Unfollow",
      following: "Following",
      follow: "Follow",
      fans: "Fans",
      totalFans: "{num} Fans",
    },
    filter: {
      search: "search by keywords",
      startDate: "Start date",
      endDate: "End date",
    },
    card: {
      pin: "Pin to top",
      pinned: "Pinned",
      unpinned: "Unpin",
      edit: "Edit",
      delete: "Delete",
      limitTitle: "Pin limit of 3 reached. Replace?",
      limitDesc:
        "Pin the current work to the top, it will be placed first and replace the selected work below.",
      confirm: "Confirm",
      pinnedSuccess: "Pinned Successfully",
      unpinnedSuccess: "Unpinned Successfully",
      deleteSuccess: "Deleted Successfully",
      reported: "Reported",
    },
    info: {
      id: "ID",
    },
    loading: "Loading...",
    loadMore: "Load More",
  },
  paymentTerms: {
    title: "Statement under the Specified Commercial Transactions Act",
    content: `<h2>1. Business Operator Information</h2>
<p>Sales Business Operator: FansFans Co., Ltd.</p>
<p>Responsible Operator: Ichisei Aoki, Representative Director</p>
<p>Address: 1st Floor, Green Hills Taimei, 6-20-11 Hongo, Bunkyo-ku, Tokyo 113-0033, Japan</p>
<p>Telephone Number: +81-7484-0659</p>
<p>Email Address: support{'@'}fansfans{'.'}ai</p>
<p>Service URL: <a href="" target="_blank">(tentative)</a></p>

<h2>2. Scope of Application of This Statement</h2>
<p>This statement applies to the following services provided by our company (FansFans Co., Ltd.):</p>
<p>・Paid features of AI tools (subscription)</p>
<p>・Sale of Credits used for AI generation, etc.</p>
<p>・Joining creator fan clubs (monthly subscription) (membership service provided by our company)</p>
<p>Additionally, regarding tipping and work sales provided by creators on UC, the transaction provider and conditions (price, content, provision time, special provisions for returns/refunds, etc.) will be displayed on each creator's page or purchase page.</p>

<h2>3. Sales Price (Display Price)</h2>
<p>Displayed on each page/purchase page.</p>
<p>All displayed prices include tax (excluding tax prices will be indicated simultaneously when necessary).</p>
<p>*For in-app purchases (Google Play / iTunes Store), the prices and conditions displayed on each store's purchase page shall prevail.</p>

<h2>4. Necessary Fees Other Than Product Price</h2>
<p>・Communication fees required for internet connection shall be borne by the user.</p>
<p>・When using cryptocurrency payment, network fees (Gas fees), etc. shall be borne by the user.</p>

<h2>5. Payment Methods</h2>
<p>・Credit card payment</p>
<p>・Google Play payment (in-app purchase)</p>
<p>・iTunes Store payment (in-app purchase)</p>
<p>・Carrier payment (docomo / au)</p>
<p>・Cryptocurrency payment (USDC, USDT, ETH/Ethereum, BNB Chain)</p>

<h2>6. Payment Timing</h2>
<p>・Charged upon completion of purchase/application procedure.</p>
<p>・Subscription services will be charged for the first time at the time of application, and thereafter, if not cancelled, will be charged on the next renewal date.</p>
<p>・Cryptocurrency payments will be considered completed when transfer is confirmed by our company's designated method.</p>

<h2>7. Provision Timing (Delivery Timing)</h2>
<p>・AI subscription: Available immediately after payment completion.</p>
<p>・Credits: Will be issued by the method indicated on the purchase page after payment completion.</p>
<p>・Fan club: Can join immediately after payment completion (able to view member benefits, etc.).</p>

<h2>8. Automatic Subscription Renewal</h2>
<p>・AI subscriptions are automatically renewed monthly. Unless cancelled, they will be charged on the next renewal date.</p>
<p>・Fan clubs (monthly subscriptions) will be automatically renewed monthly for each creator joined. Unless cancelled, they will be charged on the next renewal date based on the application date of each join (or the renewal date displayed on each purchase page).</p>

<h2>9. Credit-Related Conditions</h2>
<p>・Credits can be used for paid features of AI tools, etc.</p>
<p>・Credit validity period: No expiration date</p>
<p>・The number of Credits and specifications required for each generation, etc. will be displayed on each page/function screen (may change due to function improvements, etc.).</p>

<h2>9A. Fan Club (Monthly Subscription) Related Conditions</h2>
<p>・You can join a specific creator's fan club (monthly membership service) through plans provided by our company (e.g., 500 yen/1000 yen/3000 yen per month).</p>
<p>・Details of provided content (member-exclusive content, benefits, etc.) will be displayed on each creator's fan club purchase page.</p>
<p>・After cancellation, you can continue to use member benefits until the next renewal date.</p>
<p>・We do not accept refunds for mid-term cancellations.</p>

<h2>10. Cancellation (Subscription)</h2>
<p>Users can cancel at any time during the contract period.</p>
<p>However, the cancellation deadline to stop service provision and charging for the next renewal period varies depending on the payment method.</p>

<h3>10-1. Payment Methods for Which Our Company Handles Cancellation Procedures</h3>
<p>【Credit Card】</p>
<p>・Must cancel by one day before the same date of the next month as the application date</p>
<p>・If the application date is at the end of the month: Must cancel by one day before the end of the next month</p>
<p>(Example: Application on November 17 → By December 16. If applied on August 31 when there is no same date in the next month → By September 29)</p>

<p>【docomo/au Carrier Payment】</p>
<p>・If you cancel by the end of the current month, we will not provide services or charge from the next month.</p>

<h3>10-2. Store Charging (In-app Purchase)</h3>
<p>【Google Play / iTunes Store Payment】</p>
<p>・Please follow each store's prescribed method to complete cancellation procedures.</p>

<h2>11. Returns, Cancellations, Refunds</h2>
<p>Due to the nature of digital services, our company generally does not provide refunds.</p>
<p>However, if services are not provided or Credits are not issued due to reasons attributable to our company, or if duplicate charging/incorrect charging caused by our company is confirmed, or if it is deemed necessary based on laws and regulations and payment service provider/app store regulations, our company may, at its discretion, provide refunds or take other reasonable measures.</p>

<h2>12. Cryptocurrency Payment Notes</h2>
<p>・Cryptocurrencies are subject to price fluctuations.</p>
<p>・Due to network congestion, etc., confirmation of receipt may take some time.</p>
<p>・If problems occur due to user operations (such as incorrect receiving address/chain selection, etc.), our company may not be able to handle them.</p>

<h2>13. Platform Usage Fee (For Creators)</h2>
<p>As a service usage fee for creators, our company will calculate and collect an amount equivalent to 5% of each transaction amount (including an amount equivalent to consumption tax) by our company's prescribed method.</p>`
  },
  loading: "Loading...",
  common: {
    noData: "Nothing here yet.",
    queue: "Queue",
  },
  collection: {
    noCover: "No cover",
    publicCount: "{count} {unit} public",
    paidCount: "{count} {unit} paid",
    collectionNotFound: "Collection not found",
    unlockSuccess: {
      title: "Payment successful!",
      line1: "Your unlock takes effect in a few minutes — refresh to check.",
      line2: "Still not active after an hour? Contact support."
    },
    unlockFailed: {
      title: "Payment failed!",
      message: "Check your payment details and balance, then try again."
    },
    watchWork: "Watch now",
    backToPay: "Back to work",
    unlockTip: "Unlock the full series for just {price} — follow serialized works to the finale",
    unlockFullSeries: "Unlock Full Series",
    unlockAfterPay: "Unlock to watch",
    buyWhole: "Buy full series, {price}",
    permanentUnlock: "Unlock this drama forever",
    memberFirstDiscount: "{off}% off the first month, then {price}",
    unlockMember: "Join membership, {price}",
    payAgree: "By paying you agree to the ",
    unlockedFullSeries: "Full series unlocked",
    tabUnlocked: "Unlocked",
    viewDetail: "View details",
    price: "Price",
    priceHint: "Applies when a chapter's visibility is set to paid users only",
    fullSeries: "Full Series",
    fullSeriesPrice: "Full Series Price:",
    priceFree: "Free",
    createCollection: "Create Collection",
    collectionName: "Collection Name",
    placeholder: "Enter collection name",
    duplicateError: "New collection name cannot be the same as existing collections",
    cancel: "Cancel",
    save: "Save",
    saving: "Saving...",
    noCollection: "No Collection",
    newCollection: "New Collection",
    modifyCollection: "Modify Collection Info",
    description: "Description",
    defaultDescription: "New work released! Welcome to read my works on FansFans. Hope you enjoy them! Your support is my motivation to write. I will strive to tell every story well!",
    type: "Type",
    typeComic: "Comic",
    typeNovel: "Novel",
    typeVideo: "Video",
      typeImage: "Image",
      typePhoto: "Video",
    cover: "Cover",
    uploadCover: "Upload Cover",
    setCover: "Set Cover",
    changeCover: "Change Cover",
    selectCover: "Select Cover",
    descriptionPlaceholder: "Enter description",
    createSuccess: "Created successfully",
    modifySuccess: "Modified successfully",
    editSyncTip: "After saving, the published collection information will be updated synchronously",
    coverUploadHint: "Cover upload feature is under development",
    enterName: "Please enter collection name",
    uploadCoverTip: "Please upload cover image",
    enterDescription: "Please enter description",
    switchConfirm: {
      title: "Switch Collection Confirmation",
      message: "Publishing the current project to another collection may cause chapter confusion. Are you sure you want to switch?",
      cancel: "Cancel",
      confirm: "Confirm"
    },
    orderInCollection: "Order in Collection",
    enterEpisode: "Please select episode",
    emptyCover: "Please upload cover image",
    selectSensitive: "Please select sensitive content option",
    switchCollection: "Switch Collection",
    selectCollection: "Switch Collection",
    selectCollectionTip: "Please select a collection"
  },
  fail: "Fail",
  chapter: "Chapter {chapter}",
  process: {
    taskProgress: "Task Progress",
    novel: "Novel",
    comic: "Comic",
    manju: "Drama",
    outline: "Outline",
    chapter: "Chapter",
    cover: "Cover",
    coverChange: "Cover Change",
    sceneEdit: "Scene Edit",
    storyboardEdit: "Storyboard Edit",
    characterEdit: "Character Edit",
    globalAssets: "Global Assets",
    renewGlobalAssets: "Global Assets Change",
    mergeVideos: "Storyboard Merge",
    sceneRefresh: "Scene Regenerate",
    storyboardRefresh: "Storyboard Regenerate",
    character: "Character",
    script: "Script",
    clearCompleted: "Clear Completed",
    generateFailed: "Generation Failed",
    clearTask: "Clear Task",
    inQueue: "In Queue",
    queueInfo: "In queue, there are {count} tasks ahead"
  },
  creativePartner: {
    // === LP Hero ===
    heroEyebrow: "Creative Partner Program",
    heroTitle1: "Take your creativity",
    heroTitle2: "even further.",
    heroSub1: "For selected creators who walk alongside FansFans.",
    heroSub2: "Early access to new features, exclusive pricing, and dedicated support.",
    ctaButton: "Apply Now",
    // === LP Stats ===
    stat1Num: "Special", stat1Label: "All Plans",
    stat2Num: "4", stat2Label: "Benefits",
    stat3Num: "7 Days", stat3Label: "Review Notice",
    stat4Num: "1:1", stat4Label: "Support",
    // === LP Benefits ===
    benefitsTitle: "4 Exclusive Partner Benefits",
    benefit1Title: "Be the first to use the future",
    benefit1Desc: "Experience new features before release. Stay at the cutting edge of creative tools.",
    benefit2Title: "Exclusive Partner Pricing",
    benefit2Desc: "All AI computing power plans are available at a special price exclusively for partners.",
    benefit3Title: "Dedicated team support",
    benefit3Desc: "From usage advice to technical questions, the FansFans team provides priority support for partners.",
    benefit4Title: "Insider info, delivered first",
    benefit4Desc: "Get updates on new features, events, and roadmap before anyone else. A powerful asset for your content strategy.",
    // === LP Exchange ===
    exchangeTitle: "For All Creators",
    exchangeDesc1: "Simply share your FansFans creations on social media.",
    exchangeDesc2: "Any platform works.",
    exchangeHashtagNote: "Just add the tag to your posts.",
    // === LP Flow ===
    flowTitle: "How It Works",
    flowStep1Title: "STEP 1", flowStep1Desc: "Register on FansFans",
    flowStep2Title: "STEP 2", flowStep2Desc: "Fill out and submit the application form below",
    flowStep3Title: "STEP 3", flowStep3Desc: "1st Review (notified by email within 7 business days)",
    flowStep4Title: "STEP 4", flowStep4Desc: "Receive bonus credits, create works, and post on SNS",
    flowStep5Title: "STEP 5", flowStep5Desc: "Submit your post URLs for 2nd review",
    flowStep6Title: "STEP 6", flowStep6Desc: "Officially accepted as a Creative Partner!",
    // === LP Form ===
    formTitle: "1st Review — Application Form",
    formSubtitle: "Please fill out the form below and submit your application.",
    moegenId: "FansFans ID",
    moegenIdPlaceholder: "Enter your FansFans ID",
    snsLinks: "SNS Links (multiple allowed)",
    snsLinksPlaceholder: "Enter one SNS link per line",
    message: "Message",
    messagePlaceholder: "Tell us about yourself and why you'd like to join the Creative Partner Program",
    portfolioUrl: "Portfolio (URL)",
    portfolioUrlPlaceholder: "Enter your portfolio URL",
    email: "Contact Email",
    emailPlaceholder: "Enter your email address",
    submit: "Submit Application",
    successTitle: "Thank you for your submission!",
    successMessage: "We will contact successful applicants by email within 7 business days.",
    required: "This field is required",
    invalidEmail: "Please enter a valid email address",
    messageTooLong: "Message must be 1000 characters or less",
    backToHome: "Back to Home",
    // === Review Page ===
    reviewHeroTitle: "2nd Review Application",
    reviewHeroSub: "If you passed the 1st review, please submit the URLs of your posted works.",
    reviewFormTitle: "Submit Work URLs",
    reviewSubtitle: "If you passed the 1st review, please submit the URLs of your posted works below.",
    workUrls: "Posted Work URLs (multiple allowed)",
    workUrlsPlaceholder: "Enter one posted URL per line",
    reviewSubmit: "Submit",
    reviewSuccessTitle: "Thank you for your submission.",
    reviewSuccessMessage: "If you pass the 2nd review, we will contact you by email within 7 business days.",
    stepRegister: "Register",
    step1stApply: "1st Apply",
    step1stReview: "1st Review",
    stepPostWork: "Post Work",
    step2ndApply: "2nd Apply",
    stepAccepted: "Accepted",
    // === Pricing Page ===
    pricingTitle: "Creative Partner Exclusive Pricing",
    pricingHeroSub: "Special pricing available exclusively for partners.",
    pricingBadgeOff: "Special Price",
    pricingBadgeText: "All Plans",
    tabSubscription: "Subscription",
    tabComputePack: "Compute Pack",
    recommendedTag: "Recommended",
    discountRibbon: "Special",
    savingsSuffix: "saved",
    packSuffix: "Pack"
  },
  footer: {
    nav: {
      home: "Home",
      myProjects: "My Projects",
      characterLibrary: "Character Library",
      myCommunity: "My Homepage",
      profile: "Profile"
    },
    policies: {
      communityGuidelines: "Fanclub Guidelines",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      paidServices: "Paid Services"
    },
    copyright: "© 2026 FansFans All Rights Reserved."
  },
  seo: {
    parts: {
      ongoing: "Ongoing", finished: "Completed",
      freeEpisode: "This Episode Free", paidEpisode: "This Episode Paid",
      community: "Creator Community"
    },
    home: {
      title: "AI Novel, Comic & Anime Drama Generator {'|'} One Line, Infinite Stories {'|'} FansFans",
      keywords: "AI novel generator, AI comic generator, AI anime drama, AI manga generator, AI story generator, one line story AI, FansFans, AI writing tool",
      description: "FansFans turns one line into a full AI-generated novel, comic, or anime drama. Built for creators across Japan, Taiwan, Hong Kong & worldwide. 30K free words to start.",
      novel: {
        title: "AI Novel Generator Online Free {'|'} Write 30K Long-Form Web Novels in One Line {'|'} FansFans",
        keywords: "AI novel generator,AI write novels,AI web novels,free AI novel,long-form novel generator,web novel AI,novel outline AI,anime novel AI",
        description: "FansFans AI Novel Generator — input one creative line to auto-generate a 30K-word long-form web novel. Supports xianxia, romance, BL, isekai & more. Top choice for TW/HK/JP creators."
      },
      comic: {
        title: "AI Comic Generator {'|'} Text to Manga, Webtoon & Panels {'|'} FansFans",
        keywords: "AI comic generator, text to comic, AI manga generator, webtoon AI, AI comic panels, character consistency",
        description: "Turn text into comics & manga with FansFans. Auto-paneling, consistent characters, multi-style: manga, webtoon, chibi."
      },
      drama: {
        title: "AI Anime Drama Generator {'|'} One Line to Animated Short {'|'} FansFans",
        keywords: "AI anime drama, AI animated short, anime script AI, AI short anime, vertical anime AI",
        description: "Turn one line into a 1-3 min anime drama short. Auto storyboard, dialogue, voice, BGM. Built for anime creators."
      },
      photo: {
        title: "AI Anime Image & Art Generator {'|'} FansFans",
        keywords: "AI anime art generator, AI image creator, anime character design, FansFans",
        description: "Generate breathtaking anime art, character designs, and illustrations with FansFans's AI image generator. Just type your prompt and get high-quality anime photos instantly."
      },
      video: {
        title: "AI Video Generator {'|'} FansFans",
        keywords: "AI video generator, image to video, text to video, anime short video, FansFans",
        description: "Create smooth, dynamic anime videos from text prompts or static images with FansFans's AI video generator. Perfect for creating engaging short-form content for social media."
      }
    },
    detail: {
      title: "[[title]] - AI Anime Creation {'|'} FansFans",
      keywords: "[[title]],AI [[type]],anime [[type]]",
      description: "[[title]] - [[description]]",
      descriptionFallback: "View the details of \"[[title]]\" on [[site]] and explore more works and collections from the creator.",
      titleFallback: "[[title]] {'|'} [[site]]"
    },
    collection: {
      title: "[[title]] {'|'} [[type]] · [[episodes]] episodes {'|'} [[site]]",
      description: "[[intro]]. [[episodes]] episodes, created by [[author]].",
      descriptionFallback: "Browse the works in \"[[title]]\" and explore this collection on [[site]] to discover more works you'll enjoy.",
      titleFallback: "[[title]] {'|'} [[site]] Collection",
      types: { comic: "Comic", novel: "Novel", drama: "Anime Drama", image: "Illustration", video: "Video" }
    },
    communityConvention: {
      title: "Community Guidelines — Creator Code of Conduct {'|'} FansFans",
      keywords: "community guidelines, creator rules, content policy, community policy",
      description: "Read FansFans's community guidelines to keep our AI creator community safe and inspiring."
    },
    terms: {
      title: "Terms of Service — User Agreement {'|'} FansFans",
      keywords: "terms of service, user agreement, user agreement, legal terms",
      description: "Read FansFans's Terms of Service to understand your rights, responsibilities, and AI content ownership."
    },
    privacy: {
      title: "Privacy Policy — How We Protect Your Data {'|'} FansFans",
      keywords: "privacy policy, data protection, personal information, cookie policy",
      description: "FansFans respects your personal information and creative privacy."
    },
    login: {
      title: "Log In — Continue Your AI Story {'|'} FansFans",
      keywords: "FansFans login, account login, sign in, log in",
      description: "Log in to your FansFans account and continue creating AI-powered novels, comics, and anime dramas."
    },
    signup: {
      title: "Sign Up Free — Start Your AI Story Today {'|'} FansFans",
      keywords: "FansFans sign up, free AI creation, AI writing account, register",
      description: "Sign up free and instantly get 30K creation words + full AI novel, comic & anime drama tools."
    },
    characterLibrary: {
      title: "AI Character Library — Create Custom Manga Characters {'|'} FansFans",
      keywords: "AI character generator, character library, anime characters, manga characters, AI character creation",
      description: "FansFans AI Character Library offers official and custom characters to help you create unique 2D manga characters."
    },
    userHome: {
      title: "My Works — Manage Your AI Novels, Comics & Anime Drama {'|'} FansFans",
      creatorRole: "Anime Drama Creator",
      roleByType: { "1": "Comic Creator", "2": "Novel Creator", "3": "Anime Drama Creator", "4": "Image Creator", "5": "Video Creator" },
      worksCount: "[[n]] works",
      keywords: "my works, AI novels, comics, anime drama, content management, creator dashboard",
      description: "Manage your AI-generated novels, comics, and anime dramas on FansFans. Track fans, subscriptions, and engagement data.",
      descriptionFallback: "Welcome to [[author]]'s profile. Browse their works and collections on [[site]] and discover content you'll enjoy.",
      titleFallback: "[[author]]'s Profile {'|'} [[site]]"
    },
    novelGenerate: {
      title: "AI Novel Generator Online Free {'|'} Write 30K Stories in One Click {'|'} FansFans",
      keywords: "AI novel generator, long-form story generator, textai, AI story maker, AI novel AI, write novel AI, AI novel tool",
      description: "Generate full 30K+ word novels from one line. Multiple genres: romance, BL, school romance, sci-fi, fantasy. Built for global writers."
    }
  },
  collectionDetail: {
    editLockedVideo: "Video is still transcoding, please edit later",
    editLockedImage: "Images are still processing, please edit later",
    breadcrumb: {
      home: "Home"
    },
    community: "'s Community",
    lastUpdate: "Last Update",
    latestChapter: "Latest Chapter",
    lastRead: "Last Read",
    type1: "Comic",
    type2: "Novel",
    type3: "Drama",
    continueReading: "Continue Reading",
    startReading: "Start Reading",
    // 漫剧是看的不是读的，按钮文案单独一套
    startWatching: "Start Watching",
    continueWatching: "Continue Watching",
    favorite: "Favorite",
    favorited: "Favorited",
    chapterCount: "Total {count} Chapters",
    description: "Description",
    tableOfContents: "Table of Contents",
    publish: "Publish",
    chapter: "Chapter",
    edit: "Edit",
    delete: "Delete",
    workCount: "Works",
    followerCount: "Followers",
    statusPublished: "Published",
    statusDraft: "Draft",
    statusSubscribed: "Subscribed",
    statusPaid: "Locked",
    statusPaidOwn: "Paid",
    statusMemberOnly: "Members",
    statusPrivate: "Private",
    deleteChapterConfirm: {
      title: "Confirm Delete",
      description: "This action cannot be undone. Please confirm again whether to delete this chapter?",
      note: "Note: After deleting this chapter, the chapter and its interaction data will also be deleted.",
      cancel: "Cancel",
      confirm: "Confirm"
    },
  },
  collectionSettings: {
    // 标签后的冒号、两段文字之间的分隔符（按语言用全角 / 半角）
    labelColon: ": ",
    listSep: ", ",
    category: "Category",
    paidSetting: "Drama pricing",
    modifyPrice: "Change price",
    priceModalTitle: "Drama pricing",
    priceOff: "Off (all episodes public)",
    priceOffShort: "Off",
    notFound: "Collection not found",
    back: "Back",
    title: "Basic Info",
    delete: "Delete",
    setFinish: "Mark as Completed",
    edit: "Edit",
    basicInfo: "Basic Info",
    name: "Name",
    collectionName: "Collection Name",
    tags: "Tags",
    description: "Description",
    descriptionInfo: `<span>Collection Description:</span> Used to describe the collection content, helping readers understand the theme and style of the collection. The description will be displayed on the collection detail page.`,
    otherInfo: "Other Info",
    status: "Status",
    publishedChapters: "Published Chapters",
    createdAt: "Created At",
    statusOngoing: "Ongoing",
    statusFinished: "Completed",
    publishedEpisodes: "Published Episodes",
    unitEpisode: "ep",
    privateChapterHint: "({count} ch only visible to you)",
    unitChapter: "ch",
    sampleTitle: "Cultivation Journey Cultivation Journey Cultivation Journey",
    sampleDescription: "New release! Welcome to read my works on FansFans. I hope you enjoy them. Your follows are my motivation for writing, and I will strive to write every story well!",
    finishSuccess: "Successfully marked as completed",
    deleteSuccess: "Deleted successfully",
    finishNotice: {
      title: "Completion Notice",
      description: "To ensure user experience, please confirm that your work has a complete and coherent plot without any unresolved endings before marking it as completed.",
      note: "Note: After marking as completed, the following actions will no longer be available!",
      item1: `1. You will not be able to publish new chapters/episodes, nor modify existing chapters/episodes<br />
      2. You cannot change it back to ongoing`,
      cancel: "Cancel",
      next: "Next"
    },
    confirmFinish: {
      title: "Confirm Completion",
      description: "This action cannot be undone. After completion, you cannot update or modify content, nor change back to ongoing. Please confirm again?",
      updatedChapter: "Updated {count} chapters",
      updatedEpisode: "Updated {count} episodes",
      cancel: "Cancel",
      confirm: "Confirm"
    },
    deleteNotice: {
      title: "Deletion Notice",
      description: "Once deleted, the collection cannot be restored. Are you sure you want to delete?",
      note: "Note: Deleting the collection will also delete all chapters/episodes and interaction data under this collection.",
      cancel: "Cancel",
      next: "Next"
    },
    confirmDelete: {
      title: "Confirm Deletion",
      description: "This action cannot be undone. Please confirm again that you want to delete this collection and all its contents?",
      updatedChapter: "Updated {count} chapters",
      updatedEpisode: "Updated {count} episodes",
      cancel: "Cancel",
      confirm: "Confirm"
    },
    batchPermission: "Batch Permission",
    batchPermTitle: "Batch Edit Chapter Permissions",
    batchPermTitleEpisode: "Batch Edit Episode Permissions",
    batchPermSettings: "Permission Settings",
    batchPermPreview: "Current Chapter Permissions Preview",
    batchPermPreviewEpisode: "Current Episode Permissions Preview",
    batchPermSuccess: "Chapter permissions updated successfully",
    batchPermSuccessEpisode: "Episode permissions updated successfully"
  },
  rank: {
    title: "Ranking",
    sub: "The most popular works and creators right now",
    workRank: "Works",
    userRank: "Creators",
    statNote: "Aggregated from the last 7 days",
    updateNote: "Updated daily at 0:00 (UTC+9)",
    userFans: "Fans",
    userWorks: "Works",
    popularAuthor: "Popular Creators",
    risingAuthor: "Rising Creators",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    all: "All",
    manga: "Comic",
    novel: "Novel",
    anime: "Anime Drama",
    empty: "No works in this category yet",
    loading: "Loading...",
    noMore: "No more"
  },
  notFound: {
    title: "Page not found",
    desc: "The page may have been moved or deleted, or the URL may be incorrect.",
    back: "Back to Home",
    guide: "Guide",
    terms: "Terms",
    pageTitle: "Page Not Found {'|'} FansFans"
  }
};
