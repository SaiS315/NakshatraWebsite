import umdMokshaClip from './assets/videos/umd-moksha.mp4';
import uiucDheemClip from './assets/videos/uiuc-dheem.mp4';
import uncEkTaalClip from './assets/videos/unc-ek-taal.mp4';
import buDheemClip from './assets/videos/bu-dheem.mp4';
import ruNatyaClip from './assets/videos/ru-natya.mp4';
import michiganMayuriClip from './assets/videos/michigan-mayuri.mp4';
import ncsuThandavClip from './assets/videos/ncsu-thandav.mp4';
import berkeleyClip from './assets/videos/natya-at-berkeley.mp4';
import natyaAtBerkeleyLogo from './assets/PreviousTeams/optimized/natya_berk.webp';
import natyaAtBerkeleyPhoto from './assets/TeamPhotos/natya-berkeley-600.webp';
import natyaAtBerkeleyLarge from './assets/TeamPhotos/natya-berkeley-1200.webp';
import buDheemLogo from './assets/PreviousTeams/optimized/BU_Dheem.webp';
import buDheemPhoto from './assets/TeamPhotos/bu-dheem-600.webp';
import buDheemLarge from './assets/TeamPhotos/bu-dheem-1200.webp';
import michiganMayuriLogo from './assets/PreviousTeams/optimized/Michigan_Mayuri.webp';
import michiganMayuriPhoto from './assets/TeamPhotos/michigan-mayuri.jpg';
import ncsuThandavLogo from './assets/PreviousTeams/optimized/NCSU_Thandav.webp';
import ncsuThandavPhoto from './assets/TeamPhotos/ncsu-thandav.jpeg';
import ruNatyaLogo from './assets/PreviousTeams/optimized/rutgers_natya_white_transparent.webp';
import ruNatyaPhoto from './assets/TeamPhotos/ru-natya.png';
import uiucDheemLogo from './assets/PreviousTeams/optimized/Dheem.webp';
import uiucDheemPhoto from './assets/TeamPhotos/uiuc-dheem.jpg';
import umdMokshaLogo from './assets/PreviousTeams/optimized/moksha.webp';
import umdMokshaPhoto from './assets/TeamPhotos/umd-moksha-horizontal-600.jpg';
import umdMokshaLarge from './assets/TeamPhotos/umd-moksha-horizontal-1200.jpg';
import uncEkTaalLogo from './assets/PreviousTeams/optimized/UNC_Ek_Taal.webp';
import uncEkTaalPhoto from './assets/TeamPhotos/unc-ek-taal-600.webp';
import uncEkTaalLarge from './assets/TeamPhotos/unc-ek-taal-1200.webp';

