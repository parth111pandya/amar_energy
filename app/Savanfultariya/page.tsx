'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Phone,
  Mail,
  MapPin,
  Download,
  Share2,
  Copy,
  Check,
  RotateCw,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  FileText,
  Globe,
  Youtube,
  Navigation,
  Languages,
} from 'lucide-react'

type Lang = 'en' | 'gu' | 'hi'

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'hi', label: 'हिन्दी' },
]

const TRANSLATIONS: Record<
  Lang,
  {
    name: string
    company: string
    taglineTop: string
    cardLocationLine1: string
    cardLocationLine2: string
    backHeadline: string
    backSub: string
    front: string
    back: string
    flipCard: string
    call: string
    whatsapp: string
    email: string
    saveContact: string
    saved: string
    share: string
    copied: string
    brochureLabel: string
    catalogueTitle: string
    download: string
    contactDetailsTitle: string
    contactDetailsSubtitle: string
    phoneLabel: string
    emailLabel: string
    locationLabel: string
    copy: string
    map: string
    watchVideo: string
    photoGallery: string
    viewAll: string
    findUs: string
    directions: string
    visitWebsite: string
    whatsappMsg: string
    addressFull: string
  }
> = {
  en: {
    name: 'Savan Fultariya',
    company: 'Amar Energy Industries',
    taglineTop: 'Manufacturers · Morbi, Gujarat',
    cardLocationLine1: 'Shakt Sanal, Morbi – 363 641',
    cardLocationLine2: 'Gujarat, India',
    backHeadline: 'Manufacturers of Solar Water Heaters',
    backSub: 'Morbi, Gujarat · 10+ Years of Solar Expertise',
    front: 'Front',
    back: 'Back',
    flipCard: 'Flip card',
    call: 'Call',
    whatsapp: 'WhatsApp',
    email: 'Email',
    saveContact: 'Save Contact',
    saved: 'Saved!',
    share: 'Share',
    copied: 'Copied',
    brochureLabel: 'Brochure · PDF (4.4 MB)',
    catalogueTitle: 'AMAR Solar E-Catalogue',
    download: 'Download',
    contactDetailsTitle: 'Contact Details',
    contactDetailsSubtitle: 'Amar Energy Industries Solar Water Heating Systems',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    locationLabel: 'Location',
    copy: 'Copy',
    map: 'Map',
    watchVideo: 'Watch Video',
    photoGallery: 'Photo Gallery',
    viewAll: 'View All',
    findUs: 'Find Us',
    directions: 'Directions',
    visitWebsite: 'Visit Amar Energy Industries Website',
    whatsappMsg: 'Hello Savan, I would like to enquire about AMAR Solar Water Heaters.',
    addressFull:
      '"ENERGY FARM", Sanala-Ghunda Road, Near Lake, Shakt Sanal, MORBI – 363 641, Gujarat, India',
  },
  gu: {
    name: 'સાવન ફૂલતરિયા',
    company: 'અમર એનર્જી ઇન્ડસ્ટ્રીઝ',
    taglineTop: 'મેન્યુફેક્ચરર્સ · મોરબી, ગુજરાત',
    cardLocationLine1: 'શક્ત શનાળા, મોરબી – ૩૬૩ ૬૪૧',
    cardLocationLine2: 'ગુજરાત, ભારત',
    backHeadline: 'સોલાર વોટર હીટરના મેન્યુફેક્ચરર્સ',
    backSub: 'મોરબી, ગુજરાત · ૧૦+ વર્ષનો સોલાર અનુભવ',
    front: 'આગળ',
    back: 'પાછળ',
    flipCard: 'કાર્ડ ફેરવો',
    call: 'કૉલ',
    whatsapp: 'વોટ્સએપ',
    email: 'ઈમેઈલ',
    saveContact: 'સેવ કરો',
    saved: 'સેવ થયું!',
    share: 'શેર',
    copied: 'કૉપી',
    brochureLabel: 'બ્રોશર · PDF (4.4 MB)',
    catalogueTitle: 'અમર સોલાર ઈ-કેટેલોગ',
    download: 'ડાઉનલોડ',
    contactDetailsTitle: 'સંપર્ક વિગતો',
    contactDetailsSubtitle: 'અમર એનર્જી ઇન્ડસ્ટ્રીઝ સોલાર વોટર હીટિંગ સિસ્ટમ્સ',
    phoneLabel: 'ફોન',
    emailLabel: 'ઈમેઈલ',
    locationLabel: 'સરનામું',
    copy: 'કૉપી',
    map: 'નકશો',
    watchVideo: 'વિડિયો જુઓ',
    photoGallery: 'ફોટો ગેલેરી',
    viewAll: 'બધા જુઓ',
    findUs: 'અમને શોધો',
    directions: 'દિશા',
    visitWebsite: 'અમર એનર્જી ઇન્ડસ્ટ્રીઝ વેબસાઇટ જુઓ',
    whatsappMsg: 'નમસ્તે સાવનભાઈ, મને AMAR સોલાર વોટર હીટર વિશે માહિતી જોઈએ છે.',
    addressFull:
      '"એનર્જી ફાર્મ", સનાળા-ઘુંડા રોડ, તળાવ પાસે, શક્ત શનાળા, મોરબી – ૩૬૩ ૬૪૧, ગુજરાત, ભારત',
  },
  hi: {
    name: 'सावन फूलतरिया',
    company: 'अमर एनर्जी इंडस्ट्रीज',
    taglineTop: 'मैन्युफैक्चरर्स · मोरबी, गुजरात',
    cardLocationLine1: 'शक्त सनाला, मोरबी – 363 641',
    cardLocationLine2: 'गुजरात, भारत',
    backHeadline: 'सोलर वॉटर हीटर के मैन्युफैक्चरर्स',
    backSub: 'मोरबी, गुजरात · 10+ वर्षों का सोलर अनुभव',
    front: 'आगे',
    back: 'पीछे',
    flipCard: 'कार्ड पलटें',
    call: 'कॉल',
    whatsapp: 'व्हाट्सऐप',
    email: 'ईमेल',
    saveContact: 'सेव करें',
    saved: 'सेव हुआ!',
    share: 'शेयर',
    copied: 'कॉपी',
    brochureLabel: 'ब्रोशर · PDF (4.4 MB)',
    catalogueTitle: 'अमर सोलर ई-कैटलॉग',
    download: 'डाउनलोड',
    contactDetailsTitle: 'संपर्क विवरण',
    contactDetailsSubtitle: 'अमर एनर्जी इंडस्ट्रीज सोलर वॉटर हीटिंग सिस्टम्स',
    phoneLabel: 'फ़ोन',
    emailLabel: 'ईमेल',
    locationLabel: 'पता',
    copy: 'कॉपी',
    map: 'मैप',
    watchVideo: 'वीडियो देखें',
    photoGallery: 'फ़ोटो गैलरी',
    viewAll: 'सभी देखें',
    findUs: 'हमारा स्थान',
    directions: 'दिशा',
    visitWebsite: 'अमर एनर्जी इंडस्ट्रीज वेबसाइट देखें',
    whatsappMsg: 'नमस्ते सावन जी, मुझे AMAR सोलर वॉटर हीटर के बारे में जानकारी चाहिए।',
    addressFull:
      '"एनर्जी फार्म", सनाला-घुंडा रोड, तालाब के पास, शक्त सनाला, मोरबी – 363 641, गुजरात, भारत',
  },
}

