import {
  loadGeneratedHome3D,
  saveGeneratedHome3D,
  DEFAULT_HOME_3D_CONFIG,
  type Home3DCustomization,
  type RoomFocus,
} from './home3dService'
import { projectService } from './projectService'
import type { AppTheme } from '../context/ThemeContext'

export interface LanguageOption {
  code: string
  label: string
  nativeName: string
  greeting: string
  micPlaceholder: string
}

export const ASSISTANT_LANGUAGES: LanguageOption[] = [
  {
    code: 'hi-IN',
    label: 'Hindi / Hinglish',
    nativeName: 'हिन्दी',
    greeting: 'Namaste! Main Aashray AI Architect hoon. Aap apni home design requirements bolkar ya likhkar bata sakte hain — jaise "Bedroom kholo", "Kitchen dikhao", ya "3D video tour chalao".',
    micPlaceholder: 'Boliye ya likhiye (e.g. Bedroom ke curtains kholo)...',
  },
  {
    code: 'en-IN',
    label: 'English (India / Global)',
    nativeName: 'English',
    greeting: 'Hello! I am your Aashray AI Architect. Speak or type in any language — ask me to open the 3D home tour, open bedroom curtains, customize TV panels, or plan your home!',
    micPlaceholder: 'Speak or type your requirements...',
  },
  {
    code: 'gu-IN',
    label: 'Gujarati',
    nativeName: 'ગુજરાતી',
    greeting: 'નમસ્તે! હું Aashray AI Architect છું. તમે બોલીને અથવા લખીને તમારા ઘરની ડિઝાઇન, 3D ટૂર, બેડરૂમ કે કિચન બદલી શકો છો.',
    micPlaceholder: 'ગુજરાતીમાં બોલો અથવા લખો...',
  },
  {
    code: 'mr-IN',
    label: 'Marathi',
    nativeName: 'मराठी',
    greeting: 'नमस्कार! मी Aashray AI Architect आहे. तुमच्या घराच्या डिझाइनबद्दल मराठीत बोला किंवा टाइप करा.',
    micPlaceholder: 'मराठीत बोला किंवा लिहा...',
  },
  {
    code: 'ta-IN',
    label: 'Tamil',
    nativeName: 'தமிழ்',
    greeting: 'வணக்கம்! நான் Aashray AI Architect. உங்கள் வீட்டு வடிவமைப்பு தேவைகளை தமிழில் பேசவும் அல்லது தட்டச்சு செய்யவும்.',
    micPlaceholder: 'தமிழில் பேசவும் அல்லது தட்டச்சு செய்யவும்...',
  },
  {
    code: 'te-IN',
    label: 'Telugu',
    nativeName: 'తెలుగు',
    greeting: 'నమస్కారం! నేను Aashray AI Architect. మీ ఇంటి డిజైన్ అవసరాలను తెలుగులో మాట్లాడండి లేదా టైప్ చేయండి.',
    micPlaceholder: 'తెలుగులో మాట్లాడండి లేదా టైప్ చేయండి...',
  },
  {
    code: 'kn-IN',
    label: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    greeting: 'ನಮಸ್ಕಾರ! ನಾನು Aashray AI Architect. ನಿಮ್ಮ ಮನೆಯ ವಿನ್ಯಾಸದ ಅಗತ್ಯಗಳನ್ನು ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
    micPlaceholder: 'ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ...',
  },
  {
    code: 'bn-IN',
    label: 'Bengali',
    nativeName: 'বাংলা',
    greeting: 'নমস্কার! আমি Aashray AI Architect। আপনার বাড়ির ডিজাইনের প্রয়োজন বাংলায় বলুন বা লিখুন।',
    micPlaceholder: 'বাংলায় বলুন বা লিখুন...',
  },
  {
    code: 'pa-IN',
    label: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ Aashray AI Architect ਹਾਂ। ਆਪਣੇ ਘਰ ਦੇ ਡਿਜ਼ਾਈਨ ਬਾਰੇ ਪੰਜਾਬੀ ਵਿੱਚ ਬੋਲੋ ਜਾਂ ਲਿਖੋ।',
    micPlaceholder: 'ਪੰਜਾਬੀ ਵਿੱਚ ਬੋਲੋ ਜਾਂ ਲਿਖੋ...',
  },
  {
    code: 'ml-IN',
    label: 'Malayalam',
    nativeName: 'മലയാളം',
    greeting: 'നമസ്കാരം! ഞാൻ Aashray AI Architect ആണ്. നിങ്ങളുടെ വീടിന്റെ ഡിസൈൻ ആവശ്യങ്ങൾ മലയാളത്തിൽ സംസാരിക്കുകയോ ടൈപ്പ് ചെയ്യുകയോ ചെയ്യുക.',
    micPlaceholder: 'മലയാളത്തിൽ സംസാരിക്കുക...',
  },
  {
    code: 'es-ES',
    label: 'Spanish',
    nativeName: 'Español',
    greeting: '¡Hola! Soy tu Aashray AI Architect. Habla o escribe tus ideas de diseño o abre el tour 3D.',
    micPlaceholder: 'Habla o escribe tus requisitos...',
  },
  {
    code: 'fr-FR',
    label: 'French',
    nativeName: 'Français',
    greeting: 'Bonjour ! Je suis Aashray AI Architect. Parlez ou écrivez pour concevoir votre maison ou lancer la visite 3D.',
    micPlaceholder: 'Parlez ou écrivez vos besoins...',
  },
  {
    code: 'de-DE',
    label: 'German',
    nativeName: 'Deutsch',
    greeting: 'Hallo! Ich bin Aashray AI Architect. Sprechen oder schreiben Sie Ihre Wohnwünsche.',
    micPlaceholder: 'Sprechen oder schreiben Sie...',
  },
  {
    code: 'ar-SA',
    label: 'Arabic',
    nativeName: 'العربية',
    greeting: 'مرحباً! أنا مهندس Aashray الذكي. تحدث أو اكتب متطلبات تصميم منزلك.',
    micPlaceholder: 'تحدث أو اكتب متطلباتك...',
  },
  {
    code: 'ja-JP',
    label: 'Japanese',
    nativeName: '日本語',
    greeting: 'こんにちは！Aashray AI Architectです。理想の住まいのデザインについて話しかけてください。',
    micPlaceholder: '話しかけるか入力してください...',
  },
  {
    code: 'zh-CN',
    label: 'Chinese (Mandarin)',
    nativeName: '中文',
    greeting: '你好！我是 Aashray AI 建筑师。请用语音或文字告诉我您的房屋设计需求。',
    micPlaceholder: '请说话或输入您的需求...',
  },
]

