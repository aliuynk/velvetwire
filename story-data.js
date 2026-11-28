/**
 * VelvetWire: "The Last Toast at Villa Pera" / "Villa Pera'da Son Kadeh"
 * Complete 3-Act Bilingual (EN / TR) Dinner Party Mystery Script (4-6 players).
 * Act I is 100% free; Acts II, III & Final Reveal unlock via Host Pass ($12).
 */
(function (root) {
  'use strict';

  const STORY_DATA = {
    en: {
      title: 'The Last Toast at Villa Pera',
      subtitle: 'A 75-minute face-down dinner party mystery for 4–6 guests',
      setting:
        'Autumn 1998. Legendary gallery owner Demir Karahan invited four closest insiders (and two last-minute guests) to Villa Pera overlooking the Bosphorus for a midnight toast—and a surprise announcement about his missing 1924 Emerald Sketchbook. At 11:42 PM the lights flickered out for 14 seconds. When they returned, Demir was slumped over his espresso, and the safe behind the portrait stood wide open.',
      roles: [
        {
          id: 1,
          name: 'Selin Arden',
          title: 'The Art Restorer',
          badge: 'Seat 1 • Core',
          publicBio: 'Restored Demir’s private collection for 11 years. Always carries a silver magnifier.',
          secretDossier:
            'Two weeks ago you discovered the centerpiece painting in Demir’s gallery is a forgery—and YOUR signature appears on its certificate of authenticity. Demir knew and threatened to expose you tonight.',
          alibi: 'You stepped onto the terrace at 11:39 PM to answer a call—or did you?',
          clues: {
            act1: 'WIRETAP INTERCEPT (11:31 PM): Your phone vibrated with a text from Demir: "Wait until dessert. I already told Seat 2 about the forged certificate."',
            act2: 'ACT II INTERCEPT: You pocketed a damp espresso spoon from the sideboard at 11:43 PM. Its residue smells faintly of bitter almonds, NOT sugar.',
            act3: 'ACT III INTERCEPT: Seat 3 saw you near the wall safe at 11:38 PM—but you were actually checking the back of the portrait for your hidden ledger, NOT opening the safe.'
          }
        },
        {
          id: 2,
          name: 'Kerem Vural',
          title: 'The Debt-Ridden Collector',
          badge: 'Seat 2 • Core',
          publicBio: 'Charming shipping heir who buys rare manuscripts faster than his banks approve.',
          secretDossier:
            'You owe Demir €400,000 by Monday morning. Tonight you brought a blank bearer bond hoping to persuade him—or take back your signed IOU from his study.',
          alibi: 'You swear you never left the dining table, though your chair was empty when the lights returned.',
          clues: {
            act1: 'WIRETAP INTERCEPT (11:35 PM): Bank voice alert: "Wire transfer rejected. Your collateral must be cleared before midnight." You know Seat 4 holds the key to Demir’s safe.',
            act2: 'ACT II INTERCEPT: You slipped a folded IOU into your jacket pocket right after the blackout—yet the safe was ALREADY open when you reached it.',
            act3: 'ACT III INTERCEPT: The safe key in your coat pocket has fresh candle wax on it—meaning someone used the key BEFORE the power cut, not during it.'
          }
        },
        {
          id: 3,
          name: 'Dr. Defne Kaya',
          title: 'The Family Physician',
          badge: 'Seat 3 • Core',
          publicBio: 'Demir’s personal doctor for 20 years and the sole person who knows his true health.',
          secretDossier:
            'You prescribed Demir sedative drops for insomnia—and last month you noticed someone had doubled his dosage refill under your forged clinic stamp.',
          alibi: 'You were pouring sparkling water near the kitchen doorway when the breaker tripped.',
          clues: {
            act1: 'WIRETAP INTERCEPT (11:37 PM): Clinic lab voicemail: "Dr. Kaya, the sedative bottle you tested from Villa Pera wasn’t tampered with—look at the almond-scented sweetener tin instead."',
            act2: 'ACT II INTERCEPT: You examined Demir’s pulse at 11:43 PM and noticed his watch stopped at 11:36 PM—SIX minutes BEFORE the lights went out! Someone staged the blackout.',
            act3: 'ACT III INTERCEPT: Look closely at Seat 4’s glass: they drank only herbal tea tonight, avoiding the espresso pot that Demir and Seat 1 touched.'
          }
        },
        {
          id: 4,
          name: 'Emre Talat',
          title: 'The Silent Business Partner',
          badge: 'Seat 4 • Core',
          publicBio: 'Co-founded Karahan Auctions. Quiet, meticulous, controls every vault code.',
          secretDossier:
            'Demir planned to announce tonight that he was selling Karahan Auctions to a London rival—leaving you out of the deal completely after 15 years of work.',
          alibi: 'You were adjusting the vinyl record player on the far wall when the room went dark.',
          clues: {
            act1: 'WIRETAP INTERCEPT (11:28 PM): Draft email in your Outbox: "London sale is off. Wait for my signal at 11:45 PM." You know the fuse box timer in the pantry.',
            act2: 'ACT II INTERCEPT: You DID set the pantry breaker timer for 11:42 PM so you could swap the London contract inside the safe—ONLY to find Demir already unconscious.',
            act3: 'ACT III INTERCEPT: As you reached into the open safe in the dark, your cuff brushed wet silver polish—Wait: Seat 1’s silver magnifier is missing its clasp!'
          }
        },
        {
          id: 5,
          name: 'Maya Lin',
          title: 'The Investigative Journalist',
          badge: 'Seat 5 • Optional',
          publicBio: 'Invited unexpectedly by Demir for "the biggest art-world scoop of the decade."',
          secretDossier:
            'You were recording audio under the table all evening for an exposé on stolen 1920s Istanbul artifacts—including the Emerald Sketchbook.',
          alibi: 'Sitting beside the window filming the Bosphorus fog before the blackout.',
          clues: {
            act1: 'WIRETAP INTERCEPT (11:33 PM): Your hidden recorder captured a muffled whisper near the espresso tray: "Only one spoonful, he drinks it bitter."',
            act2: 'ACT II INTERCEPT: Checking your waveform: the safe door clicked OPEN at 11:34 PM—eight minutes before the blackout!',
            act3: 'ACT III INTERCEPT: Your microphone picked up a metallic clink from Seat 2’s direction right after the espresso tray arrived.'
          }
        },
        {
          id: 6,
          name: 'Cemil Bey',
          title: 'The Estate Archivist',
          badge: 'Seat 6 • Optional',
          publicBio: 'Cataloged Villa Pera’s library for 30 years. Knows every secret passage and key.',
          secretDossier:
            'Demir promised you the Villa Pera archive wing upon retirement, then cut you out of the revised will signed last Tuesday.',
          alibi: 'Checking the cellar humidity gauge when the lights flickered.',
          clues: {
            act1: 'WIRETAP INTERCEPT (11:30 PM): Note found in your coat: "If the sketchbook leaves Villa Pera tonight, burn the cellar index."',
            act2: 'ACT II INTERCEPT: Only two spare keys to the study safe exist—yours (locked in your desk) and the one hanging in the pantry beside the sweetener tin.',
            act3: 'ACT III INTERCEPT: You saw Seat 1 wipe the silver tray handle with a linen napkin just before Demir took his sip.'
          }
        }
      ],
      acts: [
        {
          id: 'act1',
          free: true,
          label: 'Act I — The Flickering Toast (Free)',
          cueSound: 'chime',
          hostRead:
            'Welcome to Villa Pera. Keep your phones FACE-DOWN on the table. When your phone chimes or buzzes, only YOU peek at your screen. First, take 2 minutes to introduce your character in character—then read your Act I Wiretap Intercept and debate: who had a motive before 11:42 PM?'
        },
        {
          id: 'act2',
          free: false,
          label: 'Act II — The 14-Second Blackout (Pro)',
          cueSound: 'thunder',
          hostRead:
            'BREAKING EVIDENCE: The housekeeper found a tripped breaker timer in the pantry AND an empty vial of bitter-almond extract behind the espresso tray. Phones face-down! Trigger the Act II Wiretap now—each guest will receive contradicting timing evidence.'
        },
        {
          id: 'act3',
          free: false,
          label: 'Act III — The Safe & The Espresso Tray (Pro)',
          cueSound: 'wiretap',
          hostRead:
            'FINAL INTERCEPT: Everyone now has one piece of the physical timeline. Share only what helps your alibi—and hide what damns you. In 5 minutes, every guest will cast a secret accusation!'
        }
      ],
      reveal: {
        culpritRoleId: 1,
        title: 'THE TRUTH BEHIND THE LAST TOAST',
        summary:
          'Wait—Demir is NOT dead, he is in a shallow sedated coma from fast-acting bitter-almond sedative drops, and the Emerald Sketchbook is missing! Look at the timeline: Seat 4 (Emre) rigged the 11:42 PM blackout timer ONLY to swap the London sale contract, while Seat 2 (Kerem) crept in during the dark only to grab his €400k IOU. The real culprit who spiked Demir’s espresso at 11:33 PM—before the blackout—and opened the safe at 11:34 PM to destroy the forged certificate was SEAT 1 (Selin Arden, The Art Restorer)!'
      }
    },
    tr: {
      title: "Villa Pera'da Son Kadeh",
      subtitle: '4–6 kişi için 75 dakikalık telefonlar ters akşam yemeği gizemi',
      setting:
        '1998 Sonbaharı. Ünlü galerici Demir Karahan, kayıp 1924 Zümrüt Eskiz Defteri hakkındaki büyük sırrı açıklamak için en yakın çevresini Boğaz’a nazır Villa Pera’da gece yarısı yemeğine çağırdı. Saat 23:42’de ışıklar 14 saniyeliğine tamamen kesildi. Elektrik geldiğinde Demir kahve fincanının üzerine yığılmıştı ve tablonun arkasındaki duvar kasası ardına kadar açıktı.',
      roles: [
        {
          id: 1,
          name: 'Selin Arden',
          title: 'Sanat Restoratörü',
          badge: 'Koltuk 1 • Ana Rol',
          publicBio: '11 yıldır Demir’in özel koleksiyonunu restore ediyor. Yanından gümüş büyütecini ayırmaz.',
          secretDossier:
            'İki hafta önce galerideki başyapıt tablonun sahte olduğunu keşfettin—ve orijinallik sertifikasında SENİN imzan var. Demir bunu öğrendi ve bu gece herkesin önünde açıklamakla tehdit etti.',
          alibi: '23:39’da telefonla konuşmak için terasa çıktığını söylüyorsun—gerçekten çıktın mı?',
          clues: {
            act1: 'DİNLEME KAYDI (23:31): Telefonuna Demir’den mesaj düştü: "Tatlıya kadar bekle. Sahte sertifikayı Koltuk 2’ye zaten söyledim."',
            act2: '2. PERDE KAYDI: 23:43’te büfenin üzerinden nemli bir espresso kaşığı cebine attın. Üzerinde şeker değil, keskin bir acı badem kokusu var.',
            act3: '3. PERDE KAYDI: Koltuk 3 seni 23:38’de kasanın yanında gördü—ama sen kasayı değil, kendi gizli defterini almak için tablonun arkasını yokluyordun (en azından öyle iddia ediyorsun).'
          }
        },
        {
          id: 2,
          name: 'Kerem Vural',
          title: 'Borç Batağındaki Koleksiyoner',
          badge: 'Koltuk 2 • Ana Rol',
          publicBio: 'Armatör varisi; bankaların onayladığından daha hızlı nadir el yazmaları satın alır.',
          secretDossier:
            'Pazartesi sabahına kadar Demir’e 400.000 Euro ödemen gerekiyor. Bu gece çalışma odasındaki imzalı borç senedini ikna ederek ya da gizlice almak için geldin.',
          alibi: 'Masadan hiç kalkmadığına yemin ediyorsun ama ışıklar yandığında sandalyen boştu.',
          clues: {
            act1: 'DİNLEME KAYDI (23:35): Bankadan sesli uyarı: "Transfer reddedildi. Teminat gece yarısından önce çözülmeli." Kasa şifresinin Koltuk 4’te olduğunu biliyorsun.',
            act2: '2. PERDE KAYDI: Karanlıkta ceket cebine katlanmış bir senet soktun—ancak kasaya ulaştığında kapak ZATEN açıktı.',
            act3: '3. PERDE KAYDI: Cebindeki yedek kasa anahtarının ucunda taze mum lekesi var—yani biri o anahtarı elektrik kesintisinden ÖNCE kullanmış.'
          }
        },
        {
          id: 3,
          name: 'Dr. Defne Kaya',
          title: 'Aile Hekimi',
          badge: 'Koltuk 3 • Ana Rol',
          publicBio: '20 yıldır Demir’in özel doktoru; gerçek sağlık durumunu bilen tek kişi.',
          secretDossier:
            'Demir’e uyku sorunu için yatıştırıcı damla yazmıştın—geçen ay sahte klinik kaşenle dozun iki katına çıkarıldığını fark ettin.',
          alibi: 'Şalter attığında mutfak kapısının yanında maden suyu dolduruyordun.',
          clues: {
            act1: 'DİNLEME KAYDI (23:37): Laboratuvar mesajı: "Dr. Kaya, Villa Pera’daki ilaç şişesi temiz çıktı—asıl acı badem kokulu tatlandırıcı kutusunu inceleyin."',
            act2: '2. PERDE KAYDI: 23:43’te Demir’in nabzına baktığında kol saatinin 23:36’da durduğunu gördün—elektrik kesintisinden ALTI dakika önce! Kesinti dikkat dağıtmak için kurgulanmış.',
            act3: '3. PERDE KAYDI: Koltuk 4’ün bardağında gece boyunca sadece bitki çayı vardı; Demir’in içtiği kahve tepsisine hiç yaklaşmadı.'
          }
        },
        {
          id: 4,
          name: 'Emre Talat',
          title: 'Sessiz İş Ortağı',
          badge: 'Koltuk 4 • Ana Rol',
          publicBio: 'Karahan Müzayede’nin kurucu ortağı. Titiz, mesafeli ve tüm kasa kodlarına hakim.',
          secretDossier:
            'Demir bu gece şirketi Londralı bir rakibe satacağını ve 15 yıllık emeğine rağmen seni anlaşma dışında bıraktığını açıklayacaktı.',
          alibi: 'Oda karardığında karşı duvardaki plak çaları ayarlıyordun.',
          clues: {
            act1: 'DİNLEME KAYDI (23:28): Giden kutundaki taslak: "Londra satışı iptal. 23:45’te işaretimi bekleyin." Kilerdeki zaman ayarlı şalterin yerini bir tek sen biliyorsun.',
            act2: '2. PERDE KAYDI: Londra sözleşmesini kasadan değiştirmek için şalter zamanlayıcısını 23:42’ye GERÇEKTEN sen kurdun—fakat kasaya gittiğinde Demir çoktan baygındı.',
            act3: '3. PERDE KAYDI: Karanlıkta açık kasaya uzandığında manşetin ıslak gümüş cilasına değdi—bir dakika: Koltuk 1’in gümüş büyüteç klipsi eksik!'
          }
        },
        {
          id: 5,
          name: 'Maya Lin',
          title: 'Araştırmacı Gazeteci',
          badge: 'Koltuk 5 • Opsiyonel',
          publicBio: 'Demir tarafından "sanat dünyasının son on yıldaki en büyük haberi" vaadiyle son dakika çağrıldı.',
          secretDossier:
            '1920’ler İstanbul’unun kayıp eserleri ve Zümrüt Eskiz Defteri hakkındaki dosya için bütün akşam masa altından ses kaydı alıyordun.',
          alibi: 'Kesinti öncesi pencere kenarında Boğaz sisini izliyordun.',
          clues: {
            act1: 'DİNLEME KAYDI (23:33): Gizli kayıt cihazın kahve tepsisi yanından fısıltı yakaladı: "Tek kaşık yeter, zaten acı içer."',
            act2: '2. PERDE KAYDI: Ses dalgasını inceledin: kasa kapağının klik sesi 23:34’te gelmiş—elektrik kesintisinden sekiz dakika önce!',
            act3: '3. PERDE KAYDI: Kahve tepsisi geldikten hemen sonra Koltuk 2 yönünden metalik bir tıngırtı kaydedilmiş.'
          }
        },
        {
          id: 6,
          name: 'Cemil Bey',
          title: 'Köşk Arşivcisi',
          badge: 'Koltuk 6 • Opsiyonel',
          publicBio: '30 yıldır Villa Pera kütüphanesini yönetiyor. Tüm gizli geçitleri ve anahtarları bilir.',
          secretDossier:
            'Demir emeklilikte arşiv kanadını sana bırakacağına söz vermişti; ancak geçen Salı imzaladığı yeni vasiyette adını sildi.',
          alibi: 'Işıklar titrediğinde mahzendeki nem saatini kontrol ediyordun.',
          clues: {
            act1: 'DİNLEME KAYDI (23:30): Ceket cebindeki not: "Eskiz defteri bu gece köşkten çıkarsa mahzen kaydını yak."',
            act2: '2. PERDE KAYDI: Kasanın sadece iki yedek anahtarı var—biri senin çekmecende, diğeri kilerde tatlandırıcı kutusunun yanındaki askıda.',
            act3: '3. PERDE KAYDI: Demir yudumunu almadan saniyeler önce Koltuk 1’in keten peçeteyle gümüş tepsi sapını sildiğini gördün.'
          }
        }
      ],
      acts: [
        {
          id: 'act1',
          free: true,
          label: '1. Perde — Kesilen Kadeh (Ücretsiz)',
          cueSound: 'chime',
          hostRead:
            'Villa Pera’ya hoş geldiniz. Telefonları masaya EKRANI AŞAĞIYA BAKACAK şekilde koyun. Sadece kendi telefonunuz titrediğinde veya ses verdiğinde gizlice bakın. Önce sırayla kendinizi rolünüzle tanıtın, ardından 1. Perde dinleme kaydını açıp tartışın: 23:42’den önce kimin güçlü bir sebebi vardı?'
        },
        {
          id: 'act2',
          free: false,
          label: '2. Perde — 14 Saniyelik Karanlık (Pro)',
          cueSound: 'thunder',
          hostRead:
            'SON DAKİKA BULGUSU: Kilerde zaman ayarlı bir şalter VE kahve tepsisinin arkasında boş bir acı badem özü şişesi bulundu! Telefonlar ters! 2. Perde sinyalini şimdi gönderin—her konuğun telefonuna diğerinin yalanını yakalayan zaman çizelgesi düşecek.'
        },
        {
          id: 'act3',
          free: false,
          label: '3. Perde — Kasa ve Kahve Tepsisi (Pro)',
          cueSound: 'wiretap',
          hostRead:
            'SON DİNLEME: Artık herkesin elinde fiziksel bir kanıt var. İşinize yarayanı paylaşın, sizi ele vereni gizleyin. 5 dakika içinde gizli oylamayla faili seçeceksiniz!'
        }
      ],
      reveal: {
        culpritRoleId: 1,
        title: 'SON KADEHİN ARDINDAKİ GERÇEK',
        summary:
          'Demir ölmedi—hızlı etkili acı badem yatıştırıcısıyla derin komada ve Zümrüt Eskiz Defteri kayıp! Zaman çizelgesine bakın: Koltuk 4 (Emre) sadece Londra satış sözleşmesini değiştirmek için 23:42 kesintisini ayarladı; Koltuk 2 (Kerem) karanlıkta sadece 400 bin Euroluk senedini aldı. Demir’in kahvesini 23:33’te zehirleyip 23:34’te sahte sertifikayı yok etmek için kasayı açan asıl fail KOLTUK 1 (Selin Arden — Sanat Restoratörü)!'
      }
    }
  };

  root.VELVETWIRE_STORY = STORY_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = STORY_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
