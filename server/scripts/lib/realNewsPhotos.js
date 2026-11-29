const fs = require('fs');
const path = require('path');
const axios = require('axios');

/**
 * Verified Wikimedia Commons documentary / real-world Indian photographs
 * (openly licensed CC / Public Domain photography — no AI-generated or vector graphics).
 */
const ARTICLE_PHOTOS = {
  'indias-digital-infrastructure-future-of-public-services': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Bangalore_Electronic_City_Fly_Over_%28Elevated_HighWay%29_1356.jpg/1280px-Bangalore_Electronic_City_Fly_Over_%28Elevated_HighWay%29_1356.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / राष्ट्रमंथन',
    creditEn: 'Wikimedia Commons / RashtraManthan',
  },
  'renewable-energy-transforming-indias-power-landscape': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/13/India_One_solar_total_view_dez_2013.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / सौर ऊर्जा संयंत्र',
    creditEn: 'Wikimedia Commons / India Solar Facility',
  },
  'role-of-smart-cities-in-sustainable-urban-development': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Metro_network_in_Delhi-NCR.jpg/1280px-Metro_network_in_Delhi-NCR.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / दिल्ली-एनसीआर मेट्रो',
    creditEn: 'Wikimedia Commons / Delhi-NCR Metro',
  },
  'indias-startup-ecosystem-emerging-opportunities': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Hitec_City%2C_Hyderabad_%2826528%29.jpg/1280px-Hitec_City%2C_Hyderabad_%2826528%29.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / हाईटेक सिटी',
    creditEn: 'Wikimedia Commons / HITEC City Tech Hub',
  },
  'understanding-indian-parliamentary-system-governance': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/SansadBhavan.jpg/1280px-SansadBhavan.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / संसद भवन, नई दिल्ली',
    creditEn: 'Wikimedia Commons / Sansad Bhavan, New Delhi',
  },
  'how-local-governance-shapes-urban-development': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Brihanmumbai_Municipal_Corporation%2C_Mumbai.jpg/1280px-Brihanmumbai_Municipal_Corporation%2C_Mumbai.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / नगर निगम भवन',
    creditEn: 'Wikimedia Commons / Municipal Corporation',
  },
  'importance-of-citizen-participation-in-democracy': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/The_Polling_Officer_administering_indelible_ink_at_the_finger_of_a_voter_at_Saskiy_Pathsala_Bangrasiya_Bhopal_%28M.P.%29_during_the_2nd_Phase_of_General_Election-2009_on_April_23%2C_2009.jpg/1280px-thumbnail.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / मतदान जागरूकता',
    creditEn: 'Wikimedia Commons / Indian Voter Participation',
  },
  'how-artificial-intelligence-is-changing-everyday-life': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/A_robot_developed_entirely_by_the_students_from_IIT_Bombay%2C_which_can_be_remote-controlled_by_Aakash_2_tablet%2C_on_display_before_media_at_a_media_familiarization_workshop_on_Aakash_2.jpg/1280px-thumbnail.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / आईआईटी बॉम्बे रोबोटिक्स',
    creditEn: 'Wikimedia Commons / IIT Bombay Tech Lab',
  },
  'cybersecurity-awareness-in-the-digital-age': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/BalticServers_data_center.jpg/1280px-BalticServers_data_center.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / डेटा सेंटर सुरक्षा',
    creditEn: 'Wikimedia Commons / Data Center Security',
  },
  'future-of-electric-vehicles-and-smart-mobility': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/85/%E0%AE%9F%E0%AE%BE%E0%AE%9F%E0%AE%BE_%E0%AE%A4%E0%AE%AF%E0%AE%BE%E0%AE%B0%E0%AE%BF%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%BE%E0%AE%B3%E0%AE%B0%E0%AE%BF%E0%AE%A9%E0%AF%8D_%E0%AE%A8%E0%AF%86%E0%AE%95%E0%AF%8D%E0%AE%B8%E0%AE%A9%E0%AF%8D_%E0%AE%AE%E0%AE%BE%E0%AE%9F%E0%AE%B2%E0%AF%8D_%E0%AE%95%E0%AE%BE%E0%AE%B0%E0%AF%8D.jpeg',
    creditHi: 'विकिमीडिया कॉमन्स / इलेक्ट्रिक वाहन',
    creditEn: 'Wikimedia Commons / Indian Electric Vehicle',
  },
  'how-small-businesses-grow-through-digital-commerce': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/A_store_inside_Moazzam_Jahi_Market_in_Hyderabad.jpg/1280px-A_store_inside_Moazzam_Jahi_Market_in_Hyderabad.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / भारतीय स्थानीय बाजार',
    creditEn: 'Wikimedia Commons / Local Indian Market Store',
  },
  'financial-literacy-essentials-for-young-entrepreneurs': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Reserve_Bank_Of_India_-_RBI_Mumbai.jpg/1280px-Reserve_Bank_Of_India_-_RBI_Mumbai.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / भारतीय रिज़र्व बैंक, मुंबई',
    creditEn: 'Wikimedia Commons / Reserve Bank of India, Mumbai',
  },
  'role-of-digital-payments-in-indias-economy': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Mobile_payment_02.JPG/1280px-Mobile_payment_02.JPG',
    creditHi: 'विकिमीडिया कॉमन्स / मोबाइल भुगतान',
    creditEn: 'Wikimedia Commons / Mobile Digital Payment',
  },
  'importance-of-sports-infrastructure-for-young-athletes': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/2007_Military_World_Games_long_jump.jpg/1280px-2007_Military_World_Games_long_jump.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / एथलेटिक्स स्टेडियम, भारत',
    creditEn: 'Wikimedia Commons / Athletics Stadium, India',
  },
  'how-technology-is-changing-modern-cricket': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Motera_Stadium_Ahmedabad_Panorama.jpg/1280px-Motera_Stadium_Ahmedabad_Panorama.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / क्रिकेट स्टेडियम, अहमदाबाद',
    creditEn: 'Wikimedia Commons / Cricket Stadium, Ahmedabad',
  },
  'building-a-strong-grassroots-sports-culture': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Kho_Kho_game_at_a_Government_school_in_Haryana%2C_India.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / विद्यालय खेलकूद, हरियाणा',
    creditEn: 'Wikimedia Commons / School Sports, Haryana',
  },
  'how-digital-learning-is-transforming-classrooms': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Classroom_in_East_Sikkim%2C_India_%283848315549%29.jpg/1280px-Classroom_in_East_Sikkim%2C_India_%283848315549%29.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / भारतीय विद्यालय कक्षा',
    creditEn: 'Wikimedia Commons / Indian School Classroom',
  },
  'importance-of-practical-skills-in-higher-education': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/IIT_Delhi.JPG/1280px-IIT_Delhi.JPG',
    creditHi: 'विकिमीडिया कॉमन्स / आईआईटी दिल्ली परिसर',
    creditEn: 'Wikimedia Commons / IIT Delhi Campus',
  },
  'understanding-indias-space-research-ecosystem': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/PSLV_C42_First_Launch_Pad_Panorama.jpg/1280px-PSLV_C42_First_Launch_Pad_Panorama.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / श्रीहरिकोटा प्रक्षेपण पैड',
    creditEn: 'Wikimedia Commons / Sriharikota Launch Pad',
  },
  'how-scientific-innovation-addresses-climate-challenges': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Paddy_field_and_barbed_wire_fence_in_Bundelkhand.jpg/1280px-Paddy_field_and_barbed_wire_fence_in_Bundelkhand.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / बुंदेलखंड कृषि क्षेत्र',
    creditEn: 'Wikimedia Commons / Agriculture in Bundelkhand',
  },
  'importance-of-preventive-healthcare-for-families': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/New_building_of_Rajkumari_Amrit_Kaur_OPD_block_of_AIIMS_during_COVID-19_pandemic_in_Delhi_IMG_20210316_093315_02.jpg/1280px-New_building_of_Rajkumari_Amrit_Kaur_OPD_block_of_AIIMS_during_COVID-19_pandemic_in_Delhi_IMG_20210316_093315_02.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / एम्स, नई दिल्ली',
    creditEn: 'Wikimedia Commons / AIIMS Hospital, New Delhi',
  },
  'understanding-healthy-lifestyle-habits-daily-wellbeing': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/International_Day_of_Yoga_%2827553005513%29.jpg/1280px-International_Day_of_Yoga_%2827553005513%29.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / योग और स्वास्थ्य, भारत',
    creditEn: 'Wikimedia Commons / Yoga & Wellness, India',
  },
  'cultural-heritage-and-tourism-potential-of-uttar-pradesh': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Bara_Imambara_Lucknow.jpg/1280px-Bara_Imambara_Lucknow.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / बड़ा इमामबाड़ा, लखनऊ',
    creditEn: 'Wikimedia Commons / Bara Imambara, Lucknow',
  },
  'role-of-local-entrepreneurship-in-uttar-pradesh-development': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/India_-_Faces_-_silk_weaver_%285208914424%29.jpg/1280px-India_-_Faces_-_silk_weaver_%285208914424%29.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / भारतीय रेशम बुनकर',
    creditEn: 'Wikimedia Commons / Indian Silk Artisan',
  },
  'understanding-global-cooperation-in-science-and-technology': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Bharat_Mandapam_Morning_View.jpg/1280px-Bharat_Mandapam_Morning_View.jpg',
    creditHi: 'विकिमीडिया कॉमन्स / भारत मंडपम, नई दिल्ली',
    creditEn: 'Wikimedia Commons / Bharat Mandapam, New Delhi',
  },
};

