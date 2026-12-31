// All personal content lives here. Photos and videos are bundled locally,
// so the experience does not depend on Drive CORS or broken remote links.
export const heroPhoto = `${import.meta.env.BASE_URL}media/photos/hero.jpg`

export const MUSIC_URL = import.meta.env.VITE_MUSIC_URL || `${import.meta.env.BASE_URL}music/song.mp3`
export const MUSIC_TITLE = 'our new year song'

// Paste the real Google Form URL here or set VITE_GOOGLE_FORM_URL in .env.
// No answer is ever presented as submitted unless this URL is configured.
export const GOOGLE_FORM_URL = import.meta.env.VITE_GOOGLE_FORM_URL ||
  'https://docs.google.com/forms/d/e/1FAIpQLScp1w4BaTiTIRQozz5KpHjnVscECplj_GFCPU9g7sx7ZFHlHg/viewform'

const captions = [
  'a little moment, saved with love',
  'your smile, my favourite',
  'a page from my heart',
  'a small moment, a big feeling',
  'your smile le mero din ujjwal banaidinxa',
  'a memory I want to keep',
  'together, even in the little things',
  'a moment that feels like home',
  'your happiness is my happiness',
  'a little piece of forever',
  'time together, always precious',
  'a small moment, a big feeling',
  'a letter in every photograph',
  'every frame has a story',
  'a moment, a memory, a smile',
  'every day feels special',
  'a moment I will never forget',
  'your smile, my favourite place',
  'a little moment, a lot of love',
  'a memory with your name',
  'the best moments are the simple ones',
  'a little piece of my heart',
  'a moment to keep forever',
  'a beautiful moment',
  'a memory for my heart',
  'together feels like home',
  'a moment close to my heart',
  'a little moment, a big smile',
  'a memory I will keep',
  'a little moment, a lot of love',
  'your smile, my happiness',
  'a beautiful moment, always',
  'a moment for my heart',
]

const secrets = [
  'this one is for you ♥',
  'I love you more than words can say',
  'a little smile goes a long way',
  'you make ordinary moments beautiful',
  'my favourite part of the day is you',
  'keep this one close',
  'together is my favourite place',
  'a little love in every frame',
  'you are my happiness',
  'forever can start with a small moment',
  'every moment with you matters',
  'I would keep this memory forever',
  'a letter written in a smile',
  'every picture has a feeling',
  'smile, because I love you',
  'you make every day brighter',
  'this memory is mine to keep',
  'your smile is my favourite place',
  'a little love, always',
  'this one has your name in it',
  'simple moments are the best ones',
  'a little piece of my heart',
  'I want to keep this forever',
  'you make beautiful days',
  'this memory is for you',
  'home is wherever you are',
  'a little love in every moment',
  'you make me smile',
  'keep this one close',
  'your smile is my happiness',
  'always, always',
  'this moment is for you',
]

export const PHOTOS = captions.map((caption, i) => {
  const file = `${import.meta.env.BASE_URL}media/photos/photo-${String(i + 1).padStart(2, '0')}.jpg`
  return { id: `photo-${i + 1}`, src: file, thumb: file, caption, hidden: secrets[i] }
})

export const VIDEOS = Array.from({ length: 30 }, (_, i) => {
  const number = String(i + 1).padStart(2, '0')
  return {
    id: `video-${number}`,
    title: `Video ${i + 1}`,
    src: `${import.meta.env.BASE_URL}media/videos/video-${number}.mp4`,
    poster: `${import.meta.env.BASE_URL}media/videos/poster-${number}.jpg`,
  }
})

