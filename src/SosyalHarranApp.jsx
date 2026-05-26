import { useState, useEffect, useRef, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";

// ─── SUPABASE ─────────────────────────────────────────────────────────────────
const supabase = createClient(
  "https://vloemcosobyzdsqckfib.supabase.co",
  "sb_publishable_95GAV0snHU4L_PR1y8UO8A_hcRX8bFX"
);

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  tr: {
    app_name: "SosyalHarran", tagline: "Harran'ın Sesi",
    login: "Giriş Yap", register: "Kayıt Ol", logout: "Çıkış",
    email: "E-posta", password: "Şifre", full_name: "Ad Soyad", username: "Kullanıcı Adı",
    no_account: "Hesabın yok mu?", have_account: "Hesabın var mı?",
    for_you: "Senin İçin", following: "Takip Edilenler",
    share: "Paylaş", placeholder: "Aklındakileri paylaş...",
    home: "Ana Sayfa", explore: "Keşfet", notifs: "Bildirimler", messages: "Mesajlar", profile: "Profil",
    edit_profile: "Profili Düzenle", follow: "Takip Et", unfollow: "Takibi Bırak",
    followers: "Takipçi", following_count: "Takip", posts: "Gönderi",
    settings: "Ayarlar", save: "Kaydet", cancel: "İptal",
    bio: "Biyografi", website: "Web Sitesi", location: "Konum",
    private: "Gizli Hesap", public: "Açık Hesap",
    search: "Ara...", trending: "Gündem", suggested: "Önerilen",
    no_posts: "Henüz gönderi yok", loading: "Yükleniyor...",
    send: "Gönder", type_msg: "Mesaj yaz...",
    dark_mode: "Koyu Mod", light_mode: "Açık Mod", language: "Dil",
    delete_account: "Hesabı Sil", freeze_account: "Hesabı Dondur",
    comment: "Yorum yaz...", reply: "Yanıtla",
  },
  en: {
    app_name: "SosyalHarran", tagline: "Voice of Harran",
    login: "Log In", register: "Sign Up", logout: "Log Out",
    email: "Email", password: "Password", full_name: "Full Name", username: "Username",
    no_account: "Don't have an account?", have_account: "Already have an account?",
    for_you: "For You", following: "Following",
    share: "Share", placeholder: "What's on your mind...",
    home: "Home", explore: "Explore", notifs: "Notifications", messages: "Messages", profile: "Profile",
    edit_profile: "Edit Profile", follow: "Follow", unfollow: "Unfollow",
    followers: "Followers", following_count: "Following", posts: "Posts",
    settings: "Settings", save: "Save", cancel: "Cancel",
    bio: "Bio", website: "Website", location: "Location",
    private: "Private Account", public: "Public Account",
    search: "Search...", trending: "Trending", suggested: "Suggested",
    no_posts: "No posts yet", loading: "Loading...",
    send: "Send", type_msg: "Type a message...",
    dark_mode: "Dark Mode", light_mode: "Light Mode", language: "Language",
    delete_account: "Delete Account", freeze_account: "Freeze Account",
    comment: "Write a comment...", reply: "Reply",
  },
  ar: {
    app_name: "سوسيال هران", tagline: "صوت حران",
    login: "تسجيل الدخول", register: "إنشاء حساب", logout: "خروج",
    email: "البريد الإلكتروني", password: "كلمة المرور", full_name: "الاسم الكامل", username: "اسم المستخدم",
    no_account: "ليس لديك حساب؟", have_account: "لديك حساب بالفعل؟",
    for_you: "لك", following: "المتابَعون",
    share: "نشر", placeholder: "ما الذي يدور في ذهنك...",
    home: "الرئيسية", explore: "استكشف", notifs: "الإشعارات", messages: "الرسائل", profile: "الملف",
    edit_profile: "تعديل الملف", follow: "متابعة", unfollow: "إلغاء المتابعة",
    followers: "متابعون", following_count: "يتابع", posts: "منشورات",
    settings: "الإعدادات", save: "حفظ", cancel: "إلغاء",
    bio: "السيرة الذاتية", website: "الموقع", location: "الموقع الجغرافي",
    private: "حساب خاص", public: "حساب عام",
    search: "بحث...", trending: "الرائج", suggested: "مقترح",
    no_posts: "لا توجد منشورات", loading: "جار التحميل...",
    send: "إرسال", type_msg: "اكتب رسالة...",
    dark_mode: "الوضع الداكن", light_mode: "الوضع الفاتح", language: "اللغة",
    delete_account: "حذف الحساب", freeze_account: "تجميد الحساب",
    comment: "اكتب تعليقاً...", reply: "رد",
  },
  ku: {
    app_name: "SosyalHarran", tagline: "Dengê Harranê",
    login: "Têkevin", register: "Qeyd Bibe", logout: "Derkeve",
    email: "E-name", password: "Şîfre", full_name: "Nav û Paşnav", username: "Navê Bikarhêner",
    no_account: "Hesabê te tune?", have_account: "Hesabê te heye?",
    for_you: "Ji Bo Te", following: "Şopandî",
    share: "Parve Bike", placeholder: "Tiştên di hişê xwe de parve bike...",
    home: "Mal", explore: "Keşfkirin", notifs: "Agahdarî", messages: "Peyam", profile: "Profîl",
    edit_profile: "Profîlê Biguherîne", follow: "Şopandin", unfollow: "Şopandinê Berde",
    followers: "Şopaner", following_count: "Şopandî", posts: "Gotar",
    settings: "Mîheng", save: "Tomarkirin", cancel: "Betal Bike",
    bio: "Biyografî", website: "Malpera", location: "Cih",
    private: "Profîla Veşartî", public: "Profîla Eşkere",
    search: "Lêgerîn...", trending: "Populer", suggested: "Pêşniyar",
    no_posts: "Tu gotar tune", loading: "Tê barkirin...",
    send: "Bişîne", type_msg: "Peyamekê binivîse...",
    dark_mode: "Moda Tarî", light_mode: "Moda Ronî", language: "Ziman",
    delete_account: "Hesabê Jêbibe", freeze_account: "Hesabê Cemidîne",
    comment: "Şîroveyekê binivîse...", reply: "Bersiv Bide",
  },
};