const AD_PHOTOS = [
  {
    key: 'ad-header-top',
    title: 'आधुनिक भारत का रेल नेटवर्क • वंदे भारत एक्सप्रेस / Modern Rail Network • Vande Bharat Express',
    placement: 'header_top',
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Vande_Bharat_Express.jpg/1280px-Vande_Bharat_Express.jpg',
    destinationUrl: 'https://indianrailways.gov.in',
    sponsorName: 'सार्वजनिक सूचना • भारतीय रेल / Public Information • Indian Railways',
    displayOrder: 1,
    width: 1200,
    height: 180,
  },
  {
    key: 'ad-home-banner',
    title: 'उत्तर प्रदेश विरासत पर्यटन • काशी से लखनऊ तक / Uttar Pradesh Heritage Tourism • Kashi to Lucknow',
    placement: 'home_banner',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Dashashwamedh_Ghat%2C_Varanasi_%288717529602%29.jpg',
    destinationUrl: 'https://uptourism.gov.in',
    sponsorName: 'उत्तर प्रदेश पर्यटन / UP Tourism Initiative',
    displayOrder: 1,
    width: 1200,
    height: 240,
  },
  {
    key: 'ad-sidebar',
    title: 'राष्ट्रीय सौर ऊर्जा एवं हरित भविष्य अभियान / National Solar Energy & Clean Future Campaign',
    placement: 'sidebar',
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Solar_Power_Plant.jpg/1280px-Solar_Power_Plant.jpg',
    destinationUrl: 'https://mnre.gov.in',
    sponsorName: 'स्वच्छ ऊर्जा जागरूकता / Clean Energy Mission',
    displayOrder: 1,
    width: 600,
    height: 500,
  },
  {
    key: 'ad-in-article',
    title: 'सार्वजनिक परिवहन अपनाएं • दिल्ली-एनसीआर मेट्रो / Choose Public Transit • Delhi-NCR Metro',
    placement: 'in_article',
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Box_Girders_-_Blue_Line_%28Line_4%29_of_Delhi_Metro_-_2.jpg/1280px-Box_Girders_-_Blue_Line_%28Line_4%29_of_Delhi_Metro_-_2.jpg',
    destinationUrl: 'https://delhimetrorail.com',
    sponsorName: 'स्मार्ट शहरी गतिशीलता / Urban Transit Initiative',
    displayOrder: 1,
    width: 1200,
    height: 240,
  },
  {
    key: 'ad-footer',
    title: 'वैश्विक संवाद एवं नवाचार मंच • भारत मंडपम / Global Dialogue & Innovation Forum • Bharat Mandapam',
    placement: 'footer',
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Bharat_Mandapam_Evening_View.jpg/1280px-Bharat_Mandapam_Evening_View.jpg',
    destinationUrl: 'https://digitalindia.gov.in',
    sponsorName: 'डिजिटल इंडिया एवं वैश्विक सहयोग / Digital India & Global Cooperation',
    displayOrder: 1,
    width: 600,
    height: 450,
  },
];

async function downloadPhotoToLocal(sourceUrl, destPath) {
  const dir = path.dirname(destPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Reuse valid cached local JPEG if already downloaded (>15 KB)
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 15000) {
    return destPath;
  }

  const res = await axios.get(sourceUrl, {
    responseType: 'arraybuffer',
    timeout: 25000,
    headers: {
      'User-Agent': 'RastraManthanEditorial/1.0 (https://rastramanthan.com)',
      Accept: 'image/jpeg,image/png,image/*;q=0.8',
    },
  });

  const buf = Buffer.from(res.data);
  if (buf.length < 10000) {
    throw new Error(`Downloaded image too small (${buf.length} bytes) from ${sourceUrl}`);
  }

  fs.writeFileSync(destPath, buf);
  return destPath;
}

module.exports = {
  ARTICLE_PHOTOS,
  AD_PHOTOS,
  downloadPhotoToLocal,
};