const PHONE_DISPLAY = '+91 99784 10572'
const PHONE_TEL = '+919978410572'
const WHATSAPP_NUMBER = '919978410572'
const EMAIL = 'morbi_solar@yahoo.com'
const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4004.3377558431484!2d70.8065250756515!3d22.779254179345017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959f2c98d3137c7%3A0x634bb9329b48c07a!2sAmar%20Energy%20Industries!5e1!3m2!1sen!2sae!4v1781472838140!5m2!1sen!2sae'
const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=22.7792541,70.8065251'

// No YouTube URL exists in this repository yet — paste your link here to switch from the local video.
const YOUTUBE_URL = ''

// Verified ISO/IEC 18004 QR Code (Version 3-L, 29x29, mask 6) encoding:
// https://www.amarenergy.com/Savanfultariya
const QR_PATH_DATA =
  'M0,0h7v1h-7zM8,0h4v1h-4zM13,0h2v1h-2zM18,0h1v1h-1zM20,0h1v1h-1zM22,0h7v1h-7zM0,1h1v1h-1zM6,1h1v1h-1zM11,1h4v1h-4zM17,1h1v1h-1zM19,1h1v1h-1zM22,1h1v1h-1zM28,1h1v1h-1zM0,2h1v1h-1zM2,2h3v1h-3zM6,2h1v1h-1zM9,2h1v1h-1zM11,2h1v1h-1zM13,2h3v1h-3zM18,2h2v1h-2zM22,2h1v1h-1zM24,2h3v1h-3zM28,2h1v1h-1zM0,3h1v1h-1zM2,3h3v1h-3zM6,3h1v1h-1zM10,3h2v1h-2zM13,3h1v1h-1zM17,3h1v1h-1zM19,3h1v1h-1zM22,3h1v1h-1zM24,3h3v1h-3zM28,3h1v1h-1zM0,4h1v1h-1zM2,4h3v1h-3zM6,4h1v1h-1zM10,4h3v1h-3zM16,4h4v1h-4zM22,4h1v1h-1zM24,4h3v1h-3zM28,4h1v1h-1zM0,5h1v1h-1zM6,5h1v1h-1zM9,5h1v1h-1zM11,5h1v1h-1zM13,5h1v1h-1zM16,5h1v1h-1zM18,5h1v1h-1zM20,5h1v1h-1zM22,5h1v1h-1zM28,5h1v1h-1zM0,6h7v1h-7zM8,6h1v1h-1zM10,6h1v1h-1zM12,6h1v1h-1zM14,6h1v1h-1zM16,6h1v1h-1zM18,6h1v1h-1zM20,6h1v1h-1zM22,6h7v1h-7zM8,7h2v1h-2zM12,7h3v1h-3zM16,7h1v1h-1zM0,8h2v1h-2zM3,8h2v1h-2zM6,8h1v1h-1zM9,8h1v1h-1zM12,8h1v1h-1zM14,8h1v1h-1zM16,8h2v1h-2zM19,8h1v1h-1zM22,8h1v1h-1zM28,8h1v1h-1zM0,9h2v1h-2zM4,9h2v1h-2zM7,9h2v1h-2zM10,9h1v1h-1zM13,9h3v1h-3zM17,9h3v1h-3zM23,9h2v1h-2zM26,9h2v1h-2zM0,10h1v1h-1zM2,10h3v1h-3zM6,10h1v1h-1zM9,10h1v1h-1zM12,10h1v1h-1zM14,10h3v1h-3zM20,10h2v1h-2zM23,10h1v1h-1zM26,10h1v1h-1zM1,11h4v1h-4zM7,11h1v1h-1zM14,11h1v1h-1zM17,11h1v1h-1zM19,11h1v1h-1zM21,11h2v1h-2zM25,11h1v1h-1zM28,11h1v1h-1zM4,12h1v1h-1zM6,12h1v1h-1zM9,12h2v1h-2zM15,12h1v1h-1zM19,12h1v1h-1zM22,12h2v1h-2zM28,12h1v1h-1zM0,13h4v1h-4zM5,13h1v1h-1zM7,13h1v1h-1zM9,13h2v1h-2zM12,13h1v1h-1zM15,13h4v1h-4zM22,13h1v1h-1zM24,13h5v1h-5zM0,14h1v1h-1zM2,14h1v1h-1zM4,14h6v1h-6zM13,14h1v1h-1zM15,14h2v1h-2zM19,14h2v1h-2zM23,14h1v1h-1zM26,14h1v1h-1zM28,14h1v1h-1zM4,15h1v1h-1zM8,15h1v1h-1zM10,15h1v1h-1zM12,15h1v1h-1zM15,15h1v1h-1zM21,15h4v1h-4zM26,15h1v1h-1zM28,15h1v1h-1zM0,16h1v1h-1zM2,16h1v1h-1zM6,16h1v1h-1zM8,16h2v1h-2zM11,16h3v1h-3zM15,16h1v1h-1zM18,16h1v1h-1zM20,16h1v1h-1zM25,16h1v1h-1zM0,17h1v1h-1zM4,17h1v1h-1zM9,17h3v1h-3zM15,17h1v1h-1zM18,17h3v1h-3zM24,17h1v1h-1zM26,17h2v1h-2zM0,18h2v1h-2zM3,18h2v1h-2zM6,18h2v1h-2zM9,18h1v1h-1zM12,18h5v1h-5zM19,18h4v1h-4zM25,18h1v1h-1zM28,18h1v1h-1zM0,19h2v1h-2zM5,19h1v1h-1zM7,19h1v1h-1zM10,19h2v1h-2zM13,19h1v1h-1zM15,19h2v1h-2zM21,19h1v1h-1zM23,19h4v1h-4zM0,20h2v1h-2zM3,20h1v1h-1zM5,20h2v1h-2zM9,20h1v1h-1zM11,20h1v1h-1zM13,20h1v1h-1zM16,20h1v1h-1zM20,20h8v1h-8zM8,21h2v1h-2zM12,21h4v1h-4zM20,21h1v1h-1zM24,21h2v1h-2zM0,22h7v1h-7zM11,22h1v1h-1zM13,22h1v1h-1zM15,22h2v1h-2zM18,22h3v1h-3zM22,22h1v1h-1zM24,22h2v1h-2zM0,23h1v1h-1zM6,23h1v1h-1zM10,23h4v1h-4zM16,23h2v1h-2zM19,23h2v1h-2zM24,23h1v1h-1zM27,23h2v1h-2zM0,24h1v1h-1zM2,24h3v1h-3zM6,24h1v1h-1zM8,24h1v1h-1zM11,24h3v1h-3zM15,24h2v1h-2zM19,24h7v1h-7zM27,24h1v1h-1zM0,25h1v1h-1zM2,25h3v1h-3zM6,25h1v1h-1zM8,25h3v1h-3zM13,25h4v1h-4zM18,25h1v1h-1zM20,25h2v1h-2zM23,25h1v1h-1zM28,25h1v1h-1zM0,26h1v1h-1zM2,26h3v1h-3zM6,26h1v1h-1zM10,26h4v1h-4zM15,26h2v1h-2zM18,26h1v1h-1zM23,26h2v1h-2zM26,26h3v1h-3zM0,27h1v1h-1zM6,27h1v1h-1zM8,27h1v1h-1zM10,27h2v1h-2zM15,27h1v1h-1zM22,27h2v1h-2zM25,27h2v1h-2zM28,27h1v1h-1zM0,28h7v1h-7zM8,28h3v1h-3zM14,28h3v1h-3zM19,28h4v1h-4zM24,28h2v1h-2z'