// ─── CSS ──────────────────────────────────────────────────────────────────────
const getCSS = (dark) => `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --green: #1A7A3C; --green-d: #0F5228; --green-l: #E8F5ED;
    --navy: #1A2F6B; --navy-d: #111E47; --navy-l: #E8EEF8;
    --yellow: #F5C300; --yellow-l: #FEF5DC; --gold: #C8920A;
    --bg: ${dark ? "#0D1520" : "#E8EDF0"};
    --bg2: ${dark ? "rgba(20,30,50,0.85)" : "rgba(220,230,235,0.85)"};
    --bg3: ${dark ? "rgba(28,40,58,0.7)" : "rgba(205,218,225,0.7)"};
    --bg4: ${dark ? "rgba(35,50,72,0.6)" : "rgba(190,205,215,0.6)"};
    --border: ${dark ? "rgba(245,195,0,0.08)" : "rgba(26,47,107,0.1)"};
    --shadow: ${dark ? "0 2px 16px rgba(0,0,0,0.4)" : "0 2px 16px rgba(26,47,107,0.08)"};
    --text: ${dark ? "#F0F4F0" : "#0D1F14"};
    --text2: ${dark ? "#8FA89A" : "#5A7A66"};
    --text3: ${dark ? "#4A6458" : "#9AB8A4"};
    --r: 16px; --rs: 10px; --rf: 999px;
    --font: 'Outfit', 'Noto Sans Arabic', sans-serif;
    --tr: 0.18s cubic-bezier(0.4,0,0.2,1);
  }
  body { font-family: var(--font); background: var(--bg); color: var(--text); overflow-x: hidden; }
  body::before {
    content: '';
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 55px 75px at 8% 93%, ${dark ? "rgba(101,67,33,0.09)" : "rgba(101,67,33,0.05)"} 0%, transparent 100%),
      radial-gradient(ellipse 45px 65px at 18% 95%, ${dark ? "rgba(120,80,40,0.08)" : "rgba(120,80,40,0.04)"} 0%, transparent 100%),
      radial-gradient(ellipse 50px 72px at 28% 94%, ${dark ? "rgba(101,67,33,0.09)" : "rgba(101,67,33,0.05)"} 0%, transparent 100%),
      radial-gradient(ellipse 55px 75px at 72% 93%, ${dark ? "rgba(101,67,33,0.09)" : "rgba(101,67,33,0.05)"} 0%, transparent 100%),
      radial-gradient(ellipse 45px 65px at 82% 95%, ${dark ? "rgba(120,80,40,0.08)" : "rgba(120,80,40,0.04)"} 0%, transparent 100%),
      radial-gradient(ellipse 50px 72px at 92% 94%, ${dark ? "rgba(101,67,33,0.09)" : "rgba(101,67,33,0.05)"} 0%, transparent 100%),
      radial-gradient(1.5px 1.5px at 12% 7%, ${dark ? "rgba(245,195,0,0.3)" : "rgba(26,47,107,0.1)"} 0%, transparent 100%),
      radial-gradient(1px 1px at 33% 4%, ${dark ? "rgba(255,255,255,0.18)" : "rgba(26,47,107,0.07)"} 0%, transparent 100%),
      radial-gradient(1.5px 1.5px at 57% 9%, ${dark ? "rgba(245,195,0,0.22)" : "rgba(26,47,107,0.09)"} 0%, transparent 100%),
      radial-gradient(1px 1px at 78% 5%, ${dark ? "rgba(255,255,255,0.14)" : "rgba(26,47,107,0.06)"} 0%, transparent 100%),
      radial-gradient(1px 1px at 91% 13%, ${dark ? "rgba(245,195,0,0.2)" : "rgba(26,47,107,0.07)"} 0%, transparent 100%),
      radial-gradient(1px 1px at 22% 16%, ${dark ? "rgba(255,255,255,0.12)" : "rgba(26,47,107,0.05)"} 0%, transparent 100%),
      radial-gradient(1px 1px at 67% 14%, ${dark ? "rgba(245,195,0,0.16)" : "rgba(26,47,107,0.06)"} 0%, transparent 100%),
      repeating-linear-gradient(0deg, transparent, transparent 79px, ${dark ? "rgba(245,195,0,0.018)" : "rgba(26,47,107,0.02)"} 80px),
      repeating-linear-gradient(90deg, transparent, transparent 79px, ${dark ? "rgba(245,195,0,0.018)" : "rgba(26,47,107,0.02)"} 80px),
      linear-gradient(170deg, transparent 0%, ${dark ? "rgba(26,47,107,0.05)" : "rgba(26,47,107,0.03)"} 40%, ${dark ? "rgba(101,67,33,0.06)" : "rgba(139,90,43,0.03)"} 70%, transparent 100%);
  }
  .app { display: flex; flex-direction: column; min-height: 100vh; max-width: 480px; margin: 0 auto; background: transparent; position: relative; z-index: 1; }

  /* AUTH */
  .auth-wrap {
    min-height: 100vh; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 24px 20px; background: #05080f;
    position: relative; overflow: hidden;
  }
  .auth-collage { position: absolute; inset: 0; z-index: 0; }
  .auth-p1 {
    position: absolute; top: 0; left: 0; width: 50%; height: 58%;
    background: url("data:image/jpeg;base64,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") center/cover;
    filter: grayscale(10%) brightness(0.65) saturate(0.85);
  }
  .auth-p1::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to right, transparent 45%, rgba(5,8,18,0.95) 100%);
  }
  .auth-p2 {
    position: absolute; top: 0; left: 25%; width: 50%; height: 58%;
    background: url("data:image/jpeg;base64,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") center/cover;
    filter: grayscale(5%) brightness(0.6) saturate(0.9);
  }
  .auth-p2::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to right, rgba(5,8,18,0.88) 0%, transparent 30%, transparent 70%, rgba(5,8,18,0.88) 100%);
  }
  .auth-p3 {
    position: absolute; top: 0; right: 0; width: 50%; height: 58%;
    background: url("data:image/jpeg;base64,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") center 35%/cover;
    filter: grayscale(5%) brightness(0.6) saturate(0.95);
  }
  .auth-p3::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to left, transparent 45%, rgba(5,8,18,0.95) 100%);
  }
  .auth-cfade {
    position: absolute; top: 0; left: 0; right: 0; height: 58%; z-index: 2;
    background: linear-gradient(to top, rgba(5,8,18,1) 0%, transparent 100%);
  }
  .auth-cov {
    position: absolute; inset: 0; z-index: 3;
    background: linear-gradient(180deg, rgba(5,8,18,0.2) 0%, rgba(5,8,18,0.0) 30%, rgba(5,8,18,0.6) 58%, rgba(5,8,18,0.95) 75%);
  }
  .auth-stars {
    position: absolute; top: 0; left: 0; right: 0; height: 58%; z-index: 4;
    background-image:
      radial-gradient(1.5px 1.5px at 8% 8%, rgba(245,195,0,1) 0%, transparent 100%),
      radial-gradient(1px 1px at 22% 5%, rgba(255,255,255,0.8) 0%, transparent 100%),
      radial-gradient(1px 1px at 45% 10%, rgba(255,255,255,0.6) 0%, transparent 100%),
      radial-gradient(1.5px 1.5px at 68% 6%, rgba(245,195,0,0.9) 0%, transparent 100%),
      radial-gradient(1px 1px at 85% 12%, rgba(255,255,255,0.7) 0%, transparent 100%),
      radial-gradient(1px 1px at 35% 18%, rgba(255,255,255,0.4) 0%, transparent 100%);
  }
  .auth-linetop {
    position: absolute; top: 0; left: 0; right: 0; height: 2px; z-index: 5;
    background: linear-gradient(90deg, transparent, rgba(245,195,0,0.7) 30%, rgba(26,122,60,0.7) 70%, transparent);
  }
  .auth-logo { display: flex; flex-direction: column; align-items: center; gap: 10px; margin-bottom: 32px; position: relative; z-index: 10; }
  .auth-badge { width: 64px; height: 64px; border-radius: 18px; background: var(--green); border: 3px solid var(--yellow); display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 900; color: var(--yellow); }
  .auth-title { font-size: 28px; font-weight: 900; color: #fff; letter-spacing: -0.5px; text-shadow: 0 2px 20px rgba(0,0,0,0.9); position: relative; z-index: 10; }
  .auth-title span { color: var(--green); }
  .auth-sub { font-size: 13px; color: var(--text2); font-weight: 500; }
  .auth-card { background: rgba(5,10,22,0.88); backdrop-filter: blur(40px); -webkit-backdrop-filter: blur(40px); border-radius: 26px; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 24px 70px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.07); padding: 26px 22px 20px; width: 100%; max-width: 360px; display: flex; flex-direction: column; gap: 12px; position: relative; z-index: 10; }
  .auth-input { background: rgba(255,255,255,0.12); border: 1.5px solid rgba(255,255,255,0.2); border-radius: 13px; padding: 13px 16px; font-size: 15px; color: #fff; font-family: var(--font); outline: none; transition: var(--tr); width: 100%; }
  .auth-input:focus { border-color: #1A7A3C; background: rgba(255,255,255,0.16); box-shadow: 0 0 0 3px rgba(26,122,60,0.2); }
  .auth-btn { width: 100%; padding: 14px; background: linear-gradient(135deg, #1A7A3C, #0F5228); color: #fff; border: none; border-radius: var(--rf); font-size: 15px; font-weight: 800; cursor: pointer; font-family: var(--font); transition: var(--tr); box-shadow: 0 6px 24px rgba(26,122,60,0.6); position: relative; z-index: 10; }
  .auth-btn:hover { background: var(--green-d); }
  .auth-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .auth-switch { text-align: center; font-size: 13px; color: rgba(255,255,255,0.6); position: relative; z-index: 10; }
  .auth-switch span { color: #2ABA5C; font-weight: 700; cursor: pointer; }
  .auth-error { background: rgba(229,57,53,0.15); border: 1px solid rgba(229,57,53,0.4); border-radius: var(--rs); padding: 10px 14px; font-size: 13px; color: #FF6B6B; position: relative; z-index: 10; }

  /* HEADER */
  .hdr { position: sticky; top: 0; z-index: 100; background: var(--navy); border-bottom: 3px solid transparent; border-image: linear-gradient(90deg, var(--green), var(--yellow), var(--green)) 1; }
  .hdr-top { display: flex; align-items: center; justify-content: space-between; height: 54px; padding: 0 16px; }
  .logo { display: flex; align-items: center; gap: 9px; }
  .logo-badge { width: 34px; height: 34px; border-radius: 10px; background: var(--green); border: 2px solid var(--yellow); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 900; color: var(--yellow); }
  .logo-text { display: flex; flex-direction: column; line-height: 1.1; }
  .logo-name { font-size: 15px; font-weight: 800; color: #fff; letter-spacing: -0.3px; }
  .logo-name span { color: var(--yellow); }
  .logo-sub { font-size: 8px; color: rgba(255,255,255,0.4); font-weight: 500; letter-spacing: 1px; text-transform: uppercase; }
  .hdr-actions { display: flex; gap: 8px; }
  .ibtn { width: 32px; height: 32px; border-radius: 50%; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: var(--tr); font-size: 16px; }
  .ibtn-ghost { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); }
  .ibtn-ghost:hover { background: rgba(255,255,255,0.2); }
  .ibtn-primary { background: var(--green); color: var(--yellow); border: 1.5px solid var(--yellow); }
  .tabs { display: flex; border-top: 1px solid rgba(255,255,255,0.08); }
  .tab { flex: 1; padding: 9px 0 7px; font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.4); background: none; border: none; cursor: pointer; position: relative; transition: var(--tr); font-family: var(--font); }
  .tab.on { color: #fff; }
  .tab.on::after { content: ''; position: absolute; bottom: 0; left: 25%; right: 25%; height: 2.5px; background: var(--yellow); border-radius: 2px 2px 0 0; }
  .phdr { position: sticky; top: 0; z-index: 100; background: var(--navy); height: 54px; display: flex; align-items: center; gap: 12px; padding: 0 16px; border-bottom: 3px solid transparent; border-image: linear-gradient(90deg, var(--green), var(--yellow), var(--green)) 1; }
  .phdr-title { font-size: 17px; font-weight: 800; color: #fff; letter-spacing: -0.3px; }
  .back-btn { width: 30px; height: 30px; border-radius: 50%; border: none; cursor: pointer; background: rgba(255,255,255,0.1); color: #fff; font-size: 17px; display: flex; align-items: center; justify-content: center; transition: var(--tr); }
  .back-btn:hover { background: rgba(255,255,255,0.2); }

  /* FEED */
  .feed { flex: 1; overflow-y: auto; background: transparent; }
  .stories { display: flex; gap: 12px; padding: 12px 16px; background: var(--bg2); border-bottom: 1px solid var(--border); overflow-x: auto; scrollbar-width: none; }
  .stories::-webkit-scrollbar { display: none; }
  .story { display: flex; flex-direction: column; align-items: center; gap: 4px; flex-shrink: 0; cursor: pointer; }
  .story-ring { width: 50px; height: 50px; border-radius: 50%; padding: 2.5px; background: linear-gradient(135deg, var(--yellow), var(--green)); display: flex; align-items: center; justify-content: center; }
  .story-av { width: 43px; height: 43px; border-radius: 50%; border: 2.5px solid var(--bg2); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; color: #fff; }
  .story-name { font-size: 9px; color: var(--text2); font-weight: 600; max-width: 50px; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .trend-bar { display: flex; align-items: center; gap: 10px; padding: 7px 16px; background: var(--navy-d); overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--border); }
  .trend-bar::-webkit-scrollbar { display: none; }
  .trend-lbl { font-size: 10px; font-weight: 800; color: var(--yellow); letter-spacing: 0.8px; text-transform: uppercase; flex-shrink: 0; }
  .trend-tag { font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.75); background: rgba(255,255,255,0.1); padding: 3px 10px; border-radius: var(--rf); white-space: nowrap; cursor: pointer; transition: var(--tr); flex-shrink: 0; }
  .trend-tag:hover { background: rgba(245,195,0,0.2); color: var(--yellow); }
  .composer { background: var(--bg2); border-bottom: 1px solid var(--border); padding: 13px 16px; display: flex; gap: 11px; }
  .composer-av { width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0; background: var(--green); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; color: var(--yellow); }
  .composer-r { flex: 1; display: flex; flex-direction: column; gap: 9px; }
  .composer-in { width: 100%; background: var(--bg3); border: 1.5px solid var(--border); border-radius: var(--rs); padding: 10px 13px; font-size: 14px; color: var(--text); font-family: var(--font); resize: none; outline: none; transition: var(--tr); min-height: 68px; }
  .composer-in:focus { border-color: var(--green); }
  .composer-in::placeholder { color: var(--text3); }
  .share-btn { align-self: flex-end; background: var(--green); color: #fff; border: none; border-radius: var(--rf); padding: 8px 20px; font-size: 13px; font-weight: 700; cursor: pointer; transition: var(--tr); font-family: var(--font); }
  .share-btn:hover { background: var(--green-d); }
  .share-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .post { background: var(--bg2); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); border-bottom: 1px solid var(--border); padding: 13px 16px; transition: var(--tr); }
  .post:hover { background: var(--bg3); }
  .post-hdr { display: flex; gap: 10px; margin-bottom: 9px; }
  .av { border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-weight: 800; color: #fff; cursor: pointer; transition: var(--tr); }
  .av:hover { opacity: 0.85; transform: scale(1.04); }
  .post-meta { flex: 1; }
  .post-name-row { display: flex; align-items: center; gap: 5px; }
  .pname { font-size: 14px; font-weight: 700; color: var(--text); cursor: pointer; }
  .pname:hover { color: var(--green); }
  .vbadge { width: 15px; height: 15px; border-radius: 50%; background: var(--navy); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .vbadge svg { width: 9px; height: 9px; fill: #fff; }
  .phandle { font-size: 11px; color: var(--text2); }
  .ptime { font-size: 10px; color: var(--text3); margin-left: auto; flex-shrink: 0; }
  .ptag { display: inline-block; font-size: 10px; font-weight: 700; padding: 2px 9px; border-radius: var(--rf); margin-bottom: 7px; }
  .tag-g { background: var(--green-l); color: var(--green); }
  .tag-n { background: var(--navy-l); color: var(--navy); }
  .tag-y { background: var(--yellow-l); color: var(--gold); }
  .ptext { font-size: 14px; color: var(--text); line-height: 1.6; margin-bottom: 10px; white-space: pre-wrap; }
  .pimg { width: 100%; height: 200px; border-radius: var(--r); margin-bottom: 10px; object-fit: cover; }
  .pactions { display: flex; align-items: center; gap: 4px; }
  .pact { display: flex; align-items: center; gap: 4px; padding: 6px 10px; border-radius: var(--rf); border: none; background: none; cursor: pointer; font-size: 12px; color: var(--text2); font-family: var(--font); transition: var(--tr); font-weight: 600; }
  .pact svg { width: 17px; height: 17px; }
  .pact:hover { background: var(--bg3); }
  .pact.liked { color: var(--green); }
  .pact.liked svg { fill: var(--green); }
  .sp { flex: 1; }

  /* COMMENTS */
  .comments-section { background: var(--bg3); border-top: 1px solid var(--border); padding: 12px 16px; }
  .comment-item { display: flex; gap: 9px; margin-bottom: 10px; }
  .comment-content { flex: 1; background: var(--bg2); border-radius: var(--rs); padding: 9px 12px; }
  .comment-name { font-size: 12px; font-weight: 700; color: var(--text); margin-bottom: 3px; }
  .comment-text { font-size: 13px; color: var(--text); line-height: 1.5; }
  .comment-time { font-size: 10px; color: var(--text3); margin-top: 3px; }
  .comment-input-row { display: flex; gap: 9px; margin-top: 10px; }
  .comment-input { flex: 1; background: var(--bg2); border: 1.5px solid var(--border); border-radius: var(--rs); padding: 9px 12px; font-size: 13px; color: var(--text); font-family: var(--font); outline: none; transition: var(--tr); }
  .comment-input:focus { border-color: var(--green); }
  .comment-send { background: var(--green); color: #fff; border: none; border-radius: var(--rs); padding: 9px 14px; font-size: 13px; font-weight: 700; cursor: pointer; font-family: var(--font); transition: var(--tr); }
  .comment-send:hover { background: var(--green-d); }

  /* PROFILE */
  .cover { width: 100%; height: 155px; position: relative; }
  .cover-edit { position: absolute; bottom: 10px; right: 10px; width: 32px; height: 32px; border-radius: 50%; background: rgba(0,0,0,0.5); border: none; cursor: pointer; color: #fff; font-size: 15px; display: flex; align-items: center; justify-content: center; }
  .prof-info { padding: 0 16px 14px; background: var(--bg2); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
  .prof-av-row { display: flex; justify-content: space-between; align-items: flex-end; margin-top: -26px; margin-bottom: 10px; }
  .prof-av { border-radius: 50%; border: 4px solid var(--bg2); display: flex; align-items: center; justify-content: center; font-weight: 900; color: #fff; position: relative; }
  .prof-av-edit { position: absolute; bottom: 0; right: 0; width: 22px; height: 22px; border-radius: 50%; background: var(--green); border: 2px solid var(--bg2); cursor: pointer; color: #fff; font-size: 11px; display: flex; align-items: center; justify-content: center; border: none; }
  .prof-name { font-size: 19px; font-weight: 800; color: var(--text); display: flex; align-items: center; gap: 6px; }
  .prof-uname { font-size: 13px; color: var(--green); font-weight: 600; margin-bottom: 7px; }
  .prof-bio { font-size: 13px; color: var(--text); line-height: 1.5; margin-bottom: 9px; }
  .prof-meta { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }
  .prof-meta-item { font-size: 12px; color: var(--text2); display: flex; align-items: center; gap: 4px; }
  .prof-stats { display: flex; gap: 18px; margin-bottom: 12px; }
  .stat { display: flex; flex-direction: column; align-items: center; cursor: pointer; }
  .stat-n { font-size: 17px; font-weight: 800; color: var(--text); }
  .stat-l { font-size: 10px; color: var(--text2); font-weight: 600; }
  .prof-acts { display: flex; gap: 8px; }
  .btn { padding: 9px 16px; border-radius: var(--rf); font-size: 13px; font-weight: 700; cursor: pointer; transition: var(--tr); font-family: var(--font); border: none; display: flex; align-items: center; justify-content: center; gap: 5px; }
  .btn-g { background: var(--green); color: #fff; flex: 1; }
  .btn-g:hover { background: var(--green-d); }
  .btn-o { background: none; border: 1.5px solid var(--border); color: var(--text); flex: 1; }
  .btn-o:hover { background: var(--bg3); }
  .btn-n { background: var(--navy); color: #fff; padding: 9px 13px; }
  .btn-n:hover { background: var(--navy-d); }
  .ptabs { display: flex; border-bottom: 1px solid var(--border); background: var(--bg2); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .ptab { flex: 1; padding: 11px 0; font-size: 12px; font-weight: 700; text-align: center; cursor: pointer; position: relative; color: var(--text2); background: none; border: none; transition: var(--tr); font-family: var(--font); }
  .ptab.on { color: var(--green); }
  .ptab.on::after { content: ''; position: absolute; bottom: 0; left: 20%; right: 20%; height: 2.5px; background: var(--green); border-radius: 2px 2px 0 0; }

  /* EXPLORE */
  .search-bar { padding: 11px 16px; background: var(--bg2); border-bottom: 1px solid var(--border); position: sticky; top: 54px; z-index: 10; }
  .search-wrap { position: relative; }
  .search-in { width: 100%; background: var(--bg3); border: 1.5px solid var(--border); border-radius: var(--rf); padding: 10px 16px 10px 40px; font-size: 14px; color: var(--text); font-family: var(--font); outline: none; transition: var(--tr); }
  .search-in:focus { border-color: var(--green); }
  .search-in::placeholder { color: var(--text3); }
  .search-ico { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--text3); font-size: 17px; }
  .sec { padding: 14px 16px; }
  .sec-title { font-size: 15px; font-weight: 800; color: var(--text); margin-bottom: 10px; }
  .trend-list { display: flex; flex-direction: column; gap: 1px; }
  .trend-item { padding: 11px 13px; border-radius: var(--rs); cursor: pointer; transition: var(--tr); display: flex; align-items: center; justify-content: space-between; }
  .trend-item:hover { background: var(--bg3); }
  .trend-item-tag { font-size: 14px; font-weight: 700; color: var(--navy); }
  .trend-item-cnt { font-size: 11px; color: var(--text2); }
  .user-card { display: flex; align-items: center; gap: 11px; padding: 11px 13px; border-radius: var(--rs); cursor: pointer; transition: var(--tr); }
  .user-card:hover { background: var(--bg3); }
  .user-card-info { flex: 1; }
  .user-card-name { font-size: 14px; font-weight: 700; color: var(--text); display: flex; align-items: center; gap: 4px; }
  .user-card-handle { font-size: 12px; color: var(--text2); }

  /* NOTIFICATIONS */
  .notif-item { display: flex; align-items: flex-start; gap: 11px; padding: 13px 16px; border-bottom: 1px solid var(--border); cursor: pointer; transition: var(--tr); }
  .notif-item.unread { background: var(--green-l); }
  .notif-item:hover { background: var(--bg3); }
  .notif-ico { width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 15px; }
  .notif-text { font-size: 13px; color: var(--text); line-height: 1.4; }
  .notif-name { font-weight: 700; }
  .notif-time { font-size: 10px; color: var(--text3); margin-top: 2px; }

  /* MESSAGES */
  .msg-item { display: flex; align-items: center; gap: 11px; padding: 13px 16px; border-bottom: 1px solid var(--border); cursor: pointer; transition: var(--tr); }
  .msg-item:hover { background: var(--bg3); }
  .msg-info { flex: 1; min-width: 0; }
  .msg-name-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3px; }
  .msg-name { font-size: 14px; font-weight: 700; color: var(--text); }
  .msg-time { font-size: 10px; color: var(--text3); }
  .msg-preview { font-size: 13px; color: var(--text2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .msg-badge { min-width: 18px; height: 18px; border-radius: var(--rf); background: var(--green); color: #fff; font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; padding: 0 4px; flex-shrink: 0; }
  .chat-wrap { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .chat-msgs { flex: 1; overflow-y: auto; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px; }
  .chat-bubble { max-width: 75%; padding: 9px 13px; border-radius: var(--r); font-size: 14px; line-height: 1.5; }
  .chat-bubble.mine { background: var(--green); color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; }
  .chat-bubble.theirs { background: var(--bg2); color: var(--text); align-self: flex-start; border-bottom-left-radius: 4px; border: 1px solid var(--border); }
  .chat-input-row { display: flex; gap: 9px; padding: 12px 16px; background: var(--bg2); border-top: 1px solid var(--border); }
  .chat-input { flex: 1; background: var(--bg3); border: 1.5px solid var(--border); border-radius: var(--rf); padding: 10px 14px; font-size: 14px; color: var(--text); font-family: var(--font); outline: none; transition: var(--tr); }
  .chat-input:focus { border-color: var(--green); }
  .chat-send { background: var(--green); color: #fff; border: none; border-radius: var(--rf); padding: 10px 16px; font-size: 13px; font-weight: 700; cursor: pointer; font-family: var(--font); transition: var(--tr); }
  .chat-send:hover { background: var(--green-d); }

  /* SETTINGS */
  .settings { padding: 14px; display: flex; flex-direction: column; gap: 12px; overflow-y: auto; }
  .scard { background: var(--bg2); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); border-radius: var(--r); border: 1px solid var(--border); overflow: hidden; }
  .scard-hdr { display: flex; align-items: center; gap: 9px; padding: 13px 15px; border-bottom: 1px solid var(--border); }
  .scard-hdr-ico { font-size: 18px; }
  .scard-hdr-title { font-size: 14px; font-weight: 700; color: var(--text); }
  .sitem { display: flex; align-items: center; justify-content: space-between; padding: 11px 15px; border-bottom: 1px solid var(--border); }
  .sitem:last-child { border-bottom: none; }
  .sitem-lbl { font-size: 14px; color: var(--text); font-weight: 500; }
  .sitem-val { font-size: 12px; color: var(--text2); }
  .sel { background: var(--bg3); border: 1.5px solid var(--border); border-radius: var(--rs); padding: 6px 11px; font-size: 13px; color: var(--text); font-family: var(--font); outline: none; cursor: pointer; }
  .toggle { width: 44px; height: 24px; border-radius: var(--rf); border: none; cursor: pointer; position: relative; transition: var(--tr); }
  .toggle.on { background: var(--green); }
  .toggle.off { background: var(--border); }
  .toggle-k { position: absolute; top: 2px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: var(--tr); }
  .toggle.on .toggle-k { left: calc(100% - 22px); }
  .toggle.off .toggle-k { left: 2px; }
  .danger-btn { width: 100%; padding: 11px 15px; background: none; border: none; cursor: pointer; font-size: 14px; font-weight: 700; color: #E53935; font-family: var(--font); text-align: left; transition: var(--tr); }
  .danger-btn:hover { background: rgba(229,57,53,0.08); }

  /* EDIT PROFILE */
  .edit-form { padding: 14px; display: flex; flex-direction: column; gap: 12px; overflow-y: auto; }
  .edit-cover { width: 100%; height: 130px; border-radius: var(--r); position: relative; cursor: pointer; overflow: hidden; }
  .edit-cover-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-size: 26px; }
  .edit-av-sec { display: flex; justify-content: center; margin-top: -32px; }
  .edit-av { width: 76px; height: 76px; border-radius: 50%; border: 4px solid var(--bg); display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 900; color: #fff; cursor: pointer; position: relative; overflow: hidden; }
  .edit-av-overlay { position: absolute; inset: 0; border-radius: 50%; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-size: 18px; }
  .fgrp { display: flex; flex-direction: column; gap: 5px; }
  .flbl { font-size: 11px; font-weight: 700; color: var(--text2); text-transform: uppercase; letter-spacing: 0.5px; }
  .fin { background: var(--bg2); border: 1.5px solid var(--border); border-radius: var(--rs); padding: 10px 13px; font-size: 14px; color: var(--text); font-family: var(--font); outline: none; transition: var(--tr); }
  .fin:focus { border-color: var(--green); }
  .fta { resize: none; min-height: 75px; }
  .privacy-row { display: flex; align-items: center; justify-content: space-between; background: var(--bg2); border: 1.5px solid var(--border); border-radius: var(--r); padding: 13px 15px; }
  .privacy-info { display: flex; flex-direction: column; gap: 2px; }
  .privacy-title { font-size: 14px; font-weight: 700; color: var(--text); }
  .privacy-desc { font-size: 12px; color: var(--text2); }
  .save-btn { width: 100%; padding: 13px; background: var(--green); color: #fff; border: none; border-radius: var(--rf); font-size: 15px; font-weight: 700; cursor: pointer; font-family: var(--font); transition: var(--tr); }
  .save-btn:hover { background: var(--green-d); }

  /* BOTTOM NAV */
  .bnav { position: sticky; bottom: 0; z-index: 100; background: var(--navy); border-top: 2.5px solid var(--yellow); display: flex; align-items: center; justify-content: space-around; padding: 5px 4px 9px; }
  .nitem { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 5px 10px; border-radius: var(--rs); cursor: pointer; transition: var(--tr); background: none; border: none; position: relative; }
  .nitem.on { background: rgba(245,195,0,0.12); }
  .nico { font-size: 21px; color: rgba(255,255,255,0.35); transition: var(--tr); }
  .nitem.on .nico { color: var(--yellow); }
  .nlbl { font-size: 9px; font-weight: 700; color: rgba(255,255,255,0.35); transition: var(--tr); font-family: var(--font); }
  .nitem.on .nlbl { color: var(--yellow); }
  .nbadge { position: absolute; top: 3px; right: 7px; min-width: 15px; height: 15px; border-radius: var(--rf); background: #E53935; color: #fff; font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center; padding: 0 3px; border: 2px solid var(--navy); }

  /* UTILS */
  .empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 50px 20px; gap: 10px; }
  .empty-ico { font-size: 44px; }
  .empty-txt { font-size: 14px; color: var(--text2); text-align: center; }
  .loading { display: flex; align-items: center; justify-content: center; padding: 40px; }
  .spinner { width: 28px; height: 28px; border: 3px solid var(--border); border-top-color: var(--green); border-radius: 50%; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  /* EXTRA PRO STYLES */
  .hdr-stripe { height: 2px; background: linear-gradient(90deg, var(--green), var(--yellow), var(--green)); }
  .post.anon-post { border-left: 3px solid #6B4FA0; }
  .av.anon-av { background: linear-gradient(135deg, #6B4FA0, #4A2F80) !important; }
  .pname.anon-name { color: #6B4FA0 !important; cursor: default !important; }
  .pname.anon-name:hover { color: #6B4FA0 !important; }
  .anon-badge { font-size: 9px; font-weight: 700; background: rgba(107,79,160,0.12); color: #6B4FA0; padding: 2px 7px; border-radius: 999px; }
  .composer-bottom { display: flex; align-items: center; justify-content: space-between; }
  .composer-tools { display: flex; gap: 6px; align-items: center; }
  .composer-tool { width: 32px; height: 32px; border-radius: 50%; border: none; cursor: pointer; background: var(--bg3); color: var(--text2); font-size: 15px; display: flex; align-items: center; justify-content: center; transition: var(--tr); }
  .composer-tool:hover { background: rgba(26,122,60,0.12); color: var(--green); }
  .composer-tool.anon-on { background: rgba(107,79,160,0.12); color: #6B4FA0; }
  .anon-label { font-size: 10px; font-weight: 700; color: #6B4FA0; background: rgba(107,79,160,0.12); padding: 3px 8px; border-radius: 999px; }
  .post-more { width: 28px; height: 28px; border-radius: 50%; border: none; cursor: pointer; background: none; color: var(--text3); font-size: 18px; display: flex; align-items: center; justify-content: center; transition: var(--tr); }
  .post-more:hover { background: var(--bg3); color: var(--text); }
  .chat-header { padding: 12px 18px; background: var(--bg2); border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 10px; }
  .scard-hdr { background: var(--bg3); }
  .auth-input-label { font-size: 11px; font-weight: 700; color: var(--text2); text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 5px; display: block; }
  /* Shadows & depth */
  .post { box-shadow: none; }
  .scard { box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
  .prof-av { box-shadow: 0 4px 16px rgba(0,0,0,0.18); }
  .btn-g { box-shadow: 0 3px 12px rgba(26,122,60,0.28); }
  .btn-g:hover { transform: translateY(-1px); box-shadow: 0 5px 16px rgba(26,122,60,0.38); }
  .btn-n { box-shadow: 0 3px 12px rgba(26,47,107,0.28); }
  .share-btn { box-shadow: 0 3px 12px rgba(26,122,60,0.28); }
  .share-btn:hover { transform: translateY(-1px); box-shadow: 0 5px 16px rgba(26,122,60,0.38); }
  .auth-btn { box-shadow: 0 4px 16px rgba(26,122,60,0.32); }
  .auth-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(26,122,60,0.42); }
  .save-btn { box-shadow: 0 4px 16px rgba(26,122,60,0.32); }
  .save-btn:hover { transform: translateY(-1px); }
  /* Nav glow */
  .nitem.on .nico { filter: drop-shadow(0 0 5px rgba(245,195,0,0.45)); }
  /* Smooth scrollbar */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

  /* ─── LOGO STİLLERİ ─────────────────────────────────── */
  .sh-logo-icon {
    position: relative; display: flex; align-items: center; justify-content: center;
    border-radius: 9px; flex-shrink: 0;
    background: linear-gradient(145deg, #0D1F14, #111E47);
    box-shadow: 0 2px 10px rgba(26,47,107,0.45);
  }
  .sh-logo-icon::before {
    content: ''; position: absolute; inset: -1.5px;
    border-radius: 10.5px;
    background: linear-gradient(135deg, #F5C300, #1A7A3C, #1A2F6B, #F5C300);
    z-index: 0;
  }
  .sh-logo-icon-inner {
    position: relative; z-index: 1; display: flex; align-items: center; justify-content: center;
    font-family: 'Arial Black', 'Impact', sans-serif;
    font-weight: 900; letter-spacing: -1px; border-radius: 8px;
    background: linear-gradient(145deg, #0D1F14, #111E47);
    width: 100%; height: 100%;
  }
  .sh-s {
    background: linear-gradient(160deg, #FFE066, #F5C300, #C8920A);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    filter: drop-shadow(0 1px 4px rgba(245,195,0,0.5));
  }
  .sh-h {
    background: linear-gradient(160deg, #6BFFB0, #1A7A3C, #0F5228);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    filter: drop-shadow(0 1px 4px rgba(26,122,60,0.5));
  }
  .sh-logo-icon-big {
    position: relative; display: flex; align-items: center; justify-content: center;
    border-radius: 20px; flex-shrink: 0;
    background: linear-gradient(145deg, #0D1F14, #111E47);
    box-shadow: 0 6px 24px rgba(26,47,107,0.5);
  }
  .sh-logo-icon-big::before {
    content: ''; position: absolute; inset: -2.5px;
    border-radius: 22.5px;
    background: linear-gradient(135deg, #F5C300, #1A7A3C, #1A2F6B, #F5C300);
    z-index: 0;
  }
  .sh-logo-icon-big-inner {
    position: relative; z-index: 1; display: flex; align-items: center; justify-content: center;
    font-family: 'Arial Black', 'Impact', sans-serif;
    font-weight: 900; letter-spacing: -3px; border-radius: 18px;
    background: linear-gradient(145deg, #0D1F14, #111E47);
    width: 100%; height: 100%;
  }
  .auth-logo-title { font-family: 'Arial Black', sans-serif; font-size: 26px; font-weight: 900; letter-spacing: -0.3px; }
  .auth-logo-title .alt-s { color: #4A90E2; }
  .auth-logo-title .alt-h { color: #F5C300; }
  .logo-name-hdr { font-family: 'Arial Black', sans-serif; font-size: 15px; font-weight: 900; letter-spacing: -0.3px; }
  .logo-name-hdr .lnh-s { background: linear-gradient(90deg, #F5C300, #FFE066); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .logo-name-hdr .lnh-h { color: #fff; }
  .settings-logo-title { font-family: 'Arial Black', sans-serif; font-size: 16px; font-weight: 900; }
  .settings-logo-title .slt-s { background: linear-gradient(90deg, #F5C300, #FFE066); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .settings-logo-title .slt-h { color: var(--green); }
  /* Prof stats */
  .stat:hover { background: var(--bg3); border-radius: 12px; }
  /* Pact hover */
  .pact.liked:hover { background: rgba(26,122,60,0.1); }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const AV_COLORS = ["#1A7A3C", "#1A2F6B", "#C8920A", "#0D7377", "#6B3FA0"];
const avColor = (id) => AV_COLORS[(id?.charCodeAt(0) || 0) % AV_COLORS.length];

const Av = ({ user, size = 40 }) => (
  <div className="av" style={{ width: size, height: size, fontSize: size * 0.32, background: user?.avatar_url ? "transparent" : avColor(user?.id || user?.username), overflow: "hidden" }}>
    {user?.avatar_url
      ? <img src={user.avatar_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
      : (user?.full_name || user?.username || "?")[0].toUpperCase()}
  </div>
);

const Verified = () => (
  <span style={{
    width: 13, height: 13, borderRadius: "50%",
    background: "linear-gradient(135deg, #1A7A3C, #0F5228)",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, boxShadow: "0 1px 3px rgba(26,122,60,0.4)",
    verticalAlign: "middle",
  }}>
    <svg width="7" height="7" viewBox="0 0 24 24" fill="none">
      <path d="M4 13l5 5L20 7" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>
);

const Toggle = ({ on, toggle }) => (
  <button className={`toggle ${on ? "on" : "off"}`} onClick={toggle}>
    <div className="toggle-k" />
  </button>
);

const timeAgo = (ts) => {
  if (!ts) return "";
  const d = new Date(ts);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "şimdi";
  if (diff < 3600) return `${Math.floor(diff / 60)}dk`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}s`;
  return `${Math.floor(diff / 86400)}g`;
};

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
const AuthPage = ({ t, onLogin }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", full_name: "", username: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const sendReset = async () => {
    if (!resetEmail.trim()) return;
    setResetLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
      redirectTo: "https://www.sosyalharran.com",
    });
    setResetLoading(false);
    if (error) {
      setError("E-posta gönderilemedi. Adresi kontrol edin.");
    } else {
      setResetSent(true);
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'https://www.sosyalharran.com',
      }
    });
    if (error) setError("Google ile giriş başarısız. Tekrar deneyin.");
  };

  const submit = async () => {
    setError(""); setLoading(true);
    try {
      if (mode === "login") {
        const { data, error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
        if (error) throw new Error("E-posta veya şifre hatalı.");
        onLogin(data.user);
      } else {
        if (!agreedTerms) throw new Error("Devam etmek için kullanıcı sözleşmesini kabul etmelisiniz.");
        if (!form.username.match(/^[a-z0-9_]{3,20}$/)) throw new Error("Kullanıcı adı 3-20 karakter, sadece harf/rakam/alt çizgi olmalı.");
        const { data: existing } = await supabase.from("users").select("id").eq("username", form.username).maybeSingle();
        if (existing) throw new Error("Bu kullanıcı adı zaten kullanılıyor.");
        const { data, error } = await supabase.auth.signUp({
          email: form.email, password: form.password,
          options: { data: { username: form.username, full_name: form.full_name } }
        });
        if (error) {
          if (error.message.includes("already registered")) throw new Error("Bu e-posta zaten kayıtlı.");
          if (error.message.includes("password")) throw new Error("Şifre en az 6 karakter olmalı.");
          throw new Error("Kayıt başarısız. Lütfen tekrar deneyin.");
        }
        onLogin(data.user);
      }
    } catch (e) { setError(e.message); }
    setLoading(false);
  };

  return (
    <div className="auth-wrap">
      {/* Kolaj arka plan */}
      <div className="auth-collage">
        <div className="auth-p1"></div>
        <div className="auth-p2"></div>
        <div className="auth-p3"></div>
        <div className="auth-cfade"></div>
      </div>
      <div className="auth-cov"></div>
      <div className="auth-stars"></div>
      <div className="auth-linetop"></div>
      <div className="auth-logo">
        <div className="sh-logo-icon-big" style={{ width: 80, height: 80 }}>
          <div className="sh-logo-icon-big-inner" style={{ fontSize: 46 }}>
            <span className="sh-s">S</span><span className="sh-h">H</span>
          </div>
        </div>
        <div className="auth-logo-title">
          <span className="alt-s">Sosyal</span><span className="alt-h">Harran</span>
        </div>
      </div>

      {/* Şifre sıfırlama ekranı */}
      {showReset ? (
        <div className="auth-card">
          {resetSent ? (
            <>
              <div style={{ textAlign: "center", fontSize: 40 }}>📧</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: "var(--text)", marginBottom: 8 }}>E-posta gönderildi!</div>
                <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.5 }}>
                  <strong>{resetEmail}</strong> adresine şifre sıfırlama linki gönderdik. Spam klasörünü de kontrol et.
                </div>
              </div>
              <button className="auth-btn" onClick={() => { setShowReset(false); setResetSent(false); setResetEmail(""); }}>
                Giriş sayfasına dön
              </button>
            </>
          ) : (
            <>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>Şifreni Sıfırla</div>
              <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 4 }}>
                Kayıtlı e-posta adresini gir, sana sıfırlama linki gönderelim.
              </div>
              {error && <div className="auth-error">{error}</div>}
              <input
                className="auth-input"
                type="email"
                placeholder="E-posta adresin"
                value={resetEmail}
                onChange={e => setResetEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendReset()}
              />
              <button className="auth-btn" onClick={sendReset} disabled={resetLoading || !resetEmail.trim()}>
                {resetLoading ? "Gönderiliyor..." : "Sıfırlama Linki Gönder"}
              </button>
              <div className="auth-switch">
                <span onClick={() => { setShowReset(false); setError(""); }}>← Geri dön</span>
              </div>
            </>
          )}
        </div>
      ) : (
        /* Normal giriş/kayıt ekranı */
        <div className="auth-card">

          {/* Sözleşme Modal */}
          {showTerms && (
            <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
              <div style={{ background: "var(--bg2)", borderRadius: "20px 20px 0 0", width: "100%", maxWidth: 480, maxHeight: "80vh", overflow: "hidden", display: "flex", flexDirection: "column", border: "1px solid var(--border)" }}>
                <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: "var(--text)" }}>📋 Kullanıcı Sözleşmesi</span>
                  <button onClick={() => setShowTerms(false)} style={{ background: "var(--bg3)", border: "none", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", color: "var(--text2)", fontSize: 14 }}>✕</button>
                </div>
                <div style={{ overflowY: "auto", padding: "16px 18px", flex: 1, fontSize: 13, color: "var(--text2)", lineHeight: 1.7 }}>
                  {[
                    { title: "1. Genel Hükümler", text: "SosyalHarran platformuna kayıt olarak bu sözleşmeyi kabul etmiş sayılırsınız. Platform, Harran Üniversitesi öğrenci, akademisyen ve Şanlıurfa halkına hizmet vermektedir." },
                    { title: "2. Kullanıcı Sorumluluğu", text: "Paylaştığınız içeriklerden tamamen siz sorumlusunuz. Yanıltıcı, hakaret içeren, iftira niteliğindeki veya yasadışı içerikler paylaşmak yasaktır." },
                    { title: "3. Yasak İçerikler", text: "• Hakaret, tehdit veya taciz içeren paylaşımlar\n• Kişisel bilgilerin izinsiz paylaşımı\n• Telif hakkı ihlali\n• Nefret söylemi ve ayrımcılık\n• Yanıltıcı veya sahte bilgi\n• Müstehcen içerik" },
                    { title: "4. Anonim Paylaşım", text: "Anonim paylaşım özelliği kötüye kullanılamaz. Anonim kimliğiniz platform yöneticileri tarafından bilinmektedir. Kötüye kullanım hesap askıya alma veya silme ile sonuçlanabilir." },
                    { title: "5. Hesap Güvenliği", text: "Hesap bilgilerinizin güvenliğinden siz sorumlusunuz. Şifrenizi kimseyle paylaşmayınız. Hesabınızın yetkisiz kullanımını derhal bildirin." },
                    { title: "6. Gizlilik", text: "Kişisel verileriniz Gizlilik Politikamız kapsamında işlenmektedir. Verileriniz üçüncü taraflara satılmaz. Google AdSense aracılığıyla kişiselleştirilmiş reklamlar gösterilebilir." },
                    { title: "7. Fikri Mülkiyet", text: "Platformda paylaştığınız içeriklerin telif hakları size aittir. Ancak SosyalHarran'a bu içerikleri platform dahilinde kullanma ve görüntüleme hakkı tanırsınız." },
                    { title: "8. Yaptırımlar", text: "Sözleşme ihlallerinde hesabınız uyarı almadan askıya alınabilir veya silinebilir. Yasal ihlallerde yetkili makamlarla işbirliği yapılacaktır." },
                    { title: "9. Değişiklikler", text: "Bu sözleşme önceden bildirim yapılarak güncellenebilir. Platformu kullanmaya devam etmek güncel sözleşmeyi kabul etmek anlamına gelir." },
                    { title: "10. İletişim", text: "Sorularınız için: sosyalharran@sosyalharran.com\nSon güncelleme: Mayıs 2026" },
                  ].map((s, i) => (
                    <div key={i} style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 13, fontWeight: 800, color: "var(--text)", marginBottom: 6 }}>{s.title}</div>
                      <div style={{ whiteSpace: "pre-line" }}>{s.text}</div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: "14px 18px", borderTop: "1px solid var(--border)", display: "flex", gap: 10 }}>
                  <button onClick={() => { setAgreedTerms(true); setShowTerms(false); }} style={{ flex: 1, padding: 12, background: "linear-gradient(135deg, var(--green), var(--green-d))", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 800, cursor: "pointer", fontFamily: "var(--font)" }}>
                    ✅ Kabul Ediyorum
                  </button>
                  <button onClick={() => setShowTerms(false)} style={{ padding: "12px 16px", background: "var(--bg3)", color: "var(--text2)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 13, cursor: "pointer", fontFamily: "var(--font)" }}>
                    Kapat
                  </button>
                </div>
              </div>
            </div>
          )}

          {error && <div className="auth-error">{error}</div>}
          {mode === "register" && (
            <>
              <input className="auth-input" placeholder={t.full_name} value={form.full_name} onChange={e => set("full_name", e.target.value)} />
              <input className="auth-input" placeholder={t.username} value={form.username} onChange={e => set("username", e.target.value.toLowerCase())} />
            </>
          )}
          <input className="auth-input" type="email" placeholder={t.email} value={form.email} onChange={e => set("email", e.target.value)} />
          <input className="auth-input" type="password" placeholder={t.password} value={form.password} onChange={e => set("password", e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} />

          {mode === "login" && (
            <div style={{ textAlign: "right" }}>
              <span onClick={() => { setShowReset(true); setError(""); setResetEmail(form.email); }} style={{ fontSize: 12, color: "var(--green)", fontWeight: 600, cursor: "pointer" }}>
                Parolanı mı unuttun?
              </span>
            </div>
          )}

          {/* Sözleşme checkbox - sadece kayıt modunda */}
          {mode === "register" && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div onClick={() => setAgreedTerms(a => !a)} style={{ width: 20, height: 20, borderRadius: 6, flexShrink: 0, cursor: "pointer", border: `2px solid ${agreedTerms ? "var(--green)" : "rgba(255,255,255,0.2)"}`, background: agreedTerms ? "var(--green)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "var(--tr)", marginTop: 2 }}>
                {agreedTerms && <span style={{ color: "#fff", fontSize: 11, fontWeight: 900 }}>✓</span>}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
                <span onClick={() => setShowTerms(true)} style={{ color: "var(--green)", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}>Kullanıcı Sözleşmesi</span>
                {" "}ve{" "}
                <span onClick={() => setShowTerms(true)} style={{ color: "var(--green)", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}>Topluluk Kuralları</span>
                'nı okudum ve kabul ediyorum.
              </div>
            </div>
          )}

          <button className="auth-btn" onClick={submit} disabled={loading || (mode === "register" && !agreedTerms)}>
            {loading ? "..." : mode === "login" ? t.login : t.register}
          </button>

          {/* Google ile giriş */}
          <div className="auth-divider">veya</div>
          <button
            onClick={handleGoogleLogin}
            style={{
              width: "100%", padding: "13px", border: "1.5px solid rgba(255,255,255,0.15)",
              borderRadius: "var(--rf)", background: "rgba(255,255,255,0.08)",
              color: "#fff", fontSize: "14px", fontWeight: "700", cursor: "pointer",
              fontFamily: "var(--font)", transition: "var(--tr)",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
              <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
              <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
              <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
            </svg>
            Google ile Devam Et
          </button>
          <div className="auth-switch">
            {mode === "login" ? t.no_account : t.have_account}{" "}
            <span onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>
              {mode === "login" ? t.register : t.login}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
// ─── POST COMPONENT ───────────────────────────────────────────────────────────
// ─── COMMENT ITEM ─────────────────────────────────────────────────────────────
const CommentItem = ({ comment, currentUser, onReply }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(comment.likes_count || 0);
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");

  const toggleLike = async () => {
    if (!currentUser) return;
    if (liked) {
      await supabase.from("comments").update({ likes_count: likes - 1 }).eq("id", comment.id);
      setLiked(false); setLikes(l => l - 1);
    } else {
      await supabase.from("comments").update({ likes_count: likes + 1 }).eq("id", comment.id);
      setLiked(true); setLikes(l => l + 1);
    }
  };

  const sendReply = () => {
    if (!replyText.trim()) return;
    onReply(`@${comment.users?.username} ${replyText.trim()}`);
    setReplyText("");
    setShowReply(false);
  };

  return (
    <div className="comment-item">
      <Av user={comment.users} size={30} />
      <div className="comment-content">
        <div className="comment-name">{comment.users?.full_name}</div>
        <div className="comment-text">{comment.content}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 5 }}>
          <span className="comment-time">{timeAgo(comment.created_at)}</span>
          <button onClick={() => setShowReply(s => !s)} style={{ fontSize: 11, color: "var(--text2)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
            Yanıtla
          </button>
          <button onClick={toggleLike} style={{ fontSize: 11, color: liked ? "var(--green)" : "var(--text2)", background: "none", border: "none", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
            {liked ? "💚" : "🤍"} {likes > 0 && likes}
          </button>
        </div>
        {showReply && (
          <div style={{ display: "flex", gap: 7, marginTop: 7 }}>
            <input
              style={{ flex: 1, background: "var(--bg3)", border: "1.5px solid var(--border)", borderRadius: "var(--rs)", padding: "7px 10px", fontSize: 12, color: "var(--text)", fontFamily: "var(--font)", outline: "none" }}
              placeholder="Yanıt yaz..."
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendReply()}
              autoFocus
            />
            <button onClick={sendReply} style={{ background: "var(--green)", color: "#fff", border: "none", borderRadius: "var(--rs)", padding: "7px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font)" }}>
              Gönder
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const PostCard = ({ post, currentUser, t, onProfileClick }) => {
  const [liked, setLiked] = useState(false);
  const [likedChecked, setLikedChecked] = useState(false);
  const [likes, setLikes] = useState(post.likes_count || 0);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [loadingComments, setLoadingComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [views, setViews] = useState(post.views_count || 0);
  const menuRef = useRef(null);

  const isOwner = currentUser?.id === post.user_id;

  // Görüntüleme sayısını artır
  useEffect(() => {
    if (!post?.id || !currentUser) return;
    const newCount = (post.views_count || 0) + 1;
    supabase.from("posts").update({ views_count: newCount }).eq("id", post.id);
    setViews(newCount);
  }, [post?.id]);

  useEffect(() => {
    if (!showMenu) return;
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showMenu]);

  useEffect(() => {
    if (currentUser) {
      supabase.from("likes").select("id").eq("post_id", post.id).eq("user_id", currentUser.id).maybeSingle()
        .then(({ data }) => { setLiked(!!data); setLikedChecked(true); });
    } else {
      setLikedChecked(true);
    }
  }, [post.id, currentUser?.id]);

  const toggleLike = async () => {
    if (!currentUser || !likedChecked) return;
    if (liked) {
      await supabase.from("likes").delete().eq("post_id", post.id).eq("user_id", currentUser.id);
      setLiked(false); setLikes(l => Math.max(0, l - 1));
    } else {
      await supabase.from("likes").insert({ post_id: post.id, user_id: currentUser.id });
      setLiked(true); setLikes(l => l + 1);
    }
  };

  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(post.content);
  const [isEdited, setIsEdited] = useState(post.is_edited || false);

  const saveEdit = async () => {
    if (!editText.trim()) return;
    await supabase.from("posts").update({
      content: editText.trim(),
      is_edited: true,
      edited_at: new Date().toISOString()
    }).eq("id", post.id);
    setIsEdited(true);
    setEditing(false);
    setShowMenu(false);
  };

  const deletePost = async () => {
    if (!window.confirm("Bu paylaşımı silmek istiyor musun?")) return;
    await supabase.from("posts").delete().eq("id", post.id);
    setDeleted(true);
    setShowMenu(false);
  };

  const loadComments = async () => {
    setLoadingComments(true);
    const { data } = await supabase.from("comments").select("*, users(*)").eq("post_id", post.id).order("created_at", { ascending: true });
    setComments(data || []);
    setLoadingComments(false);
  };

  const toggleComments = () => {
    if (!showComments) loadComments();
    setShowComments(s => !s);
  };

  const sendComment = async (text) => {
    const content = (typeof text === "string" ? text : commentText).trim();
    if (!content || !currentUser) return;
    await supabase.from("comments").insert({ post_id: post.id, user_id: currentUser.id, content });
    if (typeof text !== "string") setCommentText("");
    loadComments();
  };

  const tagClass = { Duyuru: "tag-n", Spor: "tag-g", Harran: "tag-g", Kültür: "tag-y", Yemek: "tag-y" };
  const isAnon = post.is_anonymous;

  if (deleted) return null;

  return (
    <div className={`post ${isAnon ? "anon-post" : ""}`}>
      <div className="post-hdr">
        <div onClick={() => !isAnon && onProfileClick(post.users)} style={{ cursor: isAnon ? "default" : "pointer" }}>
          <div className={`av ${isAnon ? "anon-av" : ""}`} style={{ width: 40, height: 40, fontSize: 14, background: isAnon ? "linear-gradient(135deg,#6B4FA0,#4A2F80)" : (post.users?.avatar_url ? "transparent" : avColor(post.users?.id)), overflow: "hidden", border: "2px solid var(--border)" }}>
            {isAnon ? "👤" : post.users?.avatar_url
              ? <img src={post.users.avatar_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
              : (post.users?.full_name || "?")[0]}
          </div>
        </div>
        <div className="post-meta">
          <div className="post-name-row">
            <span className={`pname ${isAnon ? "anon-name" : ""}`} onClick={() => !isAnon && onProfileClick(post.users)}>
              {isAnon ? getAnonName(post.user_id, post.users?.anon_id) : (post.users?.full_name || "Kullanıcı")}
            </span>
            {!isAnon && post.users?.is_verified && <Verified />}
            {isAnon && <span className="anon-badge">🕵️ Gizli</span>}
          </div>
          {!isAnon && <span className="phandle">@{post.users?.username}</span>}
        </div>
        <span className="ptime">{timeAgo(post.created_at)}</span>

        {/* Üç nokta menü */}
        <div ref={menuRef} style={{ position: "relative" }}>
          <button className="post-more" onClick={() => setShowMenu(m => !m)}>⋯</button>
          {showMenu && (
            <div style={{
              position: "absolute", right: 0, top: 34, zIndex: 50,
              background: "var(--bg2)", border: "1px solid var(--border)",
              borderRadius: 14, boxShadow: "var(--shadow-lg)",
              minWidth: 160, overflow: "hidden",
            }}>
              {isOwner && (
                <>
                  <button onClick={() => { setEditing(true); setShowMenu(false); }} style={{
                    width: "100%", padding: "12px 16px", border: "none", background: "none",
                    color: "var(--text)", fontSize: 13, fontWeight: 700, cursor: "pointer",
                    fontFamily: "var(--font)", textAlign: "left", display: "flex",
                    alignItems: "center", gap: 8,
                  }}>
                    ✏️ Düzenle
                  </button>
                  <button onClick={deletePost} style={{
                    width: "100%", padding: "12px 16px", border: "none", background: "none",
                    color: "#E53935", fontSize: 13, fontWeight: 700, cursor: "pointer",
                    fontFamily: "var(--font)", textAlign: "left", display: "flex",
                    alignItems: "center", gap: 8,
                  }}>
                    🗑️ Paylaşımı Sil
                  </button>
                </>
              )}
              {!isOwner && (
                <button onClick={async () => {
                  if (!currentUser) return;
                  const reason = window.prompt("Şikayet sebebi:");
                  if (!reason) return;
                  await supabase.from("reports").insert({ reporter_id: currentUser.id, reported_post_id: post.id, reason });
                  alert("Şikayetiniz alındı.");
                  setShowMenu(false);
                }} style={{
                  width: "100%", padding: "12px 16px", border: "none", background: "none",
                  color: "var(--text2)", fontSize: 13, fontWeight: 600, cursor: "pointer",
                  fontFamily: "var(--font)", textAlign: "left", display: "flex",
                  alignItems: "center", gap: 8,
                }}>
                  🚩 Şikayet Et
                </button>
              )}
              <button onClick={() => setShowMenu(false)} style={{
                width: "100%", padding: "10px 16px", border: "none", background: "none",
                color: "var(--text3)", fontSize: 12, cursor: "pointer",
                fontFamily: "var(--font)", textAlign: "left",
              }}>
                İptal
              </button>
            </div>
          )}
        </div>
      </div>
      {post.tag && <span className={`ptag ${tagClass[post.tag] || "tag-g"}`}>{post.tag}</span>}
      {post.bg_color ? (
        <div style={{
          background: post.bg_color, borderRadius: 14, padding: "20px 16px",
          marginBottom: 11, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 100,
        }}>
          {editing ? (
            <textarea value={editText} onChange={e => setEditText(e.target.value)}
              style={{ background: "none", border: "none", outline: "none", resize: "none", color: "#fff", fontFamily: "var(--font)", fontSize: 18, fontWeight: 700, textAlign: "center", width: "100%", minHeight: 70 }} />
          ) : (
            <p style={{ color: "#fff", fontSize: 18, fontWeight: 700, textAlign: "center", lineHeight: 1.5, textShadow: "0 1px 4px rgba(0,0,0,0.3)", whiteSpace: "pre-wrap", margin: 0 }}>{editText}</p>
          )}
        </div>
      ) : editing ? (
        <textarea value={editText} onChange={e => setEditText(e.target.value)}
          className="composer-in" style={{ marginBottom: 8 }} />
      ) : (
        <p className="ptext">{editText}</p>
      )}
      {/* Düzenlendi etiketi */}
      {isEdited && !editing && (
        <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 6, fontStyle: "italic" }}>
          ✏️ düzenlendi
        </div>
      )}
      {/* Düzenleme butonları */}
      {editing && (
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <button onClick={saveEdit} style={{ padding: "7px 16px", background: "var(--green)", color: "#fff", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font)" }}>
            ✓ Kaydet
          </button>
          <button onClick={() => { setEditing(false); setEditText(post.content); }} style={{ padding: "7px 14px", background: "var(--bg3)", color: "var(--text2)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 13, cursor: "pointer", fontFamily: "var(--font)" }}>
            İptal
          </button>
        </div>
      )}
      {post.media_url && <img src={post.media_url} className="pimg" alt="" />}
      <div className="pactions">
        <button className="pact" onClick={toggleComments}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
          {post.comments_count || 0}
        </button>
        <button className="pact">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 014-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 01-4 4H3" /></svg>
          {post.reposts_count || 0}
        </button>
        <button className={`pact ${liked ? "liked" : ""}`} onClick={toggleLike}>
          <svg viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
          {likes}
        </button>
        <div className="sp" />
        {/* Görüntüleme sayısı */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text3)", fontSize: 13 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          <span>{views > 999 ? `${(views/1000).toFixed(1)}B` : views}</span>
        </div>
      </div>
      {showComments && (
        <div className="comments-section">
          {loadingComments ? <div className="loading"><div className="spinner" /></div> : (
            comments.map(c => (
              <CommentItem key={c.id} comment={c} currentUser={currentUser} onReply={sendComment} />
            ))
          )}
          <div className="comment-input-row">
            <input className="comment-input" placeholder={t.comment} value={commentText} onChange={e => setCommentText(e.target.value)} onKeyDown={e => e.key === "Enter" && sendComment()} />
            <button className="comment-send" onClick={() => sendComment()}>{t.reply}</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── iOS INSTALL BANNER ───────────────────────────────────────────────────────
const IOSInstallBanner = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone;
    const dismissed = localStorage.getItem("ios-banner-dismissed");
    if (isIOS && !isStandalone && !dismissed) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: "linear-gradient(135deg, #0D1F14, #111E47)",
      borderTop: "2px solid var(--yellow)",
      padding: "16px 18px 28px",
      display: "flex", alignItems: "center", gap: 14,
      boxShadow: "0 -8px 32px rgba(0,0,0,0.5)",
    }}>
      {/* Logo */}
      <div style={{
        width: 48, height: 48, borderRadius: 12, flexShrink: 0,
        background: "linear-gradient(145deg, #0D1F14, #111E47)",
        border: "2px solid rgba(245,195,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 24, fontWeight: 900, fontFamily: "Arial Black, sans-serif",
      }}>
        <span style={{ background: "linear-gradient(160deg,#FFE066,#F5C300)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>S</span>
        <span style={{ color: "#fff" }}>H</span>
      </div>

      {/* Yazı */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 4 }}>
          SosyalHarran'ı Yükle
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>
          <span style={{ color: "var(--yellow)", fontWeight: 700 }}>Paylaş</span> butonuna bas →{" "}
          <span style={{ color: "var(--yellow)", fontWeight: 700 }}>Ana Ekrana Ekle</span> seç
        </div>
        {/* Paylaş ikonu görseli */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
            <polyline points="16 6 12 2 8 6"/>
            <line x1="12" y1="2" x2="12" y2="15"/>
          </svg>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
            Safari alt menüsündeki paylaş ikonu
          </span>
        </div>
      </div>

      {/* Kapat */}
      <button onClick={() => { setShow(false); localStorage.setItem("ios-banner-dismissed", "1"); }}
        style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", color: "rgba(255,255,255,0.6)", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        ✕
      </button>
    </div>
  );
};


const SoundSystem = (() => {
  function mkAC() { return new (window.AudioContext || window.webkitAudioContext)(); }

  function mkRev(ac, secs, decay) {
    const conv = ac.createConvolver();
    const len = ac.sampleRate * secs;
    const buf = ac.createBuffer(2, len, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++)
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    conv.buffer = buf;
    return conv;
  }

  function playNotification() {
    try {
      const ac = mkAC();
      const conv = mkRev(ac, 1.2, 2.2);
      const hiShelf = ac.createBiquadFilter();
      hiShelf.type = 'highshelf'; hiShelf.frequency.value = 4000; hiShelf.gain.value = 6;
      const master = ac.createGain();
      hiShelf.connect(conv); conv.connect(master); master.connect(ac.destination);
      master.gain.value = 0.75;

      function crystalNote(fund, t, dur, vol) {
        const harmonics = [1,2,3,4,5,6,7,8,9,10,12,16];
        const amps = [1,0.5,0.25,0.18,0.1,0.07,0.05,0.035,0.025,0.018,0.012,0.007];
        harmonics.forEach((h, i) => {
          const o = ac.createOscillator(), g = ac.createGain();
          o.connect(g); g.connect(hiShelf); o.type = 'sine'; o.frequency.value = fund * h;
          const decay = dur * Math.max(0.2, 1 - i * 0.07);
          g.gain.setValueAtTime(0, ac.currentTime + t);
          g.gain.linearRampToValueAtTime(vol * amps[i], ac.currentTime + t + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + decay);
          o.start(ac.currentTime + t); o.stop(ac.currentTime + t + decay + 0.05);
        });
        [-3, 3].forEach(cents => {
          const o2 = ac.createOscillator(), g2 = ac.createGain();
          o2.connect(g2); g2.connect(hiShelf); o2.type = 'sine';
          o2.frequency.value = fund * Math.pow(2, cents / 1200);
          g2.gain.setValueAtTime(0, ac.currentTime + t);
          g2.gain.linearRampToValueAtTime(vol * 0.08, ac.currentTime + t + 0.005);
          g2.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + dur * 0.6);
          o2.start(ac.currentTime + t); o2.stop(ac.currentTime + t + dur * 0.65);
        });
      }

      [[523.25, 0.00, 1.2, 0.28], [659.25, 0.10, 1.0, 0.24],
       [783.99, 0.20, 0.9, 0.22], [1046.5, 0.30, 1.1, 0.20]].forEach(([f,t,d,v]) => crystalNote(f,t,d,v));

      [[523.25, 0], [659.25, 0.1], [783.99, 0.2], [1046.5, 0.3]].forEach(([f, t]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.connect(g); g.connect(conv); o.type = 'sine'; o.frequency.value = f * 8;
        g.gain.setValueAtTime(0, ac.currentTime + t);
        g.gain.linearRampToValueAtTime(0.015, ac.currentTime + t + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + 0.04);
        o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.05);
      });
    } catch(e) {}
  }

  function playMessage() {
    try {
      const ac = mkAC();
      const conv = mkRev(ac, 0.35, 4);
      const bodyEQ = ac.createBiquadFilter();
      bodyEQ.type = 'peaking'; bodyEQ.frequency.value = 240; bodyEQ.gain.value = 8; bodyEQ.Q.value = 1.2;
      const brightEQ = ac.createBiquadFilter();
      brightEQ.type = 'peaking'; brightEQ.frequency.value = 3200; brightEQ.gain.value = 4; brightEQ.Q.value = 0.8;
      const hiPass = ac.createBiquadFilter();
      hiPass.type = 'highpass'; hiPass.frequency.value = 80;
      const master = ac.createGain();
      bodyEQ.connect(brightEQ); brightEQ.connect(hiPass); hiPass.connect(conv);
      conv.connect(master); master.connect(ac.destination); master.gain.value = 1.0;

      function ksPluck(freq, startTime, decayCoef, vol, brightness = 0.5) {
        const N = Math.round(ac.sampleRate / freq);
        const totalLen = Math.round(ac.sampleRate * 2.8);
        const buf = ac.createBuffer(1, totalLen, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < N; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.7 + Math.sin(2 * Math.PI * i / N) * 0.2 + (i < N/2 ? 0.1 : -0.1);
        }
        const lp = 0.5 + brightness * 0.2;
        for (let i = N; i < totalLen; i++) {
          const p1 = data[i - N], p2 = i - N + 1 < totalLen ? data[i - N + 1] : p1;
          data[i] = decayCoef * (lp * p1 + (1 - lp) * p2);
        }
        const src = ac.createBufferSource();
        src.buffer = buf;
        const g = ac.createGain();
        src.connect(g); g.connect(bodyEQ);
        g.gain.setValueAtTime(vol, ac.currentTime + startTime);
        g.gain.setValueAtTime(vol * 0.85, ac.currentTime + startTime + 0.05);
        g.gain.setValueAtTime(vol * 0.6, ac.currentTime + startTime + 0.3);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + startTime + 2.4);
        src.start(ac.currentTime + startTime); src.stop(ac.currentTime + startTime + 2.6);
      }

      function penaStrike(t, intensity) {
        const noiseLen = Math.round(ac.sampleRate * 0.008);
        const nBuf = ac.createBuffer(1, noiseLen, ac.sampleRate);
        const nd = nBuf.getChannelData(0);
        for (let i = 0; i < noiseLen; i++) nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / noiseLen, 1.5);
        const src = ac.createBufferSource(), filt = ac.createBiquadFilter(), g = ac.createGain();
        src.buffer = nBuf; filt.type = 'bandpass'; filt.frequency.value = 900; filt.Q.value = 0.6;
        src.connect(filt); filt.connect(g); g.connect(master);
        g.gain.value = intensity * 0.18;
        src.start(ac.currentTime + t); src.stop(ac.currentTime + t + 0.012);
      }

      // Sub bass gürlük
      const subOsc = ac.createOscillator(), subGain = ac.createGain();
      subOsc.type = 'sine'; subOsc.frequency.value = 130;
      subOsc.connect(subGain); subGain.connect(master);
      subGain.gain.setValueAtTime(0, ac.currentTime);
      subGain.gain.linearRampToValueAtTime(0.15, ac.currentTime + 0.01);
      subGain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.4);
      subOsc.start(ac.currentTime); subOsc.stop(ac.currentTime + 0.45);

      penaStrike(0.0, 1.4);
      ksPluck(261.6, 0.001, 0.9965, 0.70, 0.55);
      penaStrike(0.17, 1.0);
      ksPluck(329.6, 0.171, 0.9945, 0.54, 0.65);
      ksPluck(196.0, 0.001, 0.9900, 0.10, 0.3);
    } catch(e) {}
  }

  return { playNotification, playMessage };
})();


const AdCard = ({ ad, currentUser }) => {
  const handleClick = async () => {
    // Tıklama logu
    await supabase.from("ad_logs").insert({ ad_id: ad.id, user_id: currentUser?.id, event_type: "click" });
    if (ad.target_url) window.open(ad.target_url, "_blank");
  };

  useEffect(() => {
    // Gösterim logu
    supabase.from("ad_logs").insert({ ad_id: ad.id, user_id: currentUser?.id, event_type: "impression" });
    supabase.from("ads").update({ impressions: (ad.impressions || 0) + 1 }).eq("id", ad.id);
  }, [ad.id]);

  return (
    <div
      onClick={handleClick}
      style={{
        background: "var(--bg2)", borderBottom: "1px solid var(--border)",
        padding: "12px 16px", cursor: "pointer", transition: "var(--tr)",
        borderLeft: "3px solid var(--yellow)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {ad.image_url && (
          <img src={ad.image_url} alt="" style={{ width: 56, height: 56, borderRadius: 10, objectFit: "cover", flexShrink: 0 }} />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--gold)", background: "var(--yellow-l)", padding: "1px 7px", borderRadius: 999 }}>Sponsorlu</span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>{ad.title}</div>
          {ad.description && <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.4 }}>{ad.description}</div>}
        </div>
        <div style={{ color: "var(--text3)", fontSize: 18, flexShrink: 0 }}>›</div>
      </div>
    </div>
  );
};

// ─── ADMIN REKLAM YÖNETİMİ ───────────────────────────────────────────────────
const AdminAdsPanel = ({ onBack }) => {
  const [tab, setTab] = useState("ads");
  const [ads, setAds] = useState([]);
  const [advertisers, setAdvertisers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", target_url: "", ad_type: "feed", budget: "", cost_per_click: "", ends_at: "" });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  useEffect(() => { loadData(); }, [tab]);

  const loadData = async () => {
    setLoading(true);
    if (tab === "ads") {
      const { data } = await supabase.from("ads").select("*").order("created_at", { ascending: false });
      setAds(data || []);
    } else {
      const { data } = await supabase.from("advertisers").select("*").order("created_at", { ascending: false });
      setAdvertisers(data || []);
    }
    setLoading(false);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const saveAd = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    let imageUrl = null;
    if (imageFile) {
      const ext = imageFile.name.split(".").pop();
      const path = `ads/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("ads").upload(path, imageFile, { upsert: true });
      if (!error) {
        const { data } = supabase.storage.from("ads").getPublicUrl(path);
        imageUrl = data.publicUrl;
      }
    }
    await supabase.from("ads").insert({
      title: form.title,
      description: form.description,
      target_url: form.target_url,
      ad_type: form.ad_type,
      image_url: imageUrl,
      budget: parseFloat(form.budget) || 0,
      cost_per_click: parseFloat(form.cost_per_click) || 0,
      ends_at: form.ends_at || null,
      is_active: true,
    });
    setForm({ title: "", description: "", target_url: "", ad_type: "feed", budget: "", cost_per_click: "", ends_at: "" });
    setImageFile(null); setImagePreview(null);
    setShowForm(false);
    setSaving(false);
    loadData();
  };

  const toggleAd = async (ad) => {
    await supabase.from("ads").update({ is_active: !ad.is_active }).eq("id", ad.id);
    setAds(prev => prev.map(a => a.id === ad.id ? { ...a, is_active: !a.is_active } : a));
  };

  const deleteAd = async (id) => {
    if (!window.confirm("Bu reklamı silmek istiyor musun?")) return;
    await supabase.from("ads").delete().eq("id", id);
    setAds(prev => prev.filter(a => a.id !== id));
  };

  const s = { padding: "12px 16px", borderBottom: "1px solid var(--border)" };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg)" }}>
      <div style={{ background: "var(--navy)", padding: "0 16px", borderBottom: "2px solid var(--yellow)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 54 }}>
          <button onClick={onBack} style={{ width: 30, height: 30, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 17, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
          <span style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>💰 Reklam Yönetimi</span>
          <button onClick={() => setShowForm(true)} style={{ marginLeft: "auto", background: "var(--green)", color: "#fff", border: "none", borderRadius: 10, padding: "6px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>+ Yeni Reklam</button>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {["ads", "advertisers"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "8px 0", fontSize: 11, fontWeight: 700, border: "none", cursor: "pointer", background: "none", color: tab === t ? "#fff" : "rgba(255,255,255,0.4)", borderBottom: tab === t ? "2.5px solid var(--yellow)" : "2.5px solid transparent", fontFamily: "var(--font)" }}>
              {t === "ads" ? "📢 Reklamlar" : "🏢 Reklamverenler"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Yeni Reklam Formu */}
        {showForm && (
          <div style={{ background: "var(--bg2)", padding: 16, borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>Yeni Reklam Ekle</div>
            <input className="fin" placeholder="Reklam başlığı *" value={form.title} onChange={e => set("title", e.target.value)} />
            <textarea className="fin fta" placeholder="Açıklama" value={form.description} onChange={e => set("description", e.target.value)} style={{ minHeight: 60 }} />
            <input className="fin" placeholder="Hedef URL (https://...)" value={form.target_url} onChange={e => set("target_url", e.target.value)} />
            <div style={{ display: "flex", gap: 8 }}>
              <input className="fin" placeholder="Bütçe (₺)" value={form.budget} onChange={e => set("budget", e.target.value)} style={{ flex: 1 }} />
              <input className="fin" placeholder="Tıklama başı ücret (₺)" value={form.cost_per_click} onChange={e => set("cost_per_click", e.target.value)} style={{ flex: 1 }} />
            </div>
            <input className="fin" type="date" placeholder="Bitiş tarihi" value={form.ends_at} onChange={e => set("ends_at", e.target.value)} />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button onClick={() => fileRef.current?.click()} style={{ background: "var(--bg3)", border: "1.5px solid var(--border)", borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", color: "var(--text2)", fontFamily: "var(--font)" }}>🖼️ Görsel Ekle</button>
              {imagePreview && <img src={imagePreview} alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover" }} />}
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageSelect} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={saveAd} disabled={saving || !form.title.trim()} style={{ flex: 1, background: "var(--green)", color: "#fff", border: "none", borderRadius: 10, padding: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font)" }}>
                {saving ? "Kaydediliyor..." : "Kaydet"}
              </button>
              <button onClick={() => setShowForm(false)} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 10, padding: 10, fontSize: 13, cursor: "pointer", fontFamily: "var(--font)", color: "var(--text2)" }}>İptal</button>
            </div>
          </div>
        )}

        {loading ? <div className="loading"><div className="spinner" /></div> : (
          tab === "ads" ? (
            ads.length === 0 ? (
              <div className="empty"><span className="empty-ico">📢</span><span className="empty-txt">Henüz reklam yok</span></div>
            ) : ads.map(ad => (
              <div key={ad.id} style={s}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  {ad.image_url && <img src={ad.image_url} alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text)" }}>{ad.title}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: "1px 7px", borderRadius: 999, background: ad.is_active ? "var(--green-l)" : "var(--bg4)", color: ad.is_active ? "var(--green)" : "var(--text3)" }}>
                        {ad.is_active ? "Aktif" : "Pasif"}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text2)", marginBottom: 4 }}>{ad.description}</div>
                    <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--text3)" }}>
                      <span>👁️ {ad.impressions || 0} gösterim</span>
                      <span>🖱️ {ad.clicks || 0} tıklama</span>
                      <span>💰 ₺{ad.budget || 0} bütçe</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button onClick={() => toggleAd(ad)} style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 8, border: `1px solid ${ad.is_active ? "#E5393520" : "#1A7A3C20"}`, background: ad.is_active ? "rgba(229,57,53,0.08)" : "var(--green-l)", color: ad.is_active ? "#E53935" : "var(--green)", cursor: "pointer", fontFamily: "var(--font)" }}>
                    {ad.is_active ? "Durdur" : "Aktif Et"}
                  </button>
                  <button onClick={() => deleteAd(ad.id)} style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 8, border: "1px solid rgba(229,57,53,0.2)", background: "rgba(229,57,53,0.08)", color: "#E53935", cursor: "pointer", fontFamily: "var(--font)" }}>Sil</button>
                </div>
              </div>
            ))
          ) : (
            advertisers.length === 0 ? (
              <div className="empty"><span className="empty-ico">🏢</span><span className="empty-txt">Henüz reklamveren yok</span></div>
            ) : advertisers.map(a => (
              <div key={a.id} style={s}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{a.business_name}</div>
                <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 2 }}>{a.contact_email} · {a.contact_phone}</div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
};


// ─── QUICK COMPOSER (Modal için) ──────────────────────────────────────────────
const QuickComposer = ({ currentUser, onSuccess }) => {
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);
  const [isAnon, setIsAnon] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);
  const [mediaFile, setMediaFile] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const fileRef = useRef(null);
  const selectedBg = BG_COLORS[bgIndex];

  const handleMedia = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMediaFile(file);
    setMediaPreview(URL.createObjectURL(file));
    setBgIndex(0);
  };

  const share = async () => {
    if (!text.trim() || !currentUser) return;
    setPosting(true);
    let mediaUrl = null;
    if (mediaFile) {
      const ext = mediaFile.name.split(".").pop();
      const path = `${currentUser.id}/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("posts").upload(path, mediaFile, { upsert: true });
      if (!error) {
        const { data } = supabase.storage.from("posts").getPublicUrl(path);
        mediaUrl = data.publicUrl;
      }
    }
    await supabase.from("posts").insert({
      user_id: currentUser.id,
      content: text.trim(),
      is_anonymous: isAnon,
      media_url: mediaUrl,
      bg_color: selectedBg,
    });
    setPosting(false);
    onSuccess();
  };

  return (
    <div style={{ display: "flex", gap: 12, width: "100%", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, flexShrink: 0 }}>
        <div className="composer-av" style={{ background: isAnon ? "linear-gradient(135deg,#6B4FA0,#4A2F80)" : undefined }}>
          {isAnon ? "👤" : (currentUser?.full_name || "U")[0]}
        </div>
        <button onClick={() => setIsAnon(a => !a)} style={{ width: 28, height: 28, borderRadius: "50%", border: "none", cursor: "pointer", background: isAnon ? "rgba(107,79,160,0.2)" : "var(--bg3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, boxShadow: isAnon ? "0 0 0 2px #6B4FA0" : "0 0 0 1px var(--border)" }}>👤</button>
      </div>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {selectedBg && !mediaPreview ? (
          <div style={{ background: selectedBg, borderRadius: 14, minHeight: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 14 }}>
            <textarea style={{ background: "none", border: "none", outline: "none", resize: "none", color: "#fff", fontFamily: "var(--font)", fontSize: 17, fontWeight: 700, textAlign: "center", width: "100%", minHeight: 70, textShadow: "0 1px 4px rgba(0,0,0,0.3)" }} placeholder="Aklındakileri yaz..." value={text} onChange={e => setText(e.target.value)} rows={3} />
          </div>
        ) : (
          <textarea className="composer-in" placeholder={isAnon ? "Anonim paylaşım..." : "Aklındakileri paylaş..."} value={text} onChange={e => setText(e.target.value)} rows={3} />
        )}
        {mediaPreview && (
          <div style={{ position: "relative" }}>
            <img src={mediaPreview} alt="" style={{ width: "100%", borderRadius: 12, maxHeight: 180, objectFit: "cover" }} />
            <button onClick={() => { setMediaFile(null); setMediaPreview(null); }} style={{ position: "absolute", top: 6, right: 6, width: 24, height: 24, borderRadius: "50%", background: "rgba(0,0,0,0.6)", border: "none", color: "#fff", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          </div>
        )}
        {!mediaPreview && (
          <div style={{ width: "100%", overflow: "hidden" }}>
            <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 6, fontWeight: 600, letterSpacing: 0.3 }}>
              🎨 Arkaplan rengi
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, overflowX: "auto", paddingBottom: 4, msOverflowStyle: "none", scrollbarWidth: "none" }}>
              {/* Renksiz */}
              <button
                onClick={() => setBgIndex(0)}
                style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0, border: bgIndex === 0 ? "2px solid var(--yellow)" : "1.5px solid var(--border)", background: "var(--bg3)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, boxShadow: bgIndex === 0 ? "0 0 0 2px var(--green)" : "none" }}
              >✕</button>
              {/* Renkler */}
              {BG_COLORS.slice(1).map((bg, i) => (
                <button key={i+1} onClick={() => setBgIndex(i+1)} style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0, border: bgIndex === i+1 ? "2px solid var(--yellow)" : "1.5px solid transparent", background: bg, cursor: "pointer", boxShadow: bgIndex === i+1 ? "0 0 0 2px var(--green)" : "0 1px 3px rgba(0,0,0,0.25)", transition: "all 0.12s" }} />
              ))}
              {/* Fotoğraf */}
              <button onClick={() => fileRef.current?.click()} style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0, border: "1.5px dashed var(--border)", background: "var(--bg3)", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>🖼️</button>
              <input ref={fileRef} type="file" accept="image/*,video/*" style={{ display: "none" }} onChange={handleMedia} />
            </div>
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>{isAnon && <span className="anon-label">Anonim</span>}</div>
          <button className="share-btn" onClick={share} disabled={posting || !text.trim()}>
            {posting ? "⏳" : "Paylaş"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── ANONİM KİMLİK SİSTEMİ ───────────────────────────────────────────────────
const ANON_PREFIXES = ["Kullanıcı", "Üye", "Kişi", "Profil", "Hesap", "Katılımcı", "Gönüllü", "Misafir", "Ziyaretçi", "Abone"];
const ANON_NOUNS = ["", "", "", "", "", "", "", "", "", ""];

function getAnonName(userId, anonId) {
  const hash = userId ? userId.split('').reduce((a, c) => a + c.charCodeAt(0), 0) : 0;
  const num = anonId || ((hash % 9000) + 1000);
  return `Anonim. ${num}`;
}

const BG_COLORS = [
  null,
  // Yeşiller
  "linear-gradient(135deg,#1A7A3C,#0F5228)",
  "linear-gradient(135deg,#2ECC71,#1A7A3C)",
  "linear-gradient(135deg,#27AE60,#1E8449)",
  "linear-gradient(135deg,#A8E063,#56AB2F)",
  // Maviler
  "linear-gradient(135deg,#1A2F6B,#111E47)",
  "linear-gradient(135deg,#2980B9,#1A5276)",
  "linear-gradient(135deg,#48C9B0,#1A8A7A)",
  "linear-gradient(135deg,#6DD5FA,#2980B9)",
  // Sarı/Turuncu/Altın
  "linear-gradient(135deg,#F5C300,#C8920A)",
  "linear-gradient(135deg,#F7971E,#FFD200)",
  "linear-gradient(135deg,#F9A825,#E65100)",
  "linear-gradient(135deg,#FF8C00,#C65000)",
  // Kırmızı/Pembe
  "linear-gradient(135deg,#E53935,#8B0000)",
  "linear-gradient(135deg,#FF6B6B,#C0392B)",
  "linear-gradient(135deg,#FF758C,#FF7EB3)",
  "linear-gradient(135deg,#C94B4B,#4B134F)",
  // Mor
  "linear-gradient(135deg,#6B4FA0,#3A1F70)",
  "linear-gradient(135deg,#A18CD1,#FBC2EB)",
  "linear-gradient(135deg,#8E44AD,#4A235A)",
  "linear-gradient(135deg,#DA8FFF,#8E44AD)",
  // Karanlık/Nötr
  "linear-gradient(135deg,#0D7377,#054548)",
  "linear-gradient(135deg,#333,#111)",
  "linear-gradient(135deg,#2C3E50,#0D1520)",
  "linear-gradient(135deg,#434343,#000000)",
  // Özel/Şanlıurfa
  "linear-gradient(135deg,#1A2F6B,#1A7A3C)",
  "linear-gradient(135deg,#F5C300,#1A7A3C)",
  "linear-gradient(135deg,#8B4513,#4A2900)",
  "linear-gradient(160deg,#0D1520,#1A2F6B,#1A7A3C)",
];

const FeedPage = ({ t, currentUser, tab, onProfileClick }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ads, setAds] = useState([]);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    let q = supabase.from("posts").select("*, users(*)").order("created_at", { ascending: false }).limit(30);
    if (tab === "following" && currentUser) {
      const { data: follows } = await supabase.from("follows").select("following_id").eq("follower_id", currentUser.id);
      if (follows?.length) q = q.in("user_id", follows.map(f => f.following_id));
      else { setPosts([]); setLoading(false); return; }
    } else if (tab === "for_you" && currentUser) {
      // Gizli hesapların postlarını filtrele - sadece takip edilenlerin gizli postları görünsün
      const { data: follows } = await supabase.from("follows").select("following_id").eq("follower_id", currentUser.id);
      const followingIds = (follows || []).map(f => f.following_id);
      const { data } = await q;
      const OFFICIAL_ID = "ce43f5d2-7fd2-4cb1-9320-bd262cee5ebb";
      const filtered = (data || []).filter(p => {
        if (p.user_id === OFFICIAL_ID) return true; // Resmi hesap - herkese görünür
        if (!p.users?.is_private) return true; // Açık hesap
        if (p.user_id === currentUser.id) return true; // Kendi postu
        return followingIds.includes(p.user_id); // Takip edilen gizli hesap
      });
      setPosts(filtered);
      setLoading(false);
      return;
    }
    const { data } = await q;
    setPosts(data || []);
    setLoading(false);
  }, [tab, currentUser?.id]);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  // Realtime - yeni post gelince otomatik güncelle
  useEffect(() => {
    const ch = supabase.channel("feed-realtime")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "posts" },
        async (p) => {
          const { data } = await supabase.from("posts").select("*, users(*)").eq("id", p.new.id).maybeSingle();
          if (!data) return;
          const OFFICIAL_ID = "ce43f5d2-7fd2-4cb1-9320-bd262cee5ebb";
          const isVisible = data.user_id === OFFICIAL_ID || !data.users?.is_private || data.user_id === currentUser?.id;
          if (isVisible) setPosts(prev => [data, ...prev]);
        })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "posts" },
        (p) => setPosts(prev => prev.filter(post => post.id !== p.old.id)))
      .subscribe();
    return () => supabase.removeChannel(ch);
  }, [currentUser?.id]);

  useEffect(() => {
    supabase.from("ads").select("*").eq("is_active", true).then(({ data }) => setAds(data || []));
  }, []);

  // Her 5 posttan sonra reklam göster
  const feedItems = [];
  posts.forEach((p, i) => {
    feedItems.push({ type: "post", data: p });
    if ((i + 1) % 5 === 0 && ads.length > 0) {
      feedItems.push({ type: "ad", data: ads[Math.floor(i / 5) % ads.length] });
    }
  });

  return (
    <div className="feed">
      {loading ? <div className="loading"><div className="spinner" /></div> : posts.length === 0 ? (
        <div className="empty"><span className="empty-ico">📝</span><span className="empty-txt">{t.no_posts}</span></div>
      ) : feedItems.map((item, i) =>
        item.type === "post"
          ? <PostCard key={item.data.id} post={item.data} currentUser={currentUser} t={t} onProfileClick={onProfileClick} />
          : <AdCard key={`ad-${i}`} ad={item.data} currentUser={currentUser} />
      )}
    </div>
  );
};

// ─── EXPLORE PAGE ─────────────────────────────────────────────────────────────
const ExplorePage = ({ t, onProfileClick, currentUser }) => {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [followingIds, setFollowingIds] = useState(new Set());
  const [loadingFollow, setLoadingFollow] = useState(null);

  useEffect(() => {
    supabase.from("users").select("*").limit(20).then(({ data }) => setUsers(data || []));
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    supabase.from("follows").select("following_id").eq("follower_id", currentUser.id)
      .then(({ data }) => setFollowingIds(new Set((data || []).map(f => f.following_id))));
  }, [currentUser?.id]);

  useEffect(() => {
    if (!search.trim()) { setSearchResults([]); return; }
    supabase.from("users").select("*")
      .or(`username.ilike.%${search}%,full_name.ilike.%${search}%`)
      .limit(10)
      .then(({ data }) => setSearchResults(data || []));
  }, [search]);

  const toggleFollow = async (e, u) => {
    e.stopPropagation();
    if (!currentUser) return;
    setLoadingFollow(u.id);
    const isFollowing = followingIds.has(u.id);
    if (isFollowing) {
      await supabase.from("follows").delete().eq("follower_id", currentUser.id).eq("following_id", u.id);
      setFollowingIds(prev => { const s = new Set(prev); s.delete(u.id); return s; });
    } else {
      await supabase.from("follows").insert({ follower_id: currentUser.id, following_id: u.id });
      setFollowingIds(prev => new Set([...prev, u.id]));
    }
    setLoadingFollow(null);
  };

  const displayUsers = search
    ? searchResults.filter(u => u.id !== currentUser?.id)
    : users.filter(u => u.id !== currentUser?.id && !followingIds.has(u.id));

  return (
    <div className="feed">
      <div className="search-bar">
        <div className="search-wrap">
          <span className="search-ico">🔍</span>
          <input className="search-in" placeholder={t.search} value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="sec">
        <div className="sec-title">👥 {search ? "Sonuçlar" : t.suggested}</div>
        {displayUsers.map(u => {
          const isFollowing = followingIds.has(u.id);
          return (
            <div key={u.id} className="user-card" onClick={() => onProfileClick(u)}>
              <Av user={u} size={44} />
              <div className="user-card-info">
                <div className="user-card-name">{u.full_name} {u.is_verified && <Verified />}</div>
                <div className="user-card-handle">@{u.username}</div>
              </div>
              <button
                className={`btn ${isFollowing ? "btn-o" : "btn-g"}`}
                style={{ flex: "none", padding: "7px 14px", fontSize: 12 }}
                onClick={e => toggleFollow(e, u)}
                disabled={loadingFollow === u.id}
              >
                {loadingFollow === u.id ? "..." : isFollowing ? t.unfollow : t.follow}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── NOTIFICATIONS PAGE ───────────────────────────────────────────────────────
const NotificationsPage = ({ t, currentUser }) => {
  const [notifs, setNotifs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    supabase.from("notifications").select("*, from_user:users!from_user_id(*)").eq("to_user_id", currentUser.id).order("created_at", { ascending: false }).limit(50)
      .then(({ data }) => { setNotifs(data || []); setLoading(false); });
  }, [currentUser?.id]);

  const icons = { like: "💚", follow: "👤", comment: "💬", repost: "🔁", announcement: "📣", follow_request: "🔒" };

  const handleFollowRequest = async (n, action) => {
    if (action === "accept") {
      // Takip et
      await supabase.from("follows").insert({ follower_id: n.from_user_id, following_id: currentUser.id });
      // İsteği güncelle
      await supabase.from("follow_requests").update({ status: "accepted" })
        .eq("requester_id", n.from_user_id).eq("target_id", currentUser.id);
      // Kabul bildirimi gönder
      await supabase.from("notifications").insert({
        to_user_id: n.from_user_id, from_user_id: currentUser.id,
        type: "follow", message: "takip isteğinizi kabul etti"
      });
    } else {
      await supabase.from("follow_requests").update({ status: "rejected" })
        .eq("requester_id", n.from_user_id).eq("target_id", currentUser.id);
    }
    // Bildirimi güncelle
    await supabase.from("notifications").update({ is_read: true }).eq("id", n.id);
    setNotifs(prev => prev.filter(x => x.id !== n.id));
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="feed">
      {notifs.length === 0 ? (
        <div className="empty"><span className="empty-ico">🔔</span><span className="empty-txt">{t.notifs} yok</span></div>
      ) : notifs.map(n => (
        <div key={n.id} className={`notif-item ${!n.is_read ? "unread" : ""}`} style={{ flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
            <div className="notif-ico">{icons[n.type] || "🔔"}</div>
            <div style={{ flex: 1 }}>
              <div className="notif-text"><span className="notif-name">{n.from_user?.full_name}</span> {n.message}</div>
              <div className="notif-time">{timeAgo(n.created_at)}</div>
            </div>
            <Av user={n.from_user} size={34} />
          </div>
          {/* Takip isteği kabul/red butonları */}
          {n.type === "follow_request" && (
            <div style={{ display: "flex", gap: 8, paddingLeft: 44 }}>
              <button onClick={() => handleFollowRequest(n, "accept")} style={{ padding: "7px 16px", background: "linear-gradient(135deg, var(--green), var(--green-d))", color: "#fff", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font)" }}>
                ✓ Kabul Et
              </button>
              <button onClick={() => handleFollowRequest(n, "reject")} style={{ padding: "7px 14px", background: "var(--bg3)", color: "var(--text2)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12, cursor: "pointer", fontFamily: "var(--font)" }}>
                ✗ Reddet
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

// ─── MESSAGES PAGE ────────────────────────────────────────────────────────────
const MessagesPage = ({ t, currentUser, onOpenChat }) => {
  const [convs, setConvs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuConv, setMenuConv] = useState(null);

  const loadConvs = async () => {
    if (!currentUser) return;
    const { data } = await supabase.from("conversations")
      .select("*, p1:users!participant_1(*), p2:users!participant_2(*)")
      .or(`participant_1.eq.${currentUser.id},participant_2.eq.${currentUser.id}`)
      .order("last_message_at", { ascending: false });
    // Sadece son mesajı olan konuşmaları göster
    const filtered = (data || []).filter(c => c.last_message);
    setConvs(filtered);
    setLoading(false);
  };

  useEffect(() => { loadConvs(); }, [currentUser?.id]);

  const deleteConv = async (convId) => {
    setMenuConv(null);
    if (!window.confirm("Bu konuşmayı tamamen silmek istiyor musun?")) return;
    await supabase.from("messages").delete().eq("conversation_id", convId);
    await supabase.from("conversations").delete().eq("id", convId);
    setConvs(prev => prev.filter(c => c.id !== convId));
  };

  const blockUser = async (otherUser) => {
    setMenuConv(null);
    if (!window.confirm(`${otherUser?.full_name} adlı kişiyi engellemek istiyor musun?`)) return;
    await supabase.from("blocks").insert({ blocker_id: currentUser.id, blocked_id: otherUser.id });
    alert(`${otherUser?.full_name} engellendi.`);
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="feed" onClick={() => setMenuConv(null)}>
      {convs.length === 0 ? (
        <div className="empty"><span className="empty-ico">💬</span><span className="empty-txt">Henüz mesaj yok</span></div>
      ) : convs.map(c => {
        const other = c.participant_1 === currentUser.id ? c.p2 : c.p1;
        return (
          <div key={c.id} style={{ position: "relative" }}>
            <div className="msg-item" onClick={() => onOpenChat(c, other)}>
              <Av user={other} size={46} />
              <div className="msg-info">
                <div className="msg-name-row">
                  <span className="msg-name">{other?.full_name}</span>
                  <span className="msg-time">{timeAgo(c.last_message_at)}</span>
                </div>
                <div className="msg-preview">{c.last_message || "..."}</div>
              </div>
              <button
                onClick={e => { e.stopPropagation(); setMenuConv(menuConv === c.id ? null : c.id); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text3)", fontSize: 20, padding: "8px", borderRadius: "50%", flexShrink: 0 }}
              >⋯</button>
            </div>

            {/* Konuşma menüsü */}
            {menuConv === c.id && (
              <div onClick={e => e.stopPropagation()} style={{
                position: "absolute", right: 14, top: 50, zIndex: 50,
                background: "var(--bg2)", border: "1px solid var(--border)",
                borderRadius: 14, boxShadow: "var(--shadow-lg)",
                minWidth: 180, overflow: "hidden",
              }}>
                <button onClick={() => deleteConv(c.id)} style={{ width: "100%", padding: "13px 16px", border: "none", background: "none", color: "#E53935", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font)", textAlign: "left", display: "flex", alignItems: "center", gap: 8 }}>
                  🗑️ Konuşmayı Sil
                </button>
                <button onClick={() => blockUser(other)} style={{ width: "100%", padding: "13px 16px", border: "none", background: "none", color: "var(--text2)", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font)", textAlign: "left", display: "flex", alignItems: "center", gap: 8 }}>
                  🚫 Engelle
                </button>
                <button onClick={() => setMenuConv(null)} style={{ width: "100%", padding: "10px 16px", border: "none", background: "none", color: "var(--text3)", fontSize: 12, cursor: "pointer", fontFamily: "var(--font)", textAlign: "left" }}>
                  İptal
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─── CHAT PAGE ────────────────────────────────────────────────────────────────
const ChatPage = ({ t, currentUser, conv, otherUser }) => {
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!conv?.id) return;
    supabase.from("messages").select("*").eq("conversation_id", conv.id).order("created_at", { ascending: true })
      .then(({ data }) => setMsgs(data || []));

    const ch = supabase.channel(`msgs:${conv.id}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${conv.id}` },
        p => {
          setMsgs(m => [...m, p.new]);
          if (p.new.sender_id !== currentUser.id) SoundSystem.playMessage();
        })
      .subscribe();
    return () => supabase.removeChannel(ch);
  }, [conv?.id]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = async () => {
    if (!text.trim() || !conv?.id) return;
    await supabase.from("messages").insert({ conversation_id: conv.id, sender_id: currentUser.id, content: text.trim() });
    await supabase.from("conversations").update({ last_message: text.trim(), last_message_at: new Date().toISOString() }).eq("id", conv.id);
    setText("");
  };

  const sendImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !conv?.id) return;
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `messages/${conv.id}/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("posts").upload(path, file, { upsert: true });
      if (!error) {
        const { data } = supabase.storage.from("posts").getPublicUrl(path);
        const content = `[img]${data.publicUrl}[/img]`;
        await supabase.from("messages").insert({ conversation_id: conv.id, sender_id: currentUser.id, content });
        await supabase.from("conversations").update({ last_message: "📷 Fotoğraf", last_message_at: new Date().toISOString() }).eq("id", conv.id);
      }
    } catch (err) { console.error(err); }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  if (!conv) return <div className="empty"><span className="empty-ico">💬</span><span className="empty-txt">Sohbet bulunamadı</span></div>;

  const renderMsg = (m) => {
    const isMine = m.sender_id === currentUser.id;
    const isImg = m.content?.startsWith("[img]") && m.content?.endsWith("[/img]");
    const imgUrl = isImg ? m.content.slice(5, -6) : null;

    return (
      <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: isMine ? "flex-end" : "flex-start", gap: 2 }}>
        {isImg ? (
          <img src={imgUrl} alt="" style={{ maxWidth: "70%", borderRadius: 14, boxShadow: "var(--shadow)" }} onClick={() => window.open(imgUrl, "_blank")} />
        ) : (
          <div className={`chat-bubble ${isMine ? "mine" : "theirs"}`}>{m.content}</div>
        )}
        {isMine && (
          <button onClick={async () => {
            if (!window.confirm("Bu mesajı sil?")) return;
            await supabase.from("messages").delete().eq("id", m.id);
            setMsgs(prev => prev.filter(msg => msg.id !== m.id));
          }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 10, color: "var(--text3)", padding: "0 4px", fontFamily: "var(--font)" }}>
            🗑️ sil
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="chat-wrap">
      <div className="chat-header">
        <Av user={otherUser} size={36} />
        <span style={{ fontSize: 15, fontWeight: 700, color: "var(--text)" }}>{otherUser?.full_name}</span>
      </div>
      <div className="chat-msgs">
        {msgs.map(m => renderMsg(m))}
        <div ref={bottomRef} />
      </div>
      <div className="chat-input-row">
        <button onClick={() => fileRef.current?.click()} style={{ background: "var(--bg3)", border: "1.5px solid var(--border)", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 18, flexShrink: 0 }}>
          {uploading ? "⏳" : "🖼️"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={sendImage} />
        <input className="chat-input" placeholder={t.type_msg} value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} />
        <button className="chat-send" onClick={send}>{t.send}</button>
      </div>
    </div>
  );
};

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
const ProfilePage = ({ t, user, currentUser, isOwn, onEditProfile, onMessage, onProfileClick }) => {
  const [following, setFollowing] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [activeTab, setActiveTab] = useState("posts");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({ posts: 0, followers: 0, following: 0 });
  const [showList, setShowList] = useState(null);
  const [listUsers, setListUsers] = useState([]);
  const [listLoading, setListLoading] = useState(false);

  const isPrivate = user?.is_private && !isOwn && !following;

  useEffect(() => {
    if (!user) return;
    if (!isPrivate) {
      supabase.from("posts").select("*, users(*)").eq("user_id", user.id).order("created_at", { ascending: false })
        .then(({ data }) => {
          // Anonim postları sadece profil sahibine göster
          const filtered = (data || []).filter(p => {
            if (!p.is_anonymous) return true;
            return isOwn; // Anonim postlar sadece kendi profilinde görünür
          });
          setPosts(filtered);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
    Promise.all([
      supabase.from("posts").select("id", { count: "exact" }).eq("user_id", user.id),
      supabase.from("follows").select("id", { count: "exact" }).eq("following_id", user.id),
      supabase.from("follows").select("id", { count: "exact" }).eq("follower_id", user.id),
    ]).then(([p, flrs, flng]) => {
      setCounts({ posts: p.count || 0, followers: flrs.count || 0, following: flng.count || 0 });
    });
    if (currentUser && !isOwn) {
      supabase.from("follows").select("id").eq("follower_id", currentUser.id).eq("following_id", user.id).maybeSingle()
        .then(({ data }) => setFollowing(!!data));
      supabase.from("follow_requests").select("id").eq("requester_id", currentUser.id).eq("target_id", user.id).eq("status", "pending").maybeSingle()
        .then(({ data }) => setRequestSent(!!data));
    }
  }, [user?.id, following]);

  const toggleFollow = async () => {
    if (!currentUser) { alert("Giriş yapmanız gerekiyor"); return; }
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { alert("Oturum süresi dolmuş, lütfen tekrar giriş yapın"); return; }

    if (following) {
      setFollowing(false);
      const { error } = await supabase.from("follows").delete()
        .eq("follower_id", currentUser.id).eq("following_id", user.id);
      if (error) { setFollowing(true); alert("Hata: " + error.message); return; }
      setCounts(c => ({ ...c, followers: Math.max(0, c.followers - 1) }));
    } else if (user.is_private && !following) {
      if (requestSent) {
        await supabase.from("follow_requests").delete()
          .eq("requester_id", currentUser.id).eq("target_id", user.id);
        setRequestSent(false);
      } else {
        const { error } = await supabase.from("follow_requests").insert({
          requester_id: currentUser.id, target_id: user.id, status: "pending"
        });
        if (!error) {
          setRequestSent(true);
          supabase.from("notifications").insert({
            to_user_id: user.id, from_user_id: currentUser.id,
            type: "follow_request", message: "size takip isteği gönderdi"
          });
        }
      }
    } else {
      setFollowing(true);
      const { error } = await supabase.from("follows").insert({
        follower_id: currentUser.id, following_id: user.id
      });
      if (error) { setFollowing(false); alert("Hata: " + error.message); return; }
      setCounts(c => ({ ...c, followers: c.followers + 1 }));
      supabase.from("notifications").insert({
        to_user_id: user.id, from_user_id: currentUser.id,
        type: "follow", message: "seni takip etmeye başladı"
      });
    }
  };

  const openList = async (type) => {
    setShowList(type);
    setListLoading(true);
    setListUsers([]);
    try {
      if (type === "followers") {
        const { data, error } = await supabase.rpc("get_followers", { p_user_id: user.id });
        console.log("followers rpc:", data, error);
        setListUsers(data || []);
      } else {
        const { data, error } = await supabase.rpc("get_following", { p_user_id: user.id });
        console.log("following rpc:", data, error);
        setListUsers(data || []);
      }
    } catch (e) {
      console.error("Liste yüklenemedi:", e);
      setListUsers([]);
    }
    setListLoading(false);
  };

  if (!user) return <div className="empty"><span className="empty-ico">👤</span><span className="empty-txt">Kullanıcı bulunamadı</span></div>;

  // Takipçi/Takip listesi modal
  if (showList) return (
    <div className="feed">
      <div className="phdr" style={{ position: "sticky", top: 0, zIndex: 100, background: "var(--navy)", borderBottom: "2px solid var(--yellow)", height: 56, display: "flex", alignItems: "center", gap: 12, padding: "0 18px" }}>
        <button className="back-btn" onClick={() => setShowList(null)}>←</button>
        <span style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>
          {showList === "followers" ? `Takipçiler (${counts.followers})` : `Takip Edilenler (${counts.following})`}
        </span>
      </div>
      {listLoading ? <div className="loading"><div className="spinner" /></div> :
        listUsers.length === 0 ? (
          <div className="empty"><span className="empty-ico">👥</span><span className="empty-txt">Henüz kimse yok</span></div>
        ) : listUsers.map(u => u && (
          <div key={u.id} className="user-card" onClick={() => { setShowList(null); onProfileClick && onProfileClick(u); }}>
            <div className="av" style={{ width: 44, height: 44, fontSize: 16, background: u.avatar_url ? "transparent" : avColor(u.id), overflow: "hidden", border: "2px solid var(--border)" }}>
              {u.avatar_url
                ? <img src={u.avatar_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
                : (u.full_name || "?")[0]}
            </div>
            <div className="user-card-info">
              <div className="user-card-name">{u.full_name} {u.is_verified && <Verified />}</div>
              <div className="user-card-handle">@{u.username}</div>
            </div>
          </div>
        ))
      }
    </div>
  );

  return (
    <div className="feed">
      <div className="cover" style={{ background: user.cover_url ? "none" : `linear-gradient(135deg, ${avColor(user.id)}, ${avColor(user.id)}88)` }}>
        {user.cover_url && <img src={user.cover_url} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />}
        {isOwn && <button className="cover-edit" onClick={onEditProfile}>📷</button>}
      </div>
      <div className="prof-info">
        <div className="prof-av-row">
          <div style={{ position: "relative" }}>
            <div className="prof-av" style={{ width: 70, height: 70, fontSize: 24, background: user.avatar_url ? "none" : avColor(user.id) }}>
              {user.avatar_url
                ? <img src={user.avatar_url} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} alt="" />
                : (user.full_name || "?")[0]}
              {isOwn && <button className="prof-av-edit" onClick={onEditProfile}>📷</button>}
            </div>
          </div>
          {isOwn ? (
            <button className="btn btn-o" style={{ flex: "none" }} onClick={onEditProfile}>✏️ {t.edit_profile}</button>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className={`btn ${following ? "btn-o" : requestSent ? "btn-o" : "btn-g"}`}
                style={{ flex: "none" }}
                onClick={toggleFollow}
              >
                {following ? t.unfollow : requestSent ? "⏳ İstek Gönderildi" : user?.is_private ? "🔒 Takip İste" : t.follow}
              </button>
              {following && <button className="btn btn-n" onClick={() => onMessage(user)}>💬</button>}
            </div>
          )}
        </div>
        <div className="prof-name">{user.full_name} {user.is_verified && <Verified />}</div>
        <div className="prof-uname">@{user.username}</div>
        {user.bio && <p className="prof-bio">{user.bio}</p>}
        <div className="prof-meta">
          {user.location && <span className="prof-meta-item">📍 {user.location}</span>}
          {user.website && (
            <span className="prof-meta-item">
              🔗{" "}
              <a
                href={user.website.startsWith("http") ? user.website : `https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--green)", textDecoration: "none", fontWeight: 600 }}
                onClick={e => e.stopPropagation()}
              >
                {user.website.replace(/^https?:\/\//, "")}
              </a>
            </span>
          )}
        </div>
        <div className="prof-stats">
          <div className="stat" onClick={() => {}}>
            <span className="stat-n">{counts.posts}</span>
            <span className="stat-l">{t.posts}</span>
          </div>
          <div className="stat" onClick={() => isOwn && openList("followers")} style={{ cursor: isOwn ? "pointer" : "default" }}>
            <span className="stat-n">{counts.followers}</span>
            <span className="stat-l">{t.followers}</span>
          </div>
          <div className="stat" onClick={() => isOwn && openList("following")} style={{ cursor: isOwn ? "pointer" : "default" }}>
            <span className="stat-n">{counts.following}</span>
            <span className="stat-l">{t.following_count}</span>
          </div>
        </div>
      </div>
      <div className="ptabs">
        {["posts", "media", "liked"].map(tab => (
          <button key={tab} className={`ptab ${activeTab === tab ? "on" : ""}`} onClick={() => setActiveTab(tab)}>
            {tab === "posts" ? "📝 Gönderi" : tab === "media" ? "🖼️ Medya" : "💚 Beğeni"}
          </button>
        ))}
      </div>
      {isPrivate ? (
        <div className="empty" style={{ padding: "48px 24px" }}>
          <span style={{ fontSize: 52 }}>🔒</span>
          <span className="empty-txt" style={{ textAlign: "center", lineHeight: 1.6 }}>
            Bu hesap gizlidir.<br />
            <span style={{ fontSize: 13, color: "var(--text3)" }}>
              {requestSent ? "Takip isteğiniz gönderildi, onay bekleniyor." : "İçerikleri görmek için takip isteği gönderin."}
            </span>
          </span>
        </div>
      ) : loading ? <div className="loading"><div className="spinner" /></div> : posts.length === 0 ? (
        <div className="empty"><span className="empty-ico">📝</span><span className="empty-txt">{t.no_posts}</span></div>
      ) : posts.map(p => <PostCard key={p.id} post={p} currentUser={currentUser} t={t} onProfileClick={() => {}} />)}
    </div>
  );
};

// ─── EDIT PROFILE PAGE ────────────────────────────────────────────────────────
const EditProfilePage = ({ t, user, currentUser, onSave }) => {
  const [form, setForm] = useState({ full_name: user.full_name || "", username: user.username || "", bio: user.bio || "", website: user.website || "", location: user.location || "", is_private: user.is_private || false });
  const [saving, setSaving] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(user.avatar_url || null);
  const [coverUrl, setCoverUrl] = useState(user.cover_url || null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const uploadImage = async (file, bucket, folder) => {
    const ext = file.name.split(".").pop();
    const path = `${folder}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const url = await uploadImage(file, "avatars", currentUser.id);
      setAvatarUrl(url);
      await supabase.from("users").update({ avatar_url: url }).eq("id", currentUser.id);
    } catch (err) { alert("Fotoğraf yüklenemedi: " + err.message); }
    setUploadingAvatar(false);
  };

  const handleCoverChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const url = await uploadImage(file, "covers", currentUser.id);
      setCoverUrl(url);
      await supabase.from("users").update({ cover_url: url }).eq("id", currentUser.id);
    } catch (err) { alert("Kapak fotoğrafı yüklenemedi: " + err.message); }
    setUploadingCover(false);
  };

  const save = async () => {
    setSaving(true);
    await supabase.from("users").update({ ...form, updated_at: new Date().toISOString() }).eq("id", currentUser.id);
    setSaving(false);
    onSave({ ...user, ...form, avatar_url: avatarUrl, cover_url: coverUrl });
  };

  return (
    <div className="edit-form">
      {/* Kapak fotoğrafı */}
      <div className="edit-cover" style={{ background: coverUrl ? "none" : `linear-gradient(135deg, ${avColor(user.id)}, ${avColor(user.id)}88)` }} onClick={() => coverInputRef.current?.click()}>
        {coverUrl ? <img src={coverUrl} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "var(--r)" }} alt="" /> : null}
        <div className="edit-cover-overlay">{uploadingCover ? "⏳" : "📷"}</div>
        <input ref={coverInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleCoverChange} />
      </div>

      {/* Profil fotoğrafı */}
      <div className="edit-av-sec">
        <div className="edit-av" style={{ background: avatarUrl ? "none" : avColor(user.id) }} onClick={() => avatarInputRef.current?.click()}>
          {avatarUrl ? <img src={avatarUrl} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} alt="" /> : (user.full_name || "?")[0]}
          <div className="edit-av-overlay">{uploadingAvatar ? "⏳" : "📷"}</div>
          <input ref={avatarInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleAvatarChange} />
        </div>
      </div>

      <div className="fgrp"><label className="flbl">{t.full_name}</label><input className="fin" value={form.full_name} onChange={e => set("full_name", e.target.value)} /></div>
      <div className="fgrp"><label className="flbl">{t.username}</label><input className="fin" value={form.username} onChange={e => set("username", e.target.value.toLowerCase())} /></div>
      <div className="fgrp"><label className="flbl">{t.bio}</label><textarea className="fin fta" value={form.bio} onChange={e => set("bio", e.target.value)} /></div>
      <div className="fgrp"><label className="flbl">{t.website}</label><input className="fin" value={form.website} onChange={e => set("website", e.target.value)} /></div>
      <div className="fgrp"><label className="flbl">{t.location}</label><input className="fin" value={form.location} onChange={e => set("location", e.target.value)} /></div>
      <div className="privacy-row">
        <div className="privacy-info">
          <span className="privacy-title">🔒 {form.is_private ? t.private : t.public}</span>
          <span className="privacy-desc">{form.is_private ? "Sadece takipçilerin görebilir" : "Herkes görebilir"}</span>
        </div>
        <Toggle on={form.is_private} toggle={() => set("is_private", !form.is_private)} />
      </div>
      <button className="save-btn" onClick={save} disabled={saving}>{saving ? "..." : t.save}</button>
    </div>
  );
};

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
const AdminPanel = ({ onBack, onAds }) => {
  const [tab, setTab] = useState("stats");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [broadcastTitle, setBroadcastTitle] = useState("");
  const [broadcastMsg, setBroadcastMsg] = useState("");
  const [broadcastType, setBroadcastType] = useState("notification"); // "notification" | "message"
  const [broadcasting, setBroadcasting] = useState(false);
  const [broadcastDone, setBroadcastDone] = useState(false);

  useEffect(() => { loadData(); }, [tab]);

  const loadData = async () => {
    if (tab === "broadcast") { setLoading(false); return; }
    setLoading(true);
    if (tab === "stats") {
      const [u, p, r] = await Promise.all([
        supabase.from("users").select("id, created_at", { count: "exact", head: false }),
        supabase.from("posts").select("id, created_at", { count: "exact" }),
        supabase.from("reports").select("id", { count: "exact" }).eq("status", "pending"),
      ]);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const week = new Date(today); week.setDate(week.getDate() - 7);
      setStats({
        totalUsers: u.count ?? (u.data?.length || 0),
        totalPosts: p.count || 0,
        pendingReports: r.count || 0,
        newUsersToday: (u.data || []).filter(x => new Date(x.created_at) >= today).length,
        newPostsWeek: (p.data || []).filter(x => new Date(x.created_at) >= week).length,
      });
    } else if (tab === "users") {
      const { data } = await supabase.from("users").select("*").order("created_at", { ascending: false }).limit(100);
      setUsers(data || []);
    } else if (tab === "posts") {
      const { data } = await supabase.from("posts").select("*, users(full_name, username)").order("created_at", { ascending: false }).limit(100);
      setPosts(data || []);
    } else if (tab === "reports") {
      const { data } = await supabase.from("reports").select("*, reporter:users!reporter_id(full_name, username), reported_user:users!reported_user_id(full_name, username)").order("created_at", { ascending: false }).limit(100);
      setReports(data || []);
    }
    setLoading(false);
  };

  const sendBroadcast = async () => {
    if (!broadcastMsg.trim()) return;
    setBroadcasting(true);
    setBroadcastDone(false);

    // Tüm kullanıcıları çek
    const { data: allUsers } = await supabase.from("users").select("id");
    if (!allUsers?.length) { setBroadcasting(false); return; }

    if (broadcastType === "notification") {
      const SOSYALHARRAN_ID = "ce43f5d2-7fd2-4cb1-9320-bd262cee5ebb";
      const notifications = allUsers
        .filter(u => u.id !== SOSYALHARRAN_ID)
        .map(u => ({
          to_user_id: u.id,
          from_user_id: SOSYALHARRAN_ID,
          type: "announcement",
          message: broadcastMsg.trim(),
          is_read: false,
        }));
      for (let i = 0; i < notifications.length; i += 50) {
        await supabase.from("notifications").insert(notifications.slice(i, i + 50));
      }
    } else {
      // Tüm kullanıcılara mesaj gönder - SosyalHarran hesabından
      const SOSYALHARRAN_ID = "ce43f5d2-7fd2-4cb1-9320-bd262cee5ebb";

      for (const u of allUsers) {
        if (u.id === SOSYALHARRAN_ID) continue;
        const [p1, p2] = [SOSYALHARRAN_ID, u.id].sort();
        let { data: conv } = await supabase.from("conversations").select("id").eq("participant_1", p1).eq("participant_2", p2).maybeSingle();
        if (!conv) {
          const { data: newConv } = await supabase.from("conversations").insert({ participant_1: p1, participant_2: p2 }).select("id").single();
          conv = newConv;
        }
        if (conv) {
          await supabase.from("messages").insert({ conversation_id: conv.id, sender_id: SOSYALHARRAN_ID, content: broadcastMsg.trim() });
          await supabase.from("conversations").update({ last_message: broadcastMsg.trim(), last_message_at: new Date().toISOString() }).eq("id", conv.id);
        }
      }
    }

    setBroadcasting(false);
    setBroadcastDone(true);
    setBroadcastMsg("");
    setBroadcastTitle("");
    setTimeout(() => setBroadcastDone(false), 4000);
  };

  const toggleVerified = async (user) => {
    await supabase.from("users").update({ is_verified: !user.is_verified }).eq("id", user.id);
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, is_verified: !u.is_verified } : u));
  };

  const toggleSuspend = async (user) => {
    const suspended = !user.is_suspended;
    await supabase.from("users").update({ is_suspended: suspended, suspended_at: suspended ? new Date().toISOString() : null }).eq("id", user.id);
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, is_suspended: suspended } : u));
  };

  const toggleRole = async (user) => {
    const newRole = user.role === "admin" ? "user" : "admin";
    await supabase.from("users").update({ role: newRole }).eq("id", user.id);
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, role: newRole } : u));
  };

  const deletePost = async (postId) => {
    if (!window.confirm("Bu postu silmek istediğine emin misin?")) return;
    await supabase.from("posts").delete().eq("id", postId);
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const resolveReport = async (reportId, status) => {
    await supabase.from("reports").update({ status }).eq("id", reportId);
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status } : r));
  };

  const ADMIN_TABS = [
    { id: "stats", label: "📊 İstatistik" },
    { id: "users", label: "👥 Kullanıcı" },
    { id: "posts", label: "📝 Post" },
    { id: "reports", label: "🚨 Şikayet" },
    { id: "broadcast", label: "📣 Duyuru" },
  ];

  const filteredUsers = users.filter(u =>
    u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    u.username?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const s = { padding: "10px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 };
  const badge = (text, color) => (
    <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: `${color}20`, color }}>{text}</span>
  );
  const actionBtn = (label, color, onClick) => (
    <button onClick={onClick} style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 8, border: `1px solid ${color}40`, background: `${color}10`, color, cursor: "pointer", fontFamily: "var(--font)", transition: "all 0.15s" }}>
      {label}
    </button>
  );

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg)" }}>
      {/* Header */}
      <div style={{ background: "var(--navy)", padding: "0 16px", borderBottom: "2px solid var(--yellow)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 54 }}>
          <button onClick={onBack} style={{ width: 30, height: 30, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 17, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
          <span style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>🛡️ Admin Paneli</span>
        </div>
        {/* Sekmeler */}
        <div style={{ display: "flex", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {ADMIN_TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: "8px 0", fontSize: 10, fontWeight: 700, border: "none", cursor: "pointer",
              background: "none", color: tab === t.id ? "#fff" : "rgba(255,255,255,0.4)",
              borderBottom: tab === t.id ? "2.5px solid var(--yellow)" : "2.5px solid transparent",
              fontFamily: "var(--font)", transition: "all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {loading ? <div className="loading"><div className="spinner" /></div> : (

          /* ── İSTATİSTİKLER ── */
          tab === "stats" && stats && (
            <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
              {/* Reklam Yönetimi Butonu */}
              <button onClick={onAds} style={{ background: "var(--bg2)", border: "1px solid var(--yellow)", borderRadius: 16, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", transition: "var(--tr)", width: "100%", fontFamily: "var(--font)" }}>
                <span style={{ fontSize: 24 }}>💰</span>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: "var(--text)" }}>Reklam Yönetimi</div>
                  <div style={{ fontSize: 12, color: "var(--text2)" }}>Yerel reklamları yönet, istatistikleri gör</div>
                </div>
                <span style={{ marginLeft: "auto", color: "var(--text3)", fontSize: 18 }}>›</span>
              </button>
              {/* Kart grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "Toplam Kullanıcı", value: stats.totalUsers, ico: "👥", color: "var(--navy)" },
                  { label: "Toplam Post", value: stats.totalPosts, ico: "📝", color: "var(--green)" },
                  { label: "Bugün Yeni Üye", value: stats.newUsersToday, ico: "🆕", color: "#C8920A" },
                  { label: "Bu Hafta Post", value: stats.newPostsWeek, ico: "📈", color: "#7B2FBE" },
                ].map((item, i) => (
                  <div key={i} style={{ background: "var(--bg2)", borderRadius: 16, padding: "16px 14px", border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ fontSize: 24 }}>{item.ico}</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: item.color, letterSpacing: "-1px" }}>{item.value}</div>
                    <div style={{ fontSize: 12, color: "var(--text2)", fontWeight: 600 }}>{item.label}</div>
                  </div>
                ))}
              </div>
              {/* Bekleyen şikayetler */}
              <div style={{ background: stats.pendingReports > 0 ? "rgba(229,57,53,0.08)" : "var(--bg2)", borderRadius: 16, padding: "16px", border: `1px solid ${stats.pendingReports > 0 ? "rgba(229,57,53,0.3)" : "var(--border)"}` }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>🚨</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: stats.pendingReports > 0 ? "#E53935" : "var(--green)", letterSpacing: "-1px" }}>{stats.pendingReports}</div>
                <div style={{ fontSize: 12, color: "var(--text2)", fontWeight: 600 }}>Bekleyen Şikayet</div>
              </div>
            </div>
          )
        )}

        {/* ── KULLANICI YÖNETİMİ ── */}
        {!loading && tab === "users" && (
          <div>
            <div style={{ padding: "10px 16px", background: "var(--bg2)", borderBottom: "1px solid var(--border)", position: "sticky", top: 0, zIndex: 10 }}>
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="İsim, kullanıcı adı veya e-posta ara..."
                style={{ width: "100%", background: "var(--bg3)", border: "1.5px solid var(--border)", borderRadius: 10, padding: "8px 12px", fontSize: 13, color: "var(--text)", fontFamily: "var(--font)", outline: "none" }}
              />
            </div>
            {filteredUsers.map(user => (
              <div key={user.id} style={s}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginBottom: 3 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text)" }}>{user.full_name}</span>
                    {user.is_verified && badge("✓ Onaylı", "#1A7A3C")}
                    {user.role === "admin" && badge("Admin", "#1A2F6B")}
                    {user.is_suspended && badge("Askıda", "#E53935")}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text2)" }}>@{user.username} · {user.email}</div>
                </div>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap", justifyContent: "flex-end" }}>
                  {actionBtn(user.is_verified ? "Onayı Kaldır" : "Onayla", "#1A7A3C", () => toggleVerified(user))}
                  {actionBtn(user.is_suspended ? "Askıyı Kaldır" : "Askıya Al", "#E53935", () => toggleSuspend(user))}
                  {actionBtn(user.role === "admin" ? "Admin'den Çıkar" : "Admin Yap", "#1A2F6B", () => toggleRole(user))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── POST YÖNETİMİ ── */}
        {!loading && tab === "posts" && (
          <div>
            {posts.map(post => (
              <div key={post.id} style={{ ...s, alignItems: "flex-start", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "flex-start" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11, color: "var(--text2)", marginBottom: 4 }}>
                      @{post.users?.username} · {timeAgo(post.created_at)}
                      {post.is_anonymous && <span style={{ marginLeft: 6, color: "#6B4FA0", fontWeight: 700 }}>Anonim</span>}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.5 }}>{post.content?.substring(0, 120)}{post.content?.length > 120 ? "..." : ""}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>💚 {post.likes_count || 0} · 💬 {post.comments_count || 0}</span>
                  {actionBtn("🗑️ Sil", "#E53935", () => deletePost(post.id))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── ŞİKAYET YÖNETİMİ ── */}
        {!loading && tab === "reports" && (
          <div>
            {reports.length === 0 && (
              <div className="empty"><span className="empty-ico">🎉</span><span className="empty-txt">Bekleyen şikayet yok</span></div>
            )}
            {reports.map(report => (
              <div key={report.id} style={{ ...s, flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>
                      {report.reporter?.username} → {report.reported_user?.username || "Post"}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 2 }}>{report.reason}</div>
                    <div style={{ fontSize: 10, color: "var(--text3)", marginTop: 2 }}>{timeAgo(report.created_at)}</div>
                  </div>
                  {badge(report.status === "pending" ? "Bekliyor" : report.status === "resolved" ? "Çözüldü" : "Reddedildi",
                    report.status === "pending" ? "#E53935" : report.status === "resolved" ? "#1A7A3C" : "#888")}
                </div>
                {report.status === "pending" && (
                  <div style={{ display: "flex", gap: 8 }}>
                    {actionBtn("✅ Çözüldü", "#1A7A3C", () => resolveReport(report.id, "resolved"))}
                    {actionBtn("❌ Reddet", "#888", () => resolveReport(report.id, "dismissed"))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── DUYURU ── */}
        {!loading && tab === "broadcast" && (
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
            {broadcastDone && (
              <div style={{ background: "var(--green-l)", border: "1px solid var(--green)", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 20 }}>✅</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--green)" }}>
                  {broadcastType === "notification" ? "Bildirim tüm kullanıcılara gönderildi!" : "Mesaj tüm kullanıcılara iletildi!"}
                </span>
              </div>
            )}
            <div style={{ background: "var(--bg2)", borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", fontSize: 13, fontWeight: 800, color: "var(--text)" }}>📣 Gönderim Türü</div>
              <div style={{ display: "flex" }}>
                {[
                  { id: "notification", label: "🔔 Toplu Bildirim", desc: "Bildirimler sekmesine düşer" },
                  { id: "message", label: "💬 Toplu Mesaj", desc: "Mesaj kutusuna düşer" },
                ].map(opt => (
                  <button key={opt.id} onClick={() => setBroadcastType(opt.id)} style={{
                    flex: 1, padding: "14px 12px", border: "none", cursor: "pointer", fontFamily: "var(--font)",
                    background: broadcastType === opt.id ? "rgba(26,122,60,0.1)" : "none",
                    borderBottom: broadcastType === opt.id ? "2px solid var(--green)" : "2px solid transparent",
                    transition: "all 0.15s",
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: broadcastType === opt.id ? "var(--green)" : "var(--text2)" }}>{opt.label}</div>
                    <div style={{ fontSize: 10, color: "var(--text3)", marginTop: 2 }}>{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ background: "var(--bg2)", borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", fontSize: 13, fontWeight: 800, color: "var(--text)" }}>✍️ İçerik</div>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                <input className="fin" placeholder="Başlık (opsiyonel)" value={broadcastTitle} onChange={e => setBroadcastTitle(e.target.value)} />
                <textarea className="fin fta" placeholder={broadcastType === "notification" ? "Bildirim mesajını yaz..." : "Mesaj içeriğini yaz..."} value={broadcastMsg} onChange={e => setBroadcastMsg(e.target.value)} style={{ minHeight: 120 }} />
              </div>
            </div>
            <div style={{ background: "var(--yellow-l)", border: "1px solid rgba(200,146,10,0.3)", borderRadius: 14, padding: "12px 16px", fontSize: 12, color: "var(--gold)", lineHeight: 1.5 }}>
              ⚠️ Bu işlem <strong>tüm kullanıcılara</strong> {broadcastType === "notification" ? "bildirim" : "mesaj"} gönderecek.
            </div>
            <button
              onClick={sendBroadcast}
              disabled={broadcasting || !broadcastMsg.trim()}
              style={{
                width: "100%", padding: 14, border: "none", borderRadius: 999,
                background: broadcasting ? "var(--bg4)" : "linear-gradient(135deg, #1A7A3C, #0F5228)",
                color: "#fff", fontSize: 15, fontWeight: 800,
                cursor: broadcasting ? "not-allowed" : "pointer",
                fontFamily: "var(--font)", transition: "all 0.2s",
                boxShadow: broadcasting ? "none" : "0 4px 16px rgba(26,122,60,0.3)",
              }}
            >
              {broadcasting ? "⏳ Gönderiliyor..." : broadcastType === "notification" ? "🔔 Toplu Bildirim Gönder" : "💬 Toplu Mesaj Gönder"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
const PrivacyPage = ({ onBack }) => (
  <div style={{ flex: 1, overflowY: "auto", background: "var(--bg)" }}>
    <div style={{ background: "var(--navy)", padding: "0 16px", borderBottom: "2px solid var(--yellow)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: 54 }}>
        <button onClick={onBack} style={{ width: 30, height: 30, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 17, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
        <span style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>Gizlilik Politikası</span>
      </div>
    </div>
    <div style={{ padding: "20px 18px", maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
      {[
        { title: "1. Giriş", content: "SosyalHarran ('biz', 'uygulama') olarak gizliliğinize saygı duyuyoruz. Bu Gizlilik Politikası, sosyalharran.com adresindeki platformumuzu kullanırken toplanan, kullanılan ve paylaşılan kişisel verilerinizi açıklamaktadır. Platformumuzu kullanarak bu politikayı kabul etmiş sayılırsınız." },
        { title: "2. Topladığımız Veriler", content: "Kayıt sırasında: Ad soyad, kullanıcı adı, e-posta adresi.\nKullanım sırasında: Paylaştığınız içerikler, beğeni ve yorum aktiviteleriniz, takip ettiğiniz hesaplar, mesajlaşma verileri.\nOtomatik toplanan: IP adresi, tarayıcı türü, cihaz bilgisi, kullanım istatistikleri." },
        { title: "3. Verileri Nasıl Kullanıyoruz", content: "Hesabınızı oluşturmak ve yönetmek, kişiselleştirilmiş içerik sunmak, güvenlik ve dolandırıcılık önleme, platform iyileştirme ve analiz, yasal yükümlülükleri yerine getirmek için kullanılmaktadır." },
        { title: "4. Çerezler ve Reklamlar", content: "Platformumuz deneyiminizi iyileştirmek için çerezler kullanır. Google AdSense aracılığıyla kişiselleştirilmiş reklamlar gösterilebilir. Google'ın reklam politikası hakkında g.co/privacy adresini ziyaret edebilirsiniz. Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz." },
        { title: "5. Veri Paylaşımı", content: "Kişisel verilerinizi üçüncü taraflara satmıyoruz. Verileriniz yalnızca yasal zorunluluk, hizmet sağlayıcılarımız (Supabase - veri depolama) ve Google AdSense (reklam gösterimi) kapsamında paylaşılabilir." },
        { title: "6. Veri Güvenliği", content: "Verileriniz Supabase altyapısında şifrelenmiş olarak saklanmaktadır. SSL/TLS şifreleme kullanılmakta, şüpheli erişimlere karşı güvenlik önlemleri alınmaktadır." },
        { title: "7. Haklarınız (KVKK)", content: "Verilerinize erişim, düzeltme, silme (hesabınızı silebilirsiniz) ve işlemeye itiraz etme haklarına sahipsiniz. Bu haklarınızı kullanmak için sosyalharran@sosyalharran.com adresine e-posta gönderebilirsiniz." },
        { title: "8. Çocukların Gizliliği", content: "Platformumuz 13 yaş altındaki çocuklara yönelik değildir. 13 yaş altı kullanıcıların verilerini bilerek toplamıyoruz." },
        { title: "9. İletişim", content: "Sorularınız için:\nE-posta: sosyalharran@sosyalharran.com\nWeb: sosyalharran.com" },
      ].map((section, i) => (
        <div key={i} style={{ background: "var(--bg2)", borderRadius: 16, padding: "14px 16px", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "var(--text)", marginBottom: 7 }}>{section.title}</div>
          <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.65, whiteSpace: "pre-line" }}>{section.content}</div>
        </div>
      ))}
      <div style={{ textAlign: "center", fontSize: 11, color: "var(--text3)", paddingBottom: 20 }}>
        Son güncelleme: Mayıs 2026 · SosyalHarran
      </div>
    </div>
  </div>
);

const SettingsPage = ({ t, lang, setLang, dark, setDark, onLogout, onAdmin, isAdmin, onPrivacy }) => (
  <div className="settings">
    <div className="scard">
      <div className="scard-hdr"><span className="scard-hdr-ico">🎨</span><span className="scard-hdr-title">Görünüm</span></div>
      <div className="sitem">
        <span className="sitem-lbl">{t.language}</span>
        <select className="sel" value={lang} onChange={e => setLang(e.target.value)}>
          <option value="tr">Türkçe 🇹🇷</option>
          <option value="en">English 🇬🇧</option>
          <option value="ar">العربية 🇸🇦</option>
          <option value="ku">Kurdî 🏳️</option>
        </select>
      </div>
      <div className="sitem">
        <span className="sitem-lbl">{dark ? t.dark_mode : t.light_mode}</span>
        <Toggle on={dark} toggle={() => setDark(d => !d)} />
      </div>
    </div>
    <div className="scard">
      <div className="scard-hdr"><span className="scard-hdr-ico">🔒</span><span className="scard-hdr-title">Gizlilik</span></div>
      <div className="sitem"><span className="sitem-lbl">Gizli Hesap</span><Toggle on={false} toggle={() => {}} /></div>
      <div className="sitem"><span className="sitem-lbl">Okundu Bilgisi</span><Toggle on={true} toggle={() => {}} /></div>
    </div>
    <div className="scard">
      <div className="scard-hdr"><span className="scard-hdr-ico">🔔</span><span className="scard-hdr-title">Bildirimler</span></div>
      <div className="sitem"><span className="sitem-lbl">Beğeni</span><Toggle on={true} toggle={() => {}} /></div>
      <div className="sitem"><span className="sitem-lbl">Yorum</span><Toggle on={true} toggle={() => {}} /></div>
      <div className="sitem"><span className="sitem-lbl">Takip</span><Toggle on={true} toggle={() => {}} /></div>
      <div className="sitem"><span className="sitem-lbl">Mesaj</span><Toggle on={true} toggle={() => {}} /></div>
    </div>
    {isAdmin && (
      <div className="scard" style={{ borderColor: "rgba(229,57,53,0.3)" }}>
        <div className="scard-hdr"><span className="scard-hdr-ico">🛡️</span><span className="scard-hdr-title" style={{ color: "#E53935" }}>Yönetim</span></div>
        <button className="danger-btn" style={{ color: "#E53935" }} onClick={onAdmin}>
          🛡️ Admin Paneline Git
        </button>
      </div>
    )}
    <div className="scard" style={{ borderColor: "rgba(229,57,53,0.3)" }}>
      <div className="scard-hdr"><span className="scard-hdr-ico">⚠️</span><span className="scard-hdr-title" style={{ color: "#E53935" }}>Tehlikeli Alan</span></div>
      <button className="danger-btn">⏸️ {t.freeze_account}</button>
      <button className="danger-btn">🗑️ {t.delete_account}</button>
      <button className="danger-btn" style={{ color: "var(--text)" }} onClick={onLogout}>🚪 {t.logout}</button>
    </div>

    {/* Uygulama Bilgisi */}
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "20px 0 8px" }}>
      <div className="sh-logo-icon-big" style={{ width: 56, height: 56 }}>
        <div className="sh-logo-icon-big-inner" style={{ fontSize: 32 }}>
          <span className="sh-s">S</span><span className="sh-h">H</span>
        </div>
      </div>
      <div className="settings-logo-title">
        <span className="slt-s">Sosyal</span><span className="slt-h">Harran</span>
      </div>
      <div style={{ fontSize: 12, color: "var(--text3)", fontWeight: 500 }}>Sürüm 63.0.01</div>
      <button onClick={onPrivacy} style={{ fontSize: 12, color: "var(--green)", fontWeight: 600, background: "none", border: "none", cursor: "pointer", marginTop: 4, fontFamily: "var(--font)" }}>
        📄 Gizlilik Politikası
      </button>
    </div>
  </div>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function SosyalHarran() {
  const [lang, setLang] = useState("tr");
  const [dark, setDark] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [page, setPage] = useState("feed");
  const [pageData, setPageData] = useState(null);
  const [feedTab, setFeedTab] = useState("for_you");
  const [authLoading, setAuthLoading] = useState(true);
  const [showComposerModal, setShowComposerModal] = useState(false);
  const styleRef = useRef(null);
  const t = T[lang];

  // CSS injection
  useEffect(() => {
    if (!styleRef.current) {
      styleRef.current = document.createElement("style");
      document.head.appendChild(styleRef.current);
    }
    styleRef.current.textContent = getCSS(dark);
  }, [dark]);

  // Auth
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setAuthUser(session.user);
        supabase.from("users").select("*").eq("id", session.user.id).maybeSingle()
          .then(({ data }) => { setProfile(data); setAuthLoading(false); });
      } else { setAuthLoading(false); }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user) {
        setAuthUser(session.user);
        supabase.from("users").select("*").eq("id", session.user.id).maybeSingle()
          .then(({ data }) => setProfile(data));
      } else { setAuthUser(null); setProfile(null); }
    });
    return () => subscription.unsubscribe();
  }, []);

  // Gerçek zamanlı bildirim sesi
  useEffect(() => {
    if (!authUser) return;
    const ch = supabase.channel(`app-notifs:${authUser.id}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `to_user_id=eq.${authUser.id}` },
        () => SoundSystem.playNotification())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" },
        async (p) => {
          // Sadece başka biri mesaj gönderdiyse çal
          if (p.new.sender_id !== authUser.id) {
            // Bu kullanıcının conversations'ında mı kontrol et
            const { data } = await supabase.from("conversations").select("id")
              .or(`participant_1.eq.${authUser.id},participant_2.eq.${authUser.id}`)
              .eq("id", p.new.conversation_id).maybeSingle();
            if (data) SoundSystem.playMessage();
          }
        })
      .subscribe();
    return () => supabase.removeChannel(ch);
  }, [authUser?.id]);

  const [pageHistory, setPageHistory] = useState([]);

  const navigate = (to, data = null) => {
    setPageHistory(h => [...h, { page, pageData }]);
    setPage(to);
    setPageData(data);
  };

  const goBack = () => {
    if (pageHistory.length === 0) { setPage("feed"); return; }
    const prev = pageHistory[pageHistory.length - 1];
    setPageHistory(h => h.slice(0, -1));
    setPage(prev.page);
    setPageData(prev.pageData);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthUser(null); setProfile(null); setPage("feed");
  };

  const handleMessage = async (otherUser) => {
    if (!profile) return;
    const [p1, p2] = [profile.id, otherUser.id].sort();
    let { data: conv } = await supabase.from("conversations").select("*").eq("participant_1", p1).eq("participant_2", p2).maybeSingle();
    if (!conv) {
      const { data } = await supabase.from("conversations").insert({ participant_1: p1, participant_2: p2 }).select().single();
      conv = data;
    }
    navigate("chat", { conv, otherUser });
  };

  if (authLoading) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}><div className="spinner" /></div>;
  if (!authUser) return <AuthPage t={t} onLogin={u => { setAuthUser(u); supabase.from("users").select("*").eq("id", u.id).maybeSingle().then(({ data }) => { if(data) setProfile(data); }); }} />;

  const isMain = ["feed", "explore", "notifications", "messages", "profile", "settings"].includes(page);
  const NAV = [
    { id: "feed", ico: "🏠", lbl: t.home },
    { id: "explore", ico: "🧭", lbl: t.explore },
    { id: "profile", ico: "👤", lbl: t.profile },
  ];

  const renderHeader = () => {
    if (page === "feed") return (
      <div className="hdr">
        {/* Üst bar: Mesajlar - Logo (orta) - Bildirimler - Ayarlar */}
        <div className="hdr-top" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 56, padding: "0 14px" }}>
          {/* Sol: Hamburger menü + Post oluştur */}
          <div style={{ display: "flex", gap: 4 }}>
            <button className="ibtn ibtn-ghost" onClick={() => navigate("settings")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <button className="ibtn ibtn-primary" onClick={() => setShowComposerModal(true)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
                <line x1="16" y1="8" x2="2" y2="22"/>
                <line x1="17.5" y1="15" x2="9" y2="15"/>
              </svg>
            </button>
          </div>

          {/* Orta: Logo */}
          <div className="logo" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
            <div className="sh-logo-icon" style={{ width: 32, height: 32 }}>
              <div className="sh-logo-icon-inner" style={{ fontSize: 19 }}>
                <span className="sh-s">S</span><span className="sh-h">H</span>
              </div>
            </div>
            <div className="logo-name-hdr">
              <span className="lnh-s">Sosyal</span><span className="lnh-h">Harran</span>
            </div>
          </div>

          {/* Sağ: Bildirimler + Mesajlar */}
          <div style={{ display: "flex", gap: 6 }}>
            <button className="ibtn ibtn-ghost" onClick={() => navigate("notifications")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>
            <button className="ibtn ibtn-ghost" onClick={() => navigate("messages")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Sekmeler + Arama */}
        <div style={{ display: "flex", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <button className={`tab ${feedTab === "for_you" ? "on" : ""}`} onClick={() => setFeedTab("for_you")} style={{ flex: 1 }}>{t.for_you}</button>
          <button className={`tab ${feedTab === "following" ? "on" : ""}`} onClick={() => setFeedTab("following")} style={{ flex: 1 }}>{t.following}</button>
          {/* Arama ikonu */}
          <button className="ibtn ibtn-ghost" onClick={() => navigate("explore")} style={{ margin: "0 10px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </div>
      </div>
    );
    const titles = { explore: t.explore, notifications: t.notifs, messages: t.messages, profile: t.profile, settings: t.settings, "edit-profile": t.edit_profile, "user-profile": pageData?.username ? `@${pageData.username}` : "", chat: pageData?.otherUser?.full_name || "", admin: "🛡️ Admin Paneli" };
    return (
      <div className="phdr">
        {!isMain && <button className="back-btn" onClick={goBack}>←</button>}
        <span className="phdr-title">{titles[page] || ""}</span>
        {page === "profile" && (
          <button className="ibtn ibtn-ghost" style={{ marginLeft: "auto" }} onClick={() => navigate("edit-profile")}>✏️</button>
        )}
      </div>
    );
  };

  const renderPage = () => {
    const currentUserData = profile || { id: authUser?.id, full_name: authUser?.user_metadata?.full_name, username: authUser?.user_metadata?.username };
    switch (page) {
      case "feed": return <FeedPage t={t} currentUser={currentUserData} tab={feedTab} onProfileClick={u => navigate("user-profile", u)} />;
      case "explore": return <ExplorePage t={t} onProfileClick={u => navigate("user-profile", u)} currentUser={currentUserData} />;
      case "notifications": return <NotificationsPage t={t} currentUser={currentUserData} />;
      case "messages": return <MessagesPage t={t} currentUser={currentUserData} onOpenChat={(conv, other) => navigate("chat", { conv, otherUser: other })} />;
      case "profile": return <ProfilePage t={t} user={profile} currentUser={currentUserData} isOwn={true} onEditProfile={() => navigate("edit-profile")} onMessage={handleMessage} onProfileClick={u => navigate("user-profile", u)} />;
      case "user-profile": return <ProfilePage t={t} user={pageData} currentUser={currentUserData} isOwn={pageData?.id === currentUserData?.id} onEditProfile={() => navigate("edit-profile")} onMessage={handleMessage} onProfileClick={u => navigate("user-profile", u)} />;
      case "edit-profile": return <EditProfilePage t={t} user={profile || currentUserData} currentUser={currentUserData} onSave={updated => { setProfile(updated); navigate("profile"); }} />;
      case "settings": return <SettingsPage t={t} lang={lang} setLang={setLang} dark={dark} setDark={setDark} onLogout={handleLogout} onAdmin={() => navigate("admin")} isAdmin={profile?.role === "admin"} onPrivacy={() => navigate("privacy")} />;
      case "admin": return <AdminPanel onBack={() => navigate("settings")} onAds={() => navigate("admin-ads")} />;
      case "admin-ads": return <AdminAdsPanel onBack={() => navigate("admin")} />;
      case "chat": return <ChatPage t={t} currentUser={currentUserData} conv={pageData?.conv} otherUser={pageData?.otherUser} />;
      case "privacy": return <PrivacyPage onBack={() => navigate("settings")} />;
      default: return <FeedPage t={t} currentUser={currentUserData} tab={feedTab} onProfileClick={u => navigate("user-profile", u)} />;
    }
  };

  return (
    <div className="app">
      <IOSInstallBanner />
      {renderHeader()}

      {/* Composer Modal */}
      {showComposerModal && (
        <div
          onClick={() => setShowComposerModal(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ background: "var(--bg2)", borderRadius: "20px 20px 0 0", width: "100%", maxWidth: 480, padding: "20px 18px 32px", border: "1px solid var(--border)", borderBottom: "none" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: "var(--text)" }}>Yeni Paylaşım</span>
              <button onClick={() => setShowComposerModal(false)} style={{ width: 30, height: 30, borderRadius: "50%", border: "none", background: "var(--bg3)", color: "var(--text2)", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            </div>
            <QuickComposer
              currentUser={profile || { id: authUser?.id, full_name: authUser?.user_metadata?.full_name }}
              onSuccess={() => setShowComposerModal(false)}
            />
          </div>
        </div>
      )}

      {renderPage()}
      {isMain && (
        <div className="bnav">
          <button className={`nitem ${page === "feed" ? "on" : ""}`} onClick={() => { setPageHistory([]); navigate("feed"); }}>
            <span className="nico">
              {page === "feed" ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12L12 3l9 9"/>
                  <path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9"/>
                </svg>
              )}
            </span>
            <span className="nlbl">{t.home}</span>
          </button>

          {/* Keşfet */}
          <button className={`nitem ${page === "explore" ? "on" : ""}`} onClick={() => { setPageHistory([]); navigate("explore"); }}>
            <span className="nico">
              {page === "explore" ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
                </svg>
              )}
            </span>
            <span className="nlbl">{t.explore}</span>
          </button>

          {/* Profil */}
          <button className={`nitem ${page === "profile" ? "on" : ""}`} onClick={() => { setPageHistory([]); navigate("profile"); }}>
            <span className="nico">
              {page === "profile" ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              )}
            </span>
            <span className="nlbl">{t.profile}</span>
          </button>
        </div>
      )}
    </div>
  );
}