export interface Home3DEventDetail {
  config: Home3DCustomization
  focusRoom?: RoomFocus
  startTour?: boolean
}

export function dispatchHome3DUpdate(detail: Home3DEventDetail): void {
  saveGeneratedHome3D(detail.config)
  window.dispatchEvent(new CustomEvent<Home3DEventDetail>('aashray:3d-update', { detail }))
}

export interface AssistantActionContext {
  navigate: (path: string) => void
  setTheme: (theme: AppTheme) => void
  languageCode: string
  sessionId: string
}

export interface AssistantReplyResult {
  text: string
  actionTaken?: string
  navigateTo?: string
  usedBackend?: boolean
}

export function speakText(text: string, langCode: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const clean = text.replace(/[*#`]/g, '').replace(/\s+/g, ' ').trim()
    const utterance = new SpeechSynthesisUtterance(clean.slice(0, 320))
    utterance.lang = langCode
    utterance.rate = 1.02
    window.speechSynthesis.speak(utterance)
  } catch {
    // Ignore speech synthesis errors on unsupported environments
  }
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    // Ignore
  }
}

export async function processAssistantInput(
  rawText: string,
  ctx: AssistantActionContext
): Promise<AssistantReplyResult> {
  const q = rawText.toLowerCase().trim()
  const isHindi = ctx.languageCode.startsWith('hi')
  const isGuj = ctx.languageCode.startsWith('gu')

  const current3D = loadGeneratedHome3D() || { ...DEFAULT_HOME_3D_CONFIG }
  let updated3D = { ...current3D }
  let mutated3D = false
  let focusRoom: RoomFocus | undefined
  let startTour = false
  let targetRoute: string | undefined
  const actions: string[] = []

  // 1. Theme voice commands
  if (q.includes('light mode') || q.includes('day mode') || q.includes('लाइट मोड') || q.includes('લાઇટ મોડ')) {
    ctx.setTheme('light')
    actions.push('Switched to Light Mode')
  } else if (q.includes('dark mode') || q.includes('night mode') || q.includes('डार्क मोड') || q.includes('ડાર્ક મોડ')) {
    ctx.setTheme('dark')
    actions.push('Switched to Dark Mode')
  }

  // 2. 3D Customization commands (Curtains, Bedsheets, TV Panel)
  if (q.includes('tv panel') || q.includes('tv wall') || q.includes('टीवी')) {
    if (q.includes('marble') || q.includes('black') || q.includes('dark') || q.includes('मार्बल')) {
      updated3D.tvPanelStyle = 'marble'
      actions.push('TV Panel → Dark Marble + LED')
    } else if (q.includes('ivory') || q.includes('white') || q.includes('सफेद')) {
      updated3D.tvPanelStyle = 'ivory'
      actions.push('TV Panel → Minimalist Ivory')
    } else if (q.includes('charcoal') || q.includes('grey') || q.includes('gray')) {
      updated3D.tvPanelStyle = 'charcoal'
      actions.push('TV Panel → Charcoal Slate')
    } else {
      updated3D.tvPanelStyle = 'walnut'
      actions.push('TV Panel → Fluted Walnut')
    }
    mutated3D = true
    focusRoom = 'living'
  }

  if (q.includes('bedsheet') || q.includes('bed sheet') || q.includes('duvet') || q.includes('chadar') || q.includes('चादर') || q.includes('ચાદર')) {
    if (q.includes('gold') || q.includes('champagne') || q.includes('yellow')) {
      updated3D.bedsheetColor = '#C5A46D'
      actions.push('Bedsheet → Champagne Gold')
    } else if (q.includes('green') || q.includes('sage')) {
      updated3D.bedsheetColor = '#4D7C6A'
      actions.push('Bedsheet → Sage Green')
    } else if (q.includes('terracotta') || q.includes('red') || q.includes('orange') || q.includes('brown')) {
      updated3D.bedsheetColor = '#A85D44'
      actions.push('Bedsheet → Terracotta')
    } else if (q.includes('blue') || q.includes('navy') || q.includes('slate')) {
      updated3D.bedsheetColor = '#2B3A4A'
      actions.push('Bedsheet → Midnight Slate')
    } else {
      updated3D.bedsheetColor = '#EAE4D7'
      actions.push('Bedsheet → Crisp Ivory')
    }
    mutated3D = true
    focusRoom = 'bedroom'
  }

  if (q.includes('curtain') || q.includes('curtains') || q.includes('parda') || q.includes('parde') || q.includes('पर्द') || q.includes('પડદા')) {
    if (q.includes('close') || q.includes('band') || q.includes('बंद') || q.includes('બંધ')) {
      updated3D.curtainsOpen = false
      actions.push('Closed Bedroom Curtains')
    } else {
      updated3D.curtainsOpen = true
      actions.push('Opened Bedroom Curtains')
    }
    if (q.includes('gold') || q.includes('champagne')) updated3D.curtainColor = '#D6B882'
    else if (q.includes('green')) updated3D.curtainColor = '#1D4D3F'
    else if (q.includes('taupe') || q.includes('brown')) updated3D.curtainColor = '#9A8B7A'
    else if (q.includes('charcoal') || q.includes('black')) updated3D.curtainColor = '#353B38'
    else if (q.includes('ivory') || q.includes('white')) updated3D.curtainColor = '#F5EFE2'
    mutated3D = true
    focusRoom = 'bedroom'
  }

  // 3. Room / Tour commands
  if (
    q.includes('video tour') ||
    q.includes('home tour') ||
    q.includes('walkthrough') ||
    q.includes('main door') ||
    q.includes('pura ghar') ||
    q.includes('पूरा घर') ||
    q.includes('मेन डोर') ||
    q.includes('tour chalao') ||
    q.includes('3d ghar')
  ) {
    updated3D.roofOpen = true
    updated3D.mainDoorOpen = true
    mutated3D = true
    startTour = true
    targetRoute = '/dashboard/viewer'
    actions.push('Starting Main Door 3D Home Video Walkthrough')
  } else if (q.includes('bedroom') || q.includes('बेडरूम') || q.includes('બેડરૂમ')) {
    updated3D.roofOpen = true
    updated3D.bedroomDoorOpen = true
    updated3D.curtainsOpen = true
    mutated3D = true
    focusRoom = 'bedroom'
    targetRoute = '/dashboard/viewer'
    actions.push('Opening Bedroom Door & Curtains in 3D')
  } else if (q.includes('kitchen') || q.includes('rasoi') || q.includes('रसोई') || q.includes('किचन') || q.includes('રસોડ')) {
    updated3D.roofOpen = true
    updated3D.kitchenDoorOpen = true
    updated3D.kitchenCabinetsOpen = true
    mutated3D = true
    focusRoom = 'kitchen'
    targetRoute = '/dashboard/viewer'
    actions.push('Opening Kitchen Door, Cabinets & Lights in 3D')
  } else if (q.includes('living') || q.includes('sofa') || q.includes('लिविंग')) {
    updated3D.roofOpen = true
    updated3D.mainDoorOpen = true
    mutated3D = true
    focusRoom = 'living'
    targetRoute = '/dashboard/viewer'
    actions.push('Focusing Living Lounge & TV Panel in 3D')
  } else if (q.includes('3d') || q.includes('viewer') || q.includes('model')) {
    targetRoute = '/dashboard/viewer'
    actions.push('Opened 3D Home Viewer')
  }

  if (mutated3D) {
    dispatchHome3DUpdate({ config: updated3D, focusRoom, startTour })
    if (!targetRoute) targetRoute = '/dashboard/viewer'
  }

  // 4. Create project by voice
  if (q.includes('create project') || q.includes('new project') || q.includes('naya project') || q.includes('नया प्रोजेक्ट')) {
    const cleanedTitle =
      rawText
        .replace(/create project|new project|naya project|नया प्रोजेक्ट|banao|बनाओ/gi, '')
        .trim() || 'Voice Designed Dream Home'
    projectService.create({
      title: cleanedTitle,
      description: `Created by voice command (${ctx.languageCode}): "${rawText}"`,
      property_type: 'villa',
    })
    targetRoute = '/dashboard/projects'
    actions.push(`Created Project "${cleanedTitle}"`)
  }

  // 5. Studio navigation by voice
  if (!targetRoute) {
    if (q.includes('ai studio') || q.includes('upload photo') || q.includes('photo') || q.includes('फोटो') || q.includes('ફોટો')) {
      targetRoute = '/dashboard/ai-studio'
      actions.push('Opened AI Design Studio')
    } else if (q.includes('interior') || q.includes('इंटीरियर')) {
      targetRoute = '/dashboard/interior'
      actions.push('Opened Interior Studio')
    } else if (q.includes('exterior') || q.includes('facade') || q.includes('एक्सटीरियर')) {
      targetRoute = '/dashboard/exterior'
      actions.push('Opened Exterior Studio')
    } else if (q.includes('vastu') || q.includes('वास्तु') || q.includes('વાસ્તુ')) {
      targetRoute = '/dashboard/vastu'
      actions.push('Opened Vastu Assistant')
    } else if (q.includes('garden') || q.includes('balcony') || q.includes('गार्डन') || q.includes('બગીચો')) {
      targetRoute = '/dashboard/garden'
      actions.push('Opened Garden Designer')
    } else if (q.includes('project') || q.includes('प्रोजेक्ट')) {
      targetRoute = '/dashboard/projects'
      actions.push('Opened My Projects')
    } else if (q.includes('setting') || q.includes('सेटिंग')) {
      targetRoute = '/dashboard/settings'
      actions.push('Opened Settings')
    }
  }

  if (targetRoute) {
    ctx.navigate(targetRoute)
  }

  if (actions.length > 0) {
    const summary = actions.join(' · ')
    const reply = isHindi
      ? `Done! Maine aapka kaam kar diya: **${summary}**. Agar aur koi change chahiye (jaise bedsheet, curtains, TV panel, ya koi aur room), toh bas bolkar batayein!`
      : isGuj
      ? `થઈ ગયું! મેં **${summary}** અપડેટ કરી દીધું છે. બીજું કોઈ ફેરફાર કરવો હોય તો બોલીને કહો!`
      : `Done! Executed: **${summary}**. Tell me anytime if you want to adjust curtains, bedsheets, TV panel, lighting, or jump to another studio.`
    return { text: reply, actionTaken: summary, navigateTo: targetRoute }
  }

  // 6. Otherwise call Backend Gemini AI API with language instruction
  try {
    const apiUrl = import.meta.env.VITE_API_URL || ''
    const langObj = ASSISTANT_LANGUAGES.find((l) => l.code === ctx.languageCode)
    const promptWithLang = langObj
      ? `[Please respond naturally in ${langObj.label} (${langObj.nativeName})]: ${rawText}`
      : rawText

    const res = await fetch(`${apiUrl}/api/v1/chat/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: ctx.sessionId, content: promptWithLang }),
    })
    if (!res.ok) throw new Error('API unavailable')
    const data = await res.json()
    return { text: data.message, usedBackend: true }
  } catch {
    return {
      text: buildMultilingualFallback(rawText, ctx.languageCode),
      usedBackend: false,
    }
  }
}

function buildMultilingualFallback(input: string, langCode: string): string {
  const q = input.toLowerCase()
  const isHindi = langCode.startsWith('hi')
  const isGuj = langCode.startsWith('gu')

  if (q.includes('vastu') || q.includes('वास्तु') || q.includes('વાસ્તુ')) {
    if (isHindi) {
      return `**Vastu Margdarshan (Traditional Guidance)** 🧭\n\n- **Main Door:** North, North-East ya East direction shubh maani jaati hai.\n- **Kitchen:** South-East (Agni kon) sabse upyukt hai.\n- **Master Bedroom:** South-West sthirta ke liye accha hai.\n- **Pooja Room:** North-East corner.\n\n*Note: Vastu paramparik margdarshan hai. Backend me GEMINI_API_KEY lagane par AI aapke exact floorplan ke hisaab se salah dega.*`
    }
    return `**Vastu Guidance** 🧭\n\n- **Main Entrance:** North, North-East, or East\n- **Kitchen:** South-East\n- **Master Bedroom:** South-West\n- **Prayer Room:** North-East\n\n*Note: Vastu is presented as traditional architectural guidance. Connect backend GEMINI_API_KEY for tailored Gemini AI guidance.*`
  }

  if (isHindi) {
    return `**Aashray AI Architect** 👷\n\nAapki requirement ("${input}") note kar li hai! Main aapki kaise madad kar sakta hoon:\n- **"Open 3D Home Tour"** bolein → Main door open hokar poore ghar ka video tour chalega\n- **"Bedroom kholo"** ya **"Kitchen dikhao"** bolein → 3D room doors & curtains khulenge\n- **"TV panel marble karo"** ya **"Bedsheet gold karo"** bolein → Live 3D design badlega\n- **"Upload photo"** bolein → AI Studio me ghar ki photo upload karke 3D concept banega\n\n*(Full live AI answers ke liye backend me GEMINI_API_KEY configure karein.)*`
  }

  if (isGuj) {
    return `**Aashray AI Architect** 👷\n\nતમારી જરૂરિયાત ("${input}") નોંધાઈ ગઈ છે! તમે બોલી શકો છો:\n- **"Open 3D Home Tour"** → મેઇન ડોર ખુલીને 3D ઘરનો વિડિયો ટૂર ચાલશે\n- **"Bedroom kholo"** અથવા **"Kitchen dikhao"** → 3D રૂમ એનિમેશન ચાલશે\n- **"AI Studio kholo"** → ઘરના ફોટા પરથી 3D મોડેલ બનશે\n\n*(લાઇવ Gemini AI જવાબો માટે backend માં GEMINI_API_KEY સેટ કરો.)*`
  }

  return `**Aashray AI Architect** 👷\n\nI understood your request: **"${input}"**.\n\nYou can ask me about interior/exterior design, Vastu, lighting, or use **Voice Commands** right now:\n- Say **"Open Main Door Video Tour"** to walk inside the 3D home\n- Say **"Bedroom"** or **"Kitchen"** to animate room doors, curtains & cabinets\n- Say **"TV panel marble"**, **"Bedsheet gold"**, or **"Dark / Light mode"**\n- Say **"Open AI Studio"** to upload house photos and build your 3D concept\n\n*Note: Connect the backend with \`GEMINI_API_KEY\` for full live Gemini AI conversations in all languages.*`
}