export const LETTER = {
  greeting: 'Mero priya Suravi,',
  paragraphs: [
`Ma hajur lai kati dherai maya garchhu bhanera kasari bhanu malai nai thaha chhaina. Kati choti sochchhu ki hajur lai mero man ma k chha bhanera sabai kura bujhauna sakum, tara jati bhanna khoje pani words nai pugdaina. Hajur mero lagi kati special hunuhunchha bhanne kura sayad maile kahile pani ramrari express garna sakina.

Thaha chha, hamro bich ma dherai kura bhayo, dherai ups and downs aaye, kati ramra moments thiye, kati naramra moments pani. Tara euta kura chai kahile change bhayena, hajur prati mero feelings. Maile hajur sanga bitayeka sano sano moments haru pani ajhai samjhirahanchhu. Hamro first conversation, tyo alien bhaneko kura, hajur lai alien girl bhaneko, tyo bela ko hamro kura haru… sabai kati special lagchha ajhai pani. Kati sano kura haru thiye tara mero lagi kati thulo memories banera baseka chhan.

Kahile kahi ta sochchhu, kasari euta manche le arko manche ko life ma yeti dherai meaning rakhna sakchha hola? Hajur sanga kura garda paune happiness, hajur ko euta message le din bhar ramro feel hune, hajur khusi huda afai khusi hune, hajur lai kei problem huda afulai pani naramro lagne… yo sabai kura mero lagi genuine thiyo ra ajhai pani chhan.

Ma hajur lai perfect bhayera maya gareko haina. Hajur ko happiness, hajur ko sadness, hajur ko childish kura haru, hajur ko ris, hajur ko smile, hajur ko every little thing malai man parchha. Hajur jasto hunuhunchha, tei person lai maya gareko ho. Maile kahile hajur bata perfection khojina, ma ta bas hajur sanga genuine huna chahanthe.

I know maile pani dherai mistakes gare hola. Kati kura ma bujhna sakina hola, kati choti mero words le hajur lai hurt gare hola. Tyo sabai ko lagi genuinely sorry. Maile kahile pani hajur lai hurt garne intention rakheko thiyena. Tara intention ramro bhaye pani kahile kahi hamile arulai hurt garna pugchhau, yo kura maile pani bujheko chhu.

Hajur lai euta kura bhanna man chha, maile hajur lai maya gareko kura kunai temporary feeling thiyena. Kunai time pass, attraction or just talking stage ko kura thiyena. Maile ta hajur sanga future ko sano sano sapana haru dekheko thiye. Hajur sanga ramro life banaune, sangai hasne, sano sano kura ma khusi hune, ek arka lai support garne, difficult days ma pani ek arka ko side ma basne… yesto dherai kura socheko thiye.

Korea aayepachi pani kati choti hajur ko yaad aauchha. Kati kura haru chhan jun hajur lai bhanna man lagchha. Kati ramro kura huda share garna man lagchha, kati naramro din huda hajur sanga kura garna man lagchha. Sometimes I wish hajur yahi najik hunuhunthyo, ani maile words bata matra haina, mero actions bata pani hajur lai kati care garchhu bhanera dekhauna paauthe.

Ma hajur lai yo letter padhayera kunai pressure dina chahanna. Hajur le mero feelings bujhnu bhayo bhane teti nai dherai ho. Hajur ko happiness mero lagi important chha. Hajur ko life ma ramro hos, hajur le socheko sabai kura achieve garnu hos, hajur sadai khusi rahanu hos bhanne nai chahanchhu.

Sometimes words ma express garna nasakine feelings hunchhan ni, mero lagi hajur prati ko maya pani testai ho. Jati time bitos, jati kura change hos, hamro memories ko importance mero lagi kahile kam hudaina.

Ma hajur lai dherai miss garchhu, dherai maya garchhu. Maybe maile yo kura hajur lai thousand times bhane hola, tara feri pani bhanna man lagchha because it’s true.

Thank you for being a part of my life, Suravi. Hajur sanga jati pani memories chhan, tyo sabai mero lagi precious chhan. Maile hajur lai kahile ordinary manche jasari hereko thiyina, hajur mero lagi sadhai special hunuhunthyo.

I just hope life treats hajur beautifully. Hajur ko face ma sadhai smile rahos, hajur ko dreams pura hun, ani hajur le kahile afulai alone or unimportant feel garnu naparos.

Ma hajur lai dherai dherai maya garchhu, Suravi. Words le explain garna nasakne gari. ❤️`,

    'Thank you, hajur. Hajur ko lagi maile yo sano duniya banaye — hajur ko lagi, hajur sanga. Yo naya barsa ma pani hajur ko saath ma nai rahan chahinxu.',
  ],
  signoff: 'Hajur ko lagi, hamesha — Arun',
}