export const teams = [
  {
    id: "natya-at-berkeley",
    clip: berkeleyClip,
    name: "Natya at Berkeley",
    college: "University of California, Berkeley",
    style: "Bharatanatyam",
    about: "Founded in March 2013, Natya is UC Berkeley's Bharatanatyam classical dance team. Natya at Berkeley aims to cultivate artistic talent and cultural awareness within the community by performing locally for cultural events and competing nationally in the collegiate Indian classical dance circuit. Natya’s dancers are a diverse group of UC Berkeley students who hail from all over the country, and proudly craft and choreograph original pieces for each performance.",
    alt: "Natya at Berkeley dancers holding hands in front of ornate double doors",
    logo: natyaAtBerkeleyLogo,
    photo: natyaAtBerkeleyPhoto,
    largePhoto: natyaAtBerkeleyLarge,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/natya.berkeley/" },
      { platform: "YouTube", url: "https://www.youtube.com/@natyaberkeley6666/videos" },
    ],
  },
  {
    id: "bu-dheem",
    clip: buDheemClip,
    name: "BU Dheem",
    college: "Boston University",
    style: "Bharatanatyam, Kathak, and Kuchipudi",
    about: "BU Dheem is Boston University’s premier Indian classical dance team. Established in 2004, Dheem aims to preserve their cultural heritage through a shared love for dance and connection. Dheem has brought together dancers trained in diverse classical traditions, including Bharatanatyam, Kuchipudi, and Kathak, creating a space where individuality and collective artistry coexist. Beyond the stage, Dheem fosters a community built on collaboration, cultural appreciation, and a shared passion for artistic expression, bringing together dancers from Boston University and surrounding colleges.",
    alt: "BU Dheem dancers wearing colorful traditional outfits beside a pond in autumn",
    logo: buDheemLogo,
    photo: buDheemPhoto,
    largePhoto: buDheemLarge,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/budheem/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@dheembu" },
      { platform: "YouTube", url: "https://www.youtube.com/@budheem" },
    ],
  },
  {
    id: "michigan-mayuri",
    clip: michiganMayuriClip,
    name: "Michigan Mayuri",
    college: "University of Michigan",
    style: "Bharatanatyam & Kuchipudi",
    about: "Founded in 2021, Michigan Mayuri is the University of Michigan’s premier competitive Indian classical dance team. Through intricate footwork, expressive movements, and powerful storytelling, their performances bring the beauty and depth of classical dance to life. Beyond the stage, Mayuri strives to celebrate cultural diversity on campus and share the richness of Indian classical traditions.",
    alt: "Michigan Mayuri dancers posing in colorful saris between white columns",
    logo: michiganMayuriLogo,
    photo: michiganMayuriPhoto,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/michiganmayuri/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@michiganmayuri?_r=1&_t=ZP-9CdmWGLxx30" },
    ],
  },
  {
    id: "ncsu-thandav",
    clip: ncsuThandavClip,
    name: "NCSU Thandav",
    college: "North Carolina State University",
    style: "Bharatanatyam & Kuchipudi",
    about: "The purpose of Thandav at NC State is to encourage cultural awareness, social service, and sustainment of Indian Classical dance while also being nationally recognized and competitive. Thandav aims to bridge the gap between the ancient arts and the modern world through choreography, music, and passion.",
    alt: "NCSU Thandav team posing on the steps in black saris",
    logo: ncsuThandavLogo,
    photo: ncsuThandavPhoto,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/ncsuthandav/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@ncsuthandav" },
      { platform: "YouTube", url: "https://www.youtube.com/@ncsuthandav8048" },
    ],
  },
  {
    id: "ru-natya",
    clip: ruNatyaClip,
    name: "RU Natya",
    college: "Rutgers University–New Brunswick",
    style: "Bharatanatyam & Kuchipudi",
    about: "RU Natya, established in 2008, is Rutgers University's first premier Indian classical competitive dance team. Natya has received great recognition and appreciation from its audiences and was even featured in the New York Times for its efforts to cherish Indian classical dance in a modernizing culture, and highlight salient social issues. With passion, tradition, and dedication, Natya hopes to continue preserving the integrity of the Indian classical arts.",
    alt: "RU Natya dancers in blue and cream saris posing on outdoor steps",
    logo: ruNatyaLogo,
    photo: ruNatyaPhoto,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/runatya/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@ru.natya" },
      { platform: "YouTube", url: "https://www.youtube.com/user/rutgersnatya" },
    ],
  },
  {
    id: "uiuc-dheem",
    clip: uiucDheemClip,
    name: "UIUC Dheem",
    college: "University of Illinois Urbana-Champaign",
    style: "Bharatanatyam & Kuchipudi",
    about: "UIUC Dheem is the University of Illinois’ premier Indian classical dance team, operating as a competitive team for the past 2 years. Since its founding, Dheem has been growing primarily as a Bharatanatyam and Kuchipudi dance team that strives to develop our traditional heritage of Indian classical dance forms. We hope to continue to grow as a team and use the beauty of Indian classical dance to express our own contemporary lives and culture. (Our performance deals with potentially triggering content.)",
    alt: "UIUC Dheem dancers in navy blue posing together on indoor steps",
    logo: uiucDheemLogo,
    photo: uiucDheemPhoto,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/uiucdheem/" },
      { platform: "TikTok", url: "https://tiktok.com/@uiucdheem" },
      { platform: "YouTube", url: "https://www.youtube.com/@uiucdheem1588" },
    ],
  },
  {
    id: "umd-moksha",
    clip: umdMokshaClip,
    name: "UMD Moksha",
    college: "University of Maryland, College Park",
    style: "Bharatanatyam & Kuchipudi",
    about: "UMD Moksha is the University of Maryland’s Indian classical dance team, a group of dedicated dancers who blend Indian and contemporary music with Indian classical dance to choreograph original pieces on various themes and social justice issues. Drawing on the expertise and creativity of all our dancers, we aim to raise awareness of this unique art form through performances around the country. Our theme this year revolves around PTSD, which may be triggering to some.",
    alt: "UMD Moksha dancers in colorful saris standing on the steps of a brick building with white columns",
    logo: umdMokshaLogo,
    photo: umdMokshaPhoto,
    largePhoto: umdMokshaLarge,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/umdmoksha/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@umdmoksha" },
      { platform: "YouTube", url: "https://www.youtube.com/@umdmoksha" },
    ],
  },
  {
    id: "unc-ek-taal",
    clip: uncEkTaalClip,
    name: "UNC Ek Taal",
    college: "University of North Carolina at Chapel Hill",
    style: "Bharatanatyam & Kuchipudi",
    about: "Founded in 2015, Ek Taal is UNC's premier Indian classical dance team, which practices a variety of dance forms. We use the dynamic rhythms of music along with a rich vocabulary of hand, foot, and facial gestures to recreate modern and mythological stories. Through both fusion and traditional performances, Ek Taal aims to bridge cultural gaps by encouraging appreciation and diversity of the arts.",
    alt: "UNC Ek Taal dancers in colorful saris on an indoor staircase",
    logo: uncEkTaalLogo,
    photo: uncEkTaalPhoto,
    largePhoto: uncEkTaalLarge,
    links: [
      { platform: "Instagram", url: "https://www.instagram.com/uncektaal/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@uncektaal" },
      { platform: "YouTube", url: "https://www.youtube.com/@uncektaal5682" },
    ],
  },
] as const;