const GALLERY_PHOTOS = [
  { src: '/gallery-mic8142.jpg', alt: 'AMAR Solar Water Heater — Front Profile' },
  { src: '/gallery-mic8158.jpg', alt: 'AMAR Solar Water Heater — Side Profile View' },
  { src: '/gallery-mic8160.jpg', alt: 'AMAR Solar Water Heater — Front View' },
  { src: '/gallery-mic8141.jpg', alt: 'AMAR Solar Water Heater — Rooftop Installation' },
  { src: '/gallery-mic8154.jpg', alt: 'AMAR Solar Water Heater — Vacuum Tubes' },
  { src: '/gallery-mic8159.jpg', alt: 'AMAR Solar Water Heater — Full System' },
  { src: '/banner-1.jpg', alt: 'AMAR Solar Water Heater — Field Installation' },
  { src: '/banner-2.jpg', alt: 'AMAR Solar Water Heater — Product Detail' },
]

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  )
  return match ? match[1] : null
}

export default function SavanFultariyaPage() {
  const [lang, setLang] = useState<Lang>('en')
  const [isFlipped, setIsFlipped] = useState(false)
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState<'phone' | 'email' | 'link' | null>(null)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [playingVideo, setPlayingVideo] = useState(false)

  const t = TRANSLATIONS[lang]
  const youtubeId = getYouTubeId(YOUTUBE_URL)
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.whatsappMsg
  )}`

  const copyValue = async (text: string, type: 'phone' | 'email' | 'link') => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(type)
    setTimeout(() => setCopied((c) => (c === type ? null : c)), 2000)
  }

  const saveContact = () => {
    const pageUrl = typeof window !== 'undefined' ? window.location.href : ''
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Fultariya;Savan;;;',
      'FN:Savan Fultariya',
      'ORG:Amar Energy Industries',
      `TEL;TYPE=CELL,VOICE:${PHONE_TEL}`,
      `EMAIL;TYPE=WORK,INTERNET:${EMAIL}`,
      'ADR;TYPE=WORK:;;"ENERGY FARM", Sanala-Ghunda Road, Near Lake, Shakt Sanal;Morbi;Gujarat;363641;India',
      pageUrl ? `URL:${pageUrl}` : '',
      'NOTE:Manufacturers & Exporters of Solar Water Heating Systems',
      'END:VCARD',
    ]
      .filter(Boolean)
      .join('\r\n')

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Savan-Fultariya.vcf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const shareCard = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Savan Fultariya — Amar Energy Industries',
          text: `Amar Energy Industries · ${PHONE_DISPLAY}`,
          url,
        })
        return
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return
      }
    }
    await copyValue(url, 'link')
  }

  return (
    <div lang={lang} className="min-h-dvh bg-[#f4f6fa] text-[#141e30] py-7 sm:py-10 px-4">
      <div className="max-w-[560px] mx-auto space-y-5">
        {/* Multi-Language Toggle */}
        <div className="flex justify-center sm:justify-end">
          <div
            role="group"
            aria-label="Select language"
            className="inline-flex items-center gap-0.5 bg-white rounded-full border border-slate-200 p-1 shadow-sm"
          >
            <span className="pl-2 pr-1 text-slate-400 flex items-center" aria-hidden="true">
              <Languages className="w-3.5 h-3.5" />
            </span>
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                aria-pressed={lang === item.code}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${lang === item.code
                  ? 'bg-[#141e30] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#141e30] hover:bg-slate-50'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top Centered Brand & Identity Header */}
        <header className="text-center flex flex-col items-center">
          <div className="w-[168px] sm:w-[190px] mb-2">
            <Image
              src="/amar-solar-logo.png"
              alt="AMAR Solar Water Heating Systems"
              width={380}
              height={169}
              priority
              className="w-full h-auto object-contain"
            />
          </div>
          <h1 className="text-[26px] sm:text-3xl font-extrabold tracking-tight text-[#111827]">
            {t.name}
          </h1>
          <p className="text-sm font-medium text-slate-600 mt-0.5">
            {t.company}
          </p>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#dc2626] mt-1">
            {t.taglineTop}
          </p>
        </header>

        {/* Front / Back Switcher + Flip Card Button */}
        <div className="flex items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Card side"
            className="inline-flex items-center bg-white rounded-xl border border-slate-200 p-1 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isFlipped}
              onClick={() => setIsFlipped(false)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${!isFlipped
                ? 'bg-[#141e30] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#141e30]'
                }`}
            >
              {t.front}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isFlipped}
              onClick={() => setIsFlipped(true)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${isFlipped
                ? 'bg-[#141e30] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#141e30]'
                }`}
            >
              {t.back}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#dc2626]" />
            {t.flipCard}
          </button>
        </div>

        {/* 3D Flippable Business Card */}
        <div style={{ perspective: '1400px' }}>
          <div
            onClick={() => setIsFlipped((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-label={isFlipped ? 'Show front of business card' : 'Show back of business card'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setIsFlipped((prev) => !prev)
              }
            }}
            className="relative w-full aspect-[1.62/1] sm:aspect-[1.78/1] cursor-pointer transition-transform duration-700 ease-out"
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* FRONT FACE */}
            <div
              className="absolute inset-0 bg-white rounded-2xl border border-slate-100 shadow-[0_14px_38px_-12px_rgba(20,30,48,0.16)] overflow-hidden flex flex-col justify-between p-4 sm:p-7"
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            >
              <div className="flex-1 flex items-center justify-between gap-3 sm:gap-6 min-h-0">
                {/* Left Column: Logo + QR Code */}
                <div className="flex flex-col items-center justify-between h-full py-0.5 sm:py-1 w-[38%] sm:w-[40%] flex-shrink-0">
                  <div className="w-full max-w-[165px]">
                    <Image
                      src="/amar-solar-logo.png"
                      alt="AMAR Solar"
                      width={330}
                      height={147}
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  {/* Framed Double-Border QR Code */}
                  <div className="p-[2px] border border-[#dc2626] bg-white mt-1 sm:mt-2 shadow-sm">
                    <div className="p-[2px] border border-[#dc2626]/50 bg-white">
                      <svg
                        viewBox="-1 -1 31 31"
                        className="w-[70px] h-[70px] sm:w-[104px] sm:h-[104px] block"
                        role="img"
                        aria-label="QR code to open Savan Fultariya digital business card"
                        shapeRendering="crispEdges"
                      >
                        <rect x="-1" y="-1" width="31" height="31" fill="#ffffff" />
                        <path d={QR_PATH_DATA} fill="#111827" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Right Column: Name, Subtitle, Contact Rows */}
                <div className="flex flex-col items-end justify-between h-full py-0.5 sm:py-1 text-right flex-1 min-w-0">
                  <div>
                    <h2 className="text-[14px] sm:text-[21px] font-extrabold uppercase tracking-wide text-[#111827] leading-tight">
                      {t.name}
                    </h2>
                    <p className="text-[10px] sm:text-[13px] font-medium text-slate-600 mt-0.5">
                      {t.company}
                    </p>
                    <div className="ml-auto mt-1.5 sm:mt-2 h-[3px] w-16 sm:w-28 rounded-full bg-[#dc2626]" />
                  </div>

                  <div className="space-y-1.5 sm:space-y-2.5 w-full">
                    <div className="flex items-center justify-end gap-2 sm:gap-2.5">
                      <div className="text-[9.5px] sm:text-[12px] font-medium text-slate-700 leading-tight">
                        <p>{t.cardLocationLine1}</p>
                        <p className="text-slate-500">{t.cardLocationLine2}</p>
                      </div>
                      <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 sm:gap-2.5">
                      <span className="text-[10px] sm:text-[12.5px] font-semibold text-slate-800 whitespace-nowrap">
                        {PHONE_DISPLAY}
                      </span>
                      <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 sm:gap-2.5">
                      <span className="text-[9.5px] sm:text-[12px] font-medium text-slate-700 truncate">
                        {EMAIL}
                      </span>
                      <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Signature Bottom Dual-Color Slanted Bar */}
              <div className="mt-3 sm:mt-4 flex items-stretch gap-1.5 h-2.5 sm:h-3.5 w-full">
                <div
                  className="bg-[#141e30] h-full flex-[1.3]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)' }}
                />
                <div
                  className="bg-[#dc2626] h-full flex-1"
                  style={{ clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%)' }}
                />
              </div>
            </div>

            {/* BACK FACE */}
            <div
              className="absolute inset-0 bg-white rounded-2xl border border-slate-100 shadow-[0_14px_38px_-12px_rgba(20,30,48,0.16)] overflow-hidden flex flex-col items-center justify-center px-10 sm:px-16 text-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              {/* Left angled ribbon accent */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-5 sm:w-8 h-[56%] bg-[#dc2626]"
                style={{ clipPath: 'polygon(0 0, 100% 18%, 100% 82%, 0 100%)' }}
              />
              {/* Right angled ribbon accent */}
              <div
                aria-hidden="true"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-5 sm:w-8 h-[56%] bg-[#dc2626]"
                style={{ clipPath: 'polygon(0 18%, 100% 0, 100% 100%, 0 82%)' }}
              />

              <div className="w-[180px] sm:w-[240px]">
                <Image
                  src="/amar-solar-logo.png"
                  alt="AMAR Solar Water Heating Systems"
                  width={480}
                  height={214}
                  className="w-full h-auto object-contain"
                />
              </div>
              <p className="mt-3 sm:mt-4 text-xs sm:text-base font-bold text-[#141e30] tracking-wide">
                {t.backHeadline}
              </p>
              <p className="mt-1 text-[10px] sm:text-xs font-medium text-slate-500">
                {t.backSub}
              </p>
            </div>
          </div>
        </div>

        {/* Action Button Row (matching reference style) */}
        <section
          aria-label="Quick actions"
          className="grid grid-cols-3 sm:grid-cols-5 gap-2.5"
        >
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#141e30] hover:bg-[#1e2c45] active:scale-95 text-white text-xs sm:text-[13px] font-bold shadow-sm transition-all min-h-[46px]"
          >
            <Phone className="w-4 h-4 flex-shrink-0" />
            {t.call}
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-white hover:bg-emerald-50 active:scale-95 border border-slate-200 text-[#141e30] text-xs sm:text-[13px] font-semibold shadow-sm transition-all min-h-[46px]"
          >
            <Image
              src="/whatsapp.png"
              alt=""
              width={18}
              height={18}
              className="w-[18px] h-[18px] object-contain flex-shrink-0"
            />
            {t.whatsapp}
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-white hover:bg-red-50 active:scale-95 border border-slate-200 text-[#141e30] text-xs sm:text-[13px] font-semibold shadow-sm transition-all min-h-[46px]"
          >
            <Mail className="w-4 h-4 text-[#dc2626] flex-shrink-0" />
            {t.email}
          </a>

          <button
            type="button"
            onClick={saveContact}
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] active:scale-95 text-white text-xs font-bold shadow-sm transition-all min-h-[46px] leading-tight"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4 flex-shrink-0" />
                <span>{t.saved}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 flex-shrink-0" />
                <span className="sm:text-center">{t.saveContact}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={shareCard}
            className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-white hover:bg-slate-50 active:scale-95 border border-slate-200 text-[#141e30] text-xs sm:text-[13px] font-semibold shadow-sm transition-all min-h-[46px]"
          >
            {copied === 'link' ? (
              <>
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                {t.copied}
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-slate-600 flex-shrink-0" />
                {t.share}
              </>
            )}
          </button>
        </section>

        {/* Download Catalogue Banner */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-11 h-11 rounded-xl bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <FileText className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t.brochureLabel}
              </p>
              <p className="text-sm font-bold text-[#141e30] truncate">
                {t.catalogueTitle}
              </p>
            </div>
          </div>
          <a
            href="/e-catalogue-water-heater.pdf"
            download
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141e30] hover:bg-[#1e2c45] active:scale-95 text-white text-xs font-bold flex-shrink-0 transition-all"
          >
            <Download className="w-4 h-4" />
            {t.download}
          </a>
        </section>

        {/* Contact Details Card (matching reference layout) */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h2 className="text-base font-extrabold text-[#141e30]">{t.contactDetailsTitle}</h2>
          <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5 mb-5">
            {t.contactDetailsSubtitle}
          </p>

          <div className="divide-y divide-slate-100">
            {/* Phone */}
            <div className="flex items-center justify-between gap-3 py-3.5 first:pt-0">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0">
                  <Phone className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="text-sm font-bold text-[#141e30] hover:text-[#dc2626] transition-colors truncate block"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PHONE_DISPLAY, 'phone')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex-shrink-0 transition-colors"
              >
                {copied === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> {t.copied}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" /> {t.copy}
                  </>
                )}
              </button>
            </div>

            {/* Email */}
            <div className="flex items-center justify-between gap-3 py-3.5">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0">
                  <Mail className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.emailLabel}
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm font-bold text-[#141e30] hover:text-[#dc2626] transition-colors truncate block"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(EMAIL, 'email')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex-shrink-0 transition-colors"
              >
                {copied === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> {t.copied}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" /> {t.copy}
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center justify-between gap-3 py-3.5 last:pb-0">
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.locationLabel}
                  </p>
                  <p className="text-xs sm:text-[13px] font-bold text-[#141e30] leading-snug">
                    {t.addressFull}
                  </p>
                </div>
              </div>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex-shrink-0 transition-colors"
              >
                {t.map} <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2">
              <Youtube className="w-5 h-5 text-[#dc2626]" />
              <h2 className="text-base font-extrabold text-[#141e30]">{t.watchVideo}</h2>
            </div>
            {youtubeId && (
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#dc2626] hover:underline"
              >
                YouTube <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950">
            {youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                title="Amar Energy Industries Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            ) : !playingVideo ? (
              <button
                type="button"
                onClick={() => setPlayingVideo(true)}
                aria-label="Play Amar Energy video"
                className="relative w-full h-full block group"
              >
                <Image
                  src="/video-thumbnail.jpg"
                  alt="Amar Energy Industries video thumbnail"
                  fill
                  sizes="(max-width: 560px) 100vw, 520px"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="w-16 h-11 rounded-2xl bg-[#dc2626] group-hover:scale-105 transition-transform flex items-center justify-center shadow-xl">
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  </span>
                </span>
              </button>
            ) : (
              <video
                src="/video.mp4"
                poster="/video-thumbnail.jpg"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </section>

        {/* Photo Gallery Card */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <h2 className="text-base font-extrabold text-[#141e30]">{t.photoGallery}</h2>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#dc2626] hover:underline"
            >
              {t.viewAll} <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {GALLERY_PHOTOS.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`View photo: ${photo.alt}`}
                className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 group"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 44vw, 128px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Location Map Card */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <h2 className="text-base font-extrabold text-[#141e30]">{t.findUs}</h2>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#dc2626] hover:underline"
            >
              <Navigation className="w-3.5 h-3.5" /> {t.directions}
            </a>
          </div>
          <div className="h-52 rounded-xl overflow-hidden border border-slate-200">
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Amar Energy Industries Location Morbi, Gujarat"
            />
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="text-center pt-1 pb-6 space-y-1.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141e30] hover:text-[#dc2626] transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            {t.visitWebsite}
          </Link>
          <p className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} {t.company} · {t.cardLocationLine2}
          </p>
        </footer>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
            }}
            aria-label="Previous"
            className="absolute left-3 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div
            className="relative w-full max-w-2xl aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={GALLERY_PHOTOS[lightbox].src}
              alt={GALLERY_PHOTOS[lightbox].alt}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-contain rounded-xl"
            />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox + 1) % GALLERY_PHOTOS.length)
            }}
            aria-label="Next"
            className="absolute right-3 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  )
}