export const NEW_YEAR_MESSAGE = {
  title: 'Happy New Year, Suravi',
  lines: [
`Happy New Year, Suravi ❤️

Sabai bhanda pahila ta hajur lai naya barsa ko dherai dherai subhakamana. I hope yo naya barsa hajur ko life ma dherai khusi, maya, success ra beautiful moments haru liyera aaos. Hajur le man dekhi socheko, chahेको ra sapana dekheko sabai kura haru bistaarai pura hudai jaos. Hajur ko face ma sadhai smile rahos, life ma jati nai difficulties aaye pani hajur le tyo sabai lai confidently face garna saknu hos.

Naya barsa aayo, calendar change bhayo, another year started, tara kehi memories haru yesta hunchhan jun time change hudai ma kahile change hudainan. Mero lagi hajur sanga jodiyeka memories pani testai chhan. Kati kura haru ajhai pani yaad aauchhan, kati sano sano moments haru samjhera ajhai pani smile aauchha. Maybe hajur lai tyo sabai kura yaad nahola, tara mero lagi tyo moments haru genuinely special thiye.

I don’t know yo year le hamro lagi k lekheko chha, future ma k hunchha, life le kata puryaunchha. Tara yo new year ko suruwat ma hajur ko lagi ramro nai ramro hos bhanera wish garna man lagyo. Hajur le kahile afno worth nabirsinu hola, afno dreams ko lagi mehenat garnu hola, ani afulai pani maya ra care garnu hola.

Maile hajur lai bhanna chahane kura dherai chhan, tara sabai kura euta message ma sametna sakdina. Bas yeti bhanchhu, hajur mero life ko euta yesto part hunuhunchha jaslai maile easily birsina sakdina. Hajur sanga jodiyeka memories haru mero lagi ajhai pani meaningful chhan. Tyo bela ko hamro conversations, hamro silly kura haru, ek arka lai khusi banaune sano sano efforts… sabai yaad aauchha.

I genuinely wish yo year hajur ko lagi paila bhanda dherai beautiful hos. Hajur le dherai hasnu hos, dherai progress garnu hos, ramro manche haru ko saath paunu hos, ani life ma yesto happiness paunu hos jun hajur le deserve garnuhunchha.

Ani please, afno health ko care garnu hola, time ma khana khanu hola, dherai stress nalinu hola. Hajur ko happiness ra well-being important chha.

Thank you for all those memories, Suravi. Thank you for once being such a beautiful part of my life. Kati kura haru bhanna baki nai rahe, kati feelings haru express garna baki nai rahe, tara kehi kura haru words bhanda pani feelings ma dherai ramrari baska hunchhan.

Once again, Happy New Year, hajur. ❤️

May this year be gentle with you, may your dreams come true, and may you always have reasons to smile.

Dherai dherai maya ra best wishes. Take care of yourself, Suravi. ❤️

— Arun`,
  ],
  signoff: '— Arun, hajur ko lagi',
}

export const QUESTIONS = [
  'What was your favorite memory with me this year?',
  'Describe me in three words.',
  'Write 1 thing you wish I understood about you.',
  'Write 1 thing you want to do together this year.',
  'How much do you love me, my alien?',
  'Is there any chance for me to get you back if I kept waiting? Is that something you would genuinely want too?',
  'Write me a little New Year message.',
]

export const FINAL = {
  intro: 'Before you go... ek sano question sodhum?',
  question: 'Do you love me?',
  yesMessage: 'Maile thaha thiye, hajur! Hajur lai dherai dherai maya grxu. Yo naya barsa hajur sanga nai bitauna chahinxu.',
}