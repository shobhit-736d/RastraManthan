require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

// Models
const User = require('../models/User');
const Category = require('../models/Category');
const Author = require('../models/Author');
const Article = require('../models/Article');
const BreakingNews = require('../models/BreakingNews');
const Video = require('../models/Video');
const Advertisement = require('../models/Advertisement');
const SiteSettings = require('../models/SiteSettings');

const seedData = async () => {
  try {
    await connectDB();
    console.log('[Seed] Connected to database. Preparing fresh database seed...');

    // Clear existing collections safely
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Author.deleteMany({}),
      Article.deleteMany({}),
      BreakingNews.deleteMany({}),
      Video.deleteMany({}),
      Advertisement.deleteMany({}),
      SiteSettings.deleteMany({}),
    ]);
    console.log('[Seed] Previous records cleared.');

    // 1. Site Settings
    const settings = await SiteSettings.create({
      siteName: {
        hi: 'राष्ट्र मंथन',
        en: 'RastraManthan',
      },
      tagline: {
        hi: 'देश की बात, निष्पक्ष अंदाज़।',
        en: 'News That Matters. Perspectives That Count.',
      },
      aboutText: {
        hi: 'राष्ट्र मंथन भारत का एक स्वतंत्र, निष्पक्ष एवं प्रखर डिजिटल समाचार माध्यम है। हमारा उद्देश्य नीति, राजनीति, समाज, अर्थव्यवस्था और अंतरराष्ट्रीय मामलों पर गंभीर संपादकीय दृष्टि और तथ्यात्मक रिपोर्टिंग जनता तक पहुंचाना है।',
        en: 'RastraManthan is an independent, bold digital news publication committed to factual journalism, deep public policy analysis, national accountability, and unbiased editorial perspective.',
      },
      contactEmail: 'contact@rastramanthan.com',
      contactPhone: '+91 11 2345 6789',
      address: 'राष्ट्र मंथन मीडिया भवन, प्रेस एन्क्लेव, नई दिल्ली - 110001, भारत',
      socialLinks: {
        youtube: 'https://youtube.com/@rastramanthan',
        twitter: 'https://twitter.com/rastramanthan',
        facebook: 'https://facebook.com/rastramanthan',
        instagram: 'https://instagram.com/rastramanthan',
        whatsappChannel: 'https://whatsapp.com/channel/rastramanthan',
        telegram: 'https://t.me/rastramanthan',
      },
      youtubeChannelId: '',
      breakingNewsEnabled: true,
      maintenanceMode: false,
    });
    console.log('[Seed] Site settings created.');

    // 2. Staff Users (Super Admin, Editor, Reporter)
    const adminUser = await User.create({
      name: 'शशांक शेखर त्रिपाठी / Shashank S. Tripathi',
      email: 'admin@rastramanthan.com',
      password: 'Admin@12345',
      role: 'SUPER_ADMIN',
      designation: 'प्रधान संपादक / Editor-in-Chief',
      bio: 'वरिष्ठ राजनीतिक विश्लेषक एवं खोजी पत्रकार। दो दशकों से भारतीय राजनीति एवं भू-राजनीतिक मामलों का गहन अध्ययन।',
      isActive: true,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    });

    const editorUser = await User.create({
      name: 'प्रिया रघुवंशी / Priya Raghuvanshi',
      email: 'editor@rastramanthan.com',
      password: 'Editor@12345',
      role: 'EDITOR',
      designation: 'कार्यकारी संपादक / Managing Editor',
      bio: 'अर्थव्यवस्था, सार्वजनिक नीति और डेटा पत्रकारिता में विशेषज्ञता। पूर्व में राष्ट्रीय दैनिकों में प्रमुख भूमिकाएं।',
      isActive: true,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    });

    const reporterUser = await User.create({
      name: 'अविनाश कुमार वाजपेयी / Avinash Vajpayee',
      email: 'reporter@rastramanthan.com',
      password: 'Reporter@12345',
      role: 'REPORTER',
      designation: 'विशेष संवाददाता (उत्तर प्रदेश ब्यूरो) / Special Correspondent',
      bio: 'लखनऊ और दिल्ली से शासन, न्यायिक प्रक्रिया और ग्रामीण विकास पर जमीनी रिपोर्टिंग।',
      isActive: true,
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    });
    console.log('[Seed] Staff users created (admin@rastramanthan.com, editor@rastramanthan.com, reporter@rastramanthan.com).');

    // 3. Authors / Editorial Byline Profiles
    const authorShashank = await Author.create({
      name: { hi: 'शशांक शेखर त्रिपाठी', en: 'Shashank S. Tripathi' },
      slug: 'shashank-tripathi',
      designation: { hi: 'प्रधान संपादक', en: 'Editor-in-Chief' },
      bio: {
        hi: 'दो दशकों से अधिक का संपादकीय अनुभव। संसदीय राजनीति और राष्ट्रीय सुरक्षा पर नियमित स्तंभकार।',
        en: 'Over two decades of national journalism experience focusing on parliamentary affairs, defense, and foreign policy.',
      },
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
      email: 'shashank@rastramanthan.com',
      socialLinks: { twitter: 'https://twitter.com', linkedin: 'https://linkedin.com' },
      isStaff: true,
      userRef: adminUser._id,
    });

    const authorPriya = await Author.create({
      name: { hi: 'प्रिया रघुवंशी', en: 'Priya Raghuvanshi' },
      slug: 'priya-raghuvanshi',
      designation: { hi: 'कार्यकारी संपादक (अर्थव्यवस्था)', en: 'Managing Editor (Economy)' },
      bio: {
        hi: 'आरबीआई, मौद्रिक नीतियों, राजकोषीय अनुशासन और भारतीय बाज़ारों पर विस्तृत समीक्षा।',
        en: 'Specialist in central banking, fiscal federalism, corporate governance, and macroeconomics.',
      },
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      email: 'priya@rastramanthan.com',
      socialLinks: { twitter: 'https://twitter.com' },
      isStaff: true,
      userRef: editorUser._id,
    });

    const authorAvinash = await Author.create({
      name: { hi: 'अविनाश कुमार वाजपेयी', en: 'Avinash K. Vajpayee' },
      slug: 'avinash-vajpayee',
      designation: { hi: 'विशेष संवाददाता, लखनऊ ब्यूरो', en: 'Special Correspondent, Lucknow Bureau' },
      bio: {
        hi: 'उत्तर प्रदेश की प्रशासनिक नीतियों, बुनियादी ढांचे और जन-आंदोलनों पर केंद्रित जमीनी पत्रकारिता।',
        en: 'Field journalist covering administrative governance, rural development, and policy implementation in Uttar Pradesh.',
      },
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      email: 'avinash@rastramanthan.com',
      socialLinks: { twitter: 'https://twitter.com' },
      isStaff: true,
      userRef: reporterUser._id,
    });

    const authorEditorial = await Author.create({
      name: { hi: 'राष्ट्र मंथन संपादकीय मंडल', en: 'RastraManthan Editorial Board' },
      slug: 'rastramanthan-editorial-board',
      designation: { hi: 'संपादकीय दृष्टि', en: 'Editorial Perspective' },
      bio: {
        hi: 'राष्ट्र मंथन के संपादकों का सामूहिक वैचारिक एवं विश्लेषणात्मक आलेख।',
        en: 'Collective voice and institutional viewpoint of the RastraManthan editorial collective.',
      },
      avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80',
      email: 'editorial@rastramanthan.com',
      isStaff: true,
    });
    console.log('[Seed] Authors created.');

    // 4. Categories
    const categoriesData = [
      {
        name: { hi: 'राष्ट्रीय', en: 'National' },
        slug: 'national',
        description: {
          hi: 'देश भर की प्रमुख खबरें, केंद्रीय नीतियां, संसद और संवैधानिक संस्थाओं से जुड़े अपडेट्स।',
          en: 'Comprehensive national reporting, policy shifts, parliament updates, and governance across India.',
        },
        displayOrder: 1,
        color: '#B82025',
      },
      {
        name: { hi: 'राजनीति', en: 'Politics' },
        slug: 'politics',
        description: {
          hi: 'भारतीय राजनीतिक दल, चुनाव रणनीतियां, गठबंधन और जनमत का सूक्ष्म विश्लेषण।',
          en: 'In-depth political analysis, electoral strategies, policy debates, and party dynamics.',
        },
        displayOrder: 2,
        color: '#8C1D40',
      },
      {
        name: { hi: 'उत्तर प्रदेश', en: 'Uttar Pradesh' },
        slug: 'uttar-pradesh',
        description: {
          hi: 'उत्तर प्रदेश की प्रशासनिक हलचल, विकास परियोजनाएं, कानून-व्यवस्था और जनसरोकार।',
          en: 'Special focus on governance, infrastructure corridors, and community reporting across Uttar Pradesh.',
        },
        displayOrder: 3,
        color: '#D97706',
      },
      {
        name: { hi: 'अंतरराष्ट्रीय', en: 'International' },
        slug: 'international',
        description: {
          hi: 'विश्व राजनीति, भू-रणनीति, कूटनीति और वैश्विक मंचों पर भारत की भूमिका।',
          en: 'Global geopolitics, international relations, multilateral diplomacy, and strategic world affairs.',
        },
        displayOrder: 4,
        color: '#1E3A8A',
      },
      {
        name: { hi: 'अर्थव्यवस्था', en: 'Business & Economy' },
        slug: 'business',
        description: {
          hi: 'शेयर बाज़ार, बजट, कॉर्पोरेट नीतियां, बैंकिंग और आम नागरिक की जेब से जुड़े आर्थिक पहलू।',
          en: 'Macroeconomic indicators, fiscal policies, markets, corporate developments, and consumer finance.',
        },
        displayOrder: 5,
        color: '#065F46',
      },
      {
        name: { hi: 'प्रौद्योगिकी', en: 'Technology' },
        slug: 'technology',
        description: {
          hi: 'आर्टिफिशियल इंटेलिजेंस, डिजिटल इंडिया, साइबर सुरक्षा, अंतरिक्ष विज्ञान और तकनीकी इनोवेशन।',
          en: 'Artificial intelligence, semiconductor ecosystems, cyber defense, space missions, and tech breakthroughs.',
        },
        displayOrder: 6,
        color: '#4338CA',
      },
      {
        name: { hi: 'संपादकीय व विचार', en: 'Opinion & Editorial' },
        slug: 'opinion',
        description: {
          hi: 'देश के प्रख्यात विचारकों, नीति निर्माताओं और विषय विशेषज्ञों के बेबाक विचार।',
          en: 'Authoritative columns, critical commentary, and pluralistic perspectives from leading thinkers.',
        },
        displayOrder: 7,
        color: '#78350F',
      },
      {
        name: { hi: 'खेल', en: 'Sports' },
        slug: 'sports',
        description: {
          hi: 'क्रिकेट, ओलंपिक खेल, राष्ट्रीय प्रतियोगिताएं और भारतीय खिलाड़ियों की उपलब्धियां।',
          en: 'Cricket tournaments, Olympic sports, grassroots athletics, and international sporting fixtures.',
        },
        displayOrder: 8,
        color: '#047857',
      },
      {
        name: { hi: 'शिक्षा व करियर', en: 'Education' },
        slug: 'education',
        description: {
          hi: 'राष्ट्रीय शिक्षा नीति, विश्वविद्यालय, प्रतियोगी परीक्षाएं और युवा अवसर।',
          en: 'Higher education, national competitive examinations, skill reforms, and academic developments.',
        },
        displayOrder: 9,
        color: '#0284C7',
      },
      {
        name: { hi: 'विज्ञान', en: 'Science' },
        slug: 'science',
        description: {
          hi: 'अंतरिक्ष अनुसंधान, जलवायु विज्ञान, प्रयोगशाला नवाचार और वैज्ञानिक दृष्टिकोण।',
          en: 'Space research, climate science, laboratory innovation, and scientific discovery.',
        },
        displayOrder: 10,
        color: '#4F46E5',
      },
      {
        name: { hi: 'स्वास्थ्य व पर्यावरण', en: 'Health & Environment' },
        slug: 'health',
        description: {
          hi: 'सार्वजनिक स्वास्थ्य तंत्र, चिकित्सा अनुसंधान, जलवायु परिवर्तन और सतत विकास।',
          en: 'Public health infrastructure, medical innovations, climate resilience, and environmental policy.',
        },
        displayOrder: 10,
        color: '#0D9488',
      },
      {
        name: { hi: 'मनोरंजन व संस्कृति', en: 'Entertainment & Culture' },
        slug: 'entertainment',
        description: {
          hi: 'भारतीय सिनेमा, कला, साहित्य, विरासत और सांस्कृतिक विमर्श।',
          en: 'Indian cinema, regional performing arts, literature, cultural heritage, and media reviews.',
        },
        displayOrder: 11,
        color: '#9333EA',
      },
      {
        name: { hi: 'वीडियो व विशेष प्रसारण', en: 'Videos & Broadcast' },
        slug: 'videos',
        description: {
          hi: 'राष्ट्र मंथन टीवी: विशेष प्राइम बुलेटिन, ग्राउंड रिपोर्ट्स और स्टूडियो परिचर्चा।',
          en: 'RastraManthan TV: Prime investigative video dispatches, debates, and field documentary dispatches.',
        },
        displayOrder: 12,
        color: '#B82025',
      },
    ];

    const createdCategories = await Category.insertMany(categoriesData);
    const catMap = {};
    createdCategories.forEach((c) => {
      catMap[c.slug] = c._id;
    });
    console.log(`[Seed] Created ${createdCategories.length} categories.`);

    // 5. High-Impact Bilingual Articles
    const articlesData = [
      {
        slug: 'semiconductor-mission-india-strategic-breakthrough',
        category: catMap['technology'],
        author: authorShashank._id,
        status: 'PUBLISHED',
        primaryLanguage: 'both',
        isLeadStory: true,
        isBreaking: false,
        isTrending: true,
        isEditorPick: true,
        viewsCount: 14250,
        readTimeMinutes: 5,
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        featuredImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
        imageCaption: {
          hi: 'भारत के सेमीकंडक्टर फैब मिशन के तहत हाई-टेक चिप निर्माण क्लस्टर का विस्तार। (सांकेतिक चित्र)',
          en: 'Expansion of advanced semiconductor manufacturing clusters under India Semiconductor Mission. (Representative Image)',
        },
        imageCredit: {
          hi: 'राष्ट्र मंथन / पीआईबी',
          en: 'RastraManthan / PIB Photo',
        },
        location: { hi: 'नई दिल्ली', en: 'New Delhi' },
        tags: ['Semiconductor', 'MakeInIndia', 'Electronics', 'Economy', 'Technology'],
        translations: {
          hi: {
            title: 'सेमीकंडक्टर मिशन में भारत की लंबी छलांग: घरेलू फैब्रिकेशन क्लस्टर से वैश्विक आपूर्ति श्रृंखला को नई दिशा',
            subtitle: 'संसद में पेश नीतिगत समीक्षा में आत्मनिर्भर भारत के इलेक्ट्रॉनिक्स तंत्र को मिली ऐतिहासिक गति',
            excerpt: 'भारत वैश्विक चिप आपूर्ति श्रृंखला में एक निर्णायक शक्ति बनने की दिशा में अग्रसर है। गुजरात और असम में स्वीकृत फैब्रिकेशन इकाइयों के बाद अब अनुसंधान एवं पैकेजिंग क्षेत्र में भी अभूतपूर्व विदेशी निवेश आकर्षित हो रहा है।',
            content: `
              <p class="lead"><strong>नई दिल्ली:</strong> वैश्विक भू-राजनीतिक उथल-पुथल के बीच भारत के इलेक्ट्रॉनिक्स और चिप निर्माण तंत्र ने एक नया मील का पत्थर हासिल किया है। केंद्रीय मंत्रिमंडल द्वारा स्वीकृत 76,000 करोड़ रुपये के <em>'इंडिया सेमीकंडक्टर मिशन' (ISM)</em> के दूसरे चरण की रूपरेखा अब धरातल पर दिखने लगी है।</p>
              
              <h2>सामरिक स्वायत्तता और आर्थिक सुरक्षा</h2>
              <p>आधुनिक युग में सेमीकंडक्टर केवल इलेक्ट्रॉनिक उपकरणों का घटक नहीं, बल्कि राष्ट्रीय संप्रभुता का मुख्य आधार बन चुके हैं। ऑटोमोबाइल से लेकर अत्याधुनिक रक्षा मिसाइल प्रणालियों और कृत्रिम बुद्धिमत्ता (AI) डेटा सेंटरों तक—प्रत्येक क्षेत्र सिलिकॉन चिप्स पर निर्भर है।</p>
              
              <blockquote>"आने वाले दशक में तकनीकी प्रभुत्व उन्हीं राष्ट्रों के हाथ में होगा जिनके पास अपनी सिलिकॉन फैब्रिकेशन और पैकेजिंग क्षमताएं होंगी। भारत इस दौड़ में अब केवल उपभोक्ता नहीं, बल्कि निर्माता के रूप में उभर रहा है।" — डॉ. विवेक माथुर, वरिष्ठ वैज्ञानिक सलाहकार</blockquote>

              <h2>असम और गुजरात में निर्माणाधीन मेगा प्रोजेक्ट्स</h2>
              <p>धोलेरा और मोरीगांव में स्थापित किए जा रहे अत्याधुनिक संयंत्रों में 28 नैनोमीटर से लेकर परिपक्व नोड चिप्स का उत्पादन प्रस्तावित है। विशेषज्ञों का मानना है कि घरेलू उत्पादन शुरू होने से भारत का वार्षिक आयात बिल 40 बिलियन डॉलर तक कम हो सकता है।</p>

              <h3>प्रमुख बिंदु:</h3>
              <ul>
                <li>वैश्विक साझेदारों के साथ संयुक्त उपक्रमों की मंजूरी।</li>
                <li>आईआईटी और तकनीकी संस्थानों में 85,000 सेमीकंडक्टर प्रोफेशनल्स तैयार करने का राष्ट्रीय रोडमैप।</li>
                <li>स्वदेशी फैबलेस स्टार्टअप्स के लिए 50% डिज़ाइन-लिंक्ड इन्सेंटिव (DLI) सहायता।</li>
              </ul>

              <p>विशेषज्ञों का आकलन है कि 2030 तक भारत का सेमीकंडक्टर बाज़ार 100 अरब डॉलर के आंकड़े को पार कर जाएगा। राष्ट्र मंथन की विशेष पड़ताल दर्शाती है कि यह पहल न केवल रोज़गार सृजन में क्रांतिकारी सिद्ध होगी बल्कि देश को विदेशी निर्भरता से स्थायी मुक्ति दिलाएगी।</p>
            `,
            metaTitle: 'सेमीकंडक्टर मिशन: भारत की सिलिकॉन क्रांति और वैश्विक आपूर्ति श्रृंखला | राष्ट्र मंथन',
            metaDescription: 'भारत के सेमीकंडक्टर मिशन और घरेलू चिप निर्माण पर राष्ट्र मंथन की विस्तृत संपादकीय पड़ताल। जानिए क्यों यह पहल भारत की सामरिक सुरक्षा के लिए निर्णायक है।',
            isComplete: true,
          },
          en: {
            title: 'India’s Silicon Leap: Semiconductor Fabrication Clusters Reshape Global Supply Dynamics',
            subtitle: 'Policy evaluation presented in Parliament underscores a transformative shift towards tech self-reliance',
            excerpt: 'India accelerates toward becoming a cornerstone in global semiconductor supply chains as multi-billion dollar fabrication units in Gujarat and Assam take tangible shape.',
            content: `
              <p class="lead"><strong>New Delhi:</strong> Amid structural shifts in global tech supply chains, India has achieved critical momentum in domestic semiconductor manufacturing. The Union Government’s phased 76,000-crore India Semiconductor Mission (ISM) is transitioning from investment pledges to physical fabrication infrastructure.</p>

              <h2>Strategic Autonomy and Digital Sovereignty</h2>
              <p>In the twenty-first century, microchips are not merely consumer components; they represent the bedrock of geopolitical independence. From telecommunications and automotive control systems to advanced defense guidance grids and artificial intelligence infrastructure, silicon resilience defines national strength.</p>

              <blockquote>"The strategic leverage of nations over the coming decades will be dictated by domestic semiconductor fabrication and packaging sovereignty. India is rapidly transforming from a consumer market into an indispensable producer." — Dr. Vivek Mathur, Senior Defense Tech Fellow</blockquote>

              <h2>Ground Reality in Dholera and Morigaon</h2>
              <p>Manufacturing facilities under active construction in Dholera (Gujarat) and Morigaon (Assam) are calibrated to churn out chips spanning 28nm to legacy nodes essential for power electronics and industrial automation. Economists estimate this could compress India's import liabilities by over \$40 billion over the next eight years.</p>

              <h3>Strategic Pillars:</h3>
              <ul>
                <li>Bilateral co-development pacts with global foundries.</li>
                <li>Targeted training pipeline aiming for 85,000 specialized VLSI engineers across premier institutes.</li>
                <li>Aggressive Design-Linked Incentive (DLI) deployment for domestic fabless startups.</li>
              </ul>

              <p>Projections indicate India’s semiconductor consumption will breach the \$100 billion benchmark by 2030. RastraManthan’s ground review confirms that this push is fundamentally structural, positioning the country as an enduring technological pillar.</p>
            `,
            metaTitle: 'India Semiconductor Revolution: Silicon Fabrication & Strategic Supply Chain | RastraManthan',
            metaDescription: 'In-depth investigative report on India Semiconductor Mission, fabrication projects in Gujarat and Assam, and geopolitical implications of domestic chip sovereignty.',
            isComplete: true,
          },
        },
      },
      {
        slug: 'uttar-pradesh-expressway-industrial-corridor-growth',
        category: catMap['uttar-pradesh'],
        author: authorAvinash._id,
        status: 'PUBLISHED',
        primaryLanguage: 'both',
        isLeadStory: false,
        isBreaking: false,
        isTrending: true,
        isEditorPick: false,
        viewsCount: 8940,
        readTimeMinutes: 4,
        publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        featuredImage: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1200&q=80',
        imageCaption: {
          hi: 'पूर्वांचल और बुंदेलखंड एक्सप्रेसवे के किनारे विकसित होते आधुनिक लॉजिस्टिक्स हब।',
          en: 'Modern logistics and industrial clusters mushrooming along major expressways in Uttar Pradesh.',
        },
        imageCredit: {
          hi: 'राष्ट्र मंथन / अविनाश वाजपेयी',
          en: 'RastraManthan / Avinash Vajpayee',
        },
        location: { hi: 'लखनऊ', en: 'Lucknow' },
        tags: ['UttarPradesh', 'Infrastructure', 'Expressway', 'Economy', 'Lucknow'],
        translations: {
          hi: {
            title: 'एक्सप्रेसवे से बदलता उत्तर प्रदेश: औद्योगिक गलियारों में 1.5 लाख करोड़ के निवेश से स्थानीय अर्थव्यवस्था को नई उड़ान',
            subtitle: 'गंगा एक्सप्रेसवे के अंतिम चरण के साथ पश्चिमी और पूर्वी उत्तर प्रदेश के बीच दूरी 7 घंटे में सिमटने को तैयार',
            excerpt: 'उत्तर प्रदेश में सड़कों का जाल अब केवल आवागमन का साधन नहीं बल्कि आर्थिक क्रांति का माध्यम बन रहा है। औद्योगिक गलियारों के किनारे वेयरहाउसिंग और रक्षा विनिर्माण नोड्स तेजी से स्थापित हो रहे हैं।',
            content: `
              <p class="lead"><strong>लखनऊ:</strong> देश के सर्वाधिक आबादी वाले राज्य उत्तर प्रदेश में बुनियादी ढांचे का अभूतपूर्व कायाकल्प आर्थिक विकास के नए प्रतिमान स्थापित कर रहा है। पूर्वांचल, बुंदेलखंड और आगरा-लखनऊ एक्सप्रेसवे के बाद अब 594 किलोमीटर लंबे महत्वाकांक्षी <strong>गंगा एक्सप्रेसवे</strong> का निर्माण कार्य अपने अंतिम चरण में पहुंच चुका है।</p>

              <h2>लॉजिस्टिक्स हब और डिफेंस कॉरिडोर</h2>
              <p>राज्य सरकार द्वारा एक्सप्रेसवे के किनारे अधिग्रहित भूमि पर <em>'औद्योगिक गलियारा विकास प्राधिकरण'</em> द्वारा स्थापित किए जा रहे इंडस्ट्रियल क्लस्टर्स में बड़े बहुराष्ट्रीय और घरेलू उद्योगों ने अपनी इकाइयां लगानी शुरू कर दी हैं। विशेषकर अलीगढ़, कानपुर, लखनऊ और झांसी में डिफेंस नोड्स के विस्तार से स्थानीय युवाओं को रोज़गार के भरपूर अवसर मिल रहे हैं।</p>

              <p>राष्ट्र मंथन की टीम ने मेरठ से प्रयागराज तक के मार्ग का स्थलीय निरीक्षण किया। स्थानीय उद्यमियों का कहना है कि जहां पहले माल ढोने में 24 से 30 घंटे लगते थे, वहीं अब निर्बाध कनेक्टिविटी से लॉजिस्टिक्स लागत में 22 प्रतिशत तक की भारी गिरावट दर्ज की गई है।</p>
            `,
            metaTitle: 'उत्तर प्रदेश एक्सप्रेसवे और औद्योगिक विकास: जमीनी रिपोर्ट | राष्ट्र मंथन',
            metaDescription: 'उत्तर प्रदेश में गंगा एक्सप्रेसवे और डिफेंस कॉरिडोर के जरिए बदलती ग्रामीण अर्थव्यवस्था और निवेश पर अविनाश वाजपेयी की विशेष ग्राउंड रिपोर्ट।',
            isComplete: true,
          },
          en: {
            title: 'Uttar Pradesh’s Infrastructure Metamorphosis: ₹1.5 Lakh Crore Pours into Expressway Economic Nodes',
            subtitle: 'With the Ganga Expressway nearing culmination, transit time between Western and Eastern UP compresses to 7 hours',
            excerpt: 'The extensive expressway network across Uttar Pradesh has evolved into a catalytic backbone for industrial warehousing, defense corridors, and regional wealth creation.',
            content: `
              <p class="lead"><strong>Lucknow:</strong> India’s most populous state is scripting an assertive economic revival rooted in massive road and multimodal infrastructure. Following the operationalization of the Purvanchal and Bundelkhand expressways, the flagship 594-kilometer <strong>Ganga Expressway</strong> is entering its decisive concluding phase.</p>

              <h2>Industrial Nodes and Defense Corridors</h2>
              <p>Strategically delineated industrial corridors flanking expressway nodes in Aligarh, Kanpur, Lucknow, and Jhansi are drawing substantial defense ancillary units. Logistics efficiency has surged, with transit duration between Western Uttar Pradesh and Prayagraj dropping from 20 hours to under 7 hours.</p>

              <p>RastraManthan’s ground dispatches reveal that cold chain integration along rural stretches has significantly cut crop perishability, delivering tangible margin improvements to agro-enterprises.</p>
            `,
            metaTitle: 'Uttar Pradesh Expressway Network & Industrial Transformation | RastraManthan',
            metaDescription: 'Exclusive field report from Lucknow on Ganga Expressway completion, industrial corridors, and economic growth in Uttar Pradesh.',
            isComplete: true,
          },
        },
      },
      {
        slug: 'rbi-monetary-policy-inflation-growth-equilibrium',
        category: catMap['business'],
        author: authorPriya._id,
        status: 'PUBLISHED',
        primaryLanguage: 'both',
        isLeadStory: false,
        isBreaking: false,
        isTrending: true,
        isEditorPick: true,
        viewsCount: 7120,
        readTimeMinutes: 4,
        publishedAt: new Date(Date.now() - 9 * 60 * 60 * 1000), // 9 hours ago
        featuredImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
        imageCaption: {
          hi: 'भारतीय रिज़र्व बैंक की मौद्रिक नीति समिति की समीक्षा बैठक का विश्लेषणात्मक दृश्य।',
          en: 'Analytical perspective on Reserve Bank of India’s Monetary Policy Committee review.',
        },
        imageCredit: {
          hi: 'राष्ट्र मंथन / पीटीआई',
          en: 'RastraManthan / PTI',
        },
        location: { hi: 'मुंबई', en: 'Mumbai' },
        tags: ['RBI', 'Economy', 'Inflation', 'Banking', 'Markets'],
        translations: {
          hi: {
            title: 'आरबीआई मौद्रिक नीति: मुद्रास्फीति नियंत्रण और आर्थिक वृद्धि के बीच संतुलन साधने की अनूठी रणनीति',
            subtitle: 'रेपो दर पर एमपीसी का परिपक्व रुख; खुदरा महंगाई 4% के लक्ष्य की ओर अग्रसर',
            excerpt: 'वैश्विक केंद्रीय बैंकों के ब्याज दरों में असमंजस के विपरीत भारतीय रिज़र्व बैंक ने राजकोषीय स्थायित्व और टिकाऊ आर्थिक विकास दर को प्राथमिकता देते हुए अपनी दूरदर्शिता सिद्ध की है।',
            content: `
              <p class="lead"><strong>मुंबई:</strong> भारतीय रिज़र्व बैंक (RBI) की मौद्रिक नीति समिति (MPC) ने अपनी द्विमासिक समीक्षा में रेपो दर को यथावत रखते हुए 'समायोजन की वापसी' के रुख को विवेकपूर्ण बनाए रखा है। भू-राजनीतिक अनिश्चितताओं और कच्चे तेल की कीमतों में उतार-चढ़ाव के बावजूद भारतीय अर्थव्यवस्था विश्व में सबसे तेज़ गति से बढ़ने वाली प्रमुख अर्थव्यवस्था बनी हुई है।</p>

              <h2>खाद्य महंगाई और खरीफ फसल का प्रभाव</h2>
              <p>केंद्रीय बैंक के गवर्नर ने स्पष्ट किया कि मुख्य मुद्रास्फीति (Core Inflation) ऐतिहासिक रूप से नियंत्रित दायरे में है। हालांकि, अप्रत्याशित मौसमी परिवर्तनों के कारण सब्जियों और दालों की कीमतों पर निरंतर निगरानी रखी जा रही है।</p>

              <blockquote>"मौद्रिक नीति का प्राथमिक उद्देश्य मूल्य स्थिरता बनाए रखना है ताकि विकास की गति स्थायी रूप से मज़बूत बनी रहे। हमारा दृष्टिकोण पूरी तरह से आंकड़ों पर आधारित है।"</blockquote>

              <p>बैंकिंग क्षेत्र का एनपीए (NPA) दशक के सबसे निचले स्तर पर पहुंचना और ऋण उठाव में 14% की वार्षिक वृद्धि यह दर्शाती है कि भारतीय वित्तीय ढांचा किसी भी वैश्विक झटके को झेलने में सक्षम है।</p>
            `,
            metaTitle: 'आरबीआई मौद्रिक नीति विश्लेषण: महंगाई और विकास दर का संतुलन | राष्ट्र मंथन',
            metaDescription: 'भारतीय रिज़र्व बैंक की मौद्रिक नीति और रेपो दर पर प्रिया रघुवंशी का गहन आर्थिक विश्लेषण। जानिए आम नागरिकों और बाज़ारों पर इसका क्या असर होगा।',
            isComplete: true,
          },
          en: {
            title: 'RBI Monetary Policy: Calibrating Growth Momentum Against Persistent Commodity Headwinds',
            subtitle: 'MPC maintains strategic patience on repo rates as core inflation anchors closer to 4% target',
            excerpt: 'In stark contrast to turbulent monetary tightening cycles across advanced economies, the Reserve Bank of India exhibits macroeconomic discipline, shielding domestic consumption.',
            content: `
              <p class="lead"><strong>Mumbai:</strong> The Monetary Policy Committee (MPC) of the Reserve Bank of India concluded its bi-monthly deliberations with a reaffirmation of price stability vigilance while nurturing capital expenditure buoyancy.</p>

              <h2>Resilient Domestic Balance Sheets</h2>
              <p>With gross non-performing assets across scheduled commercial banks retreating to multi-year lows and corporate credit expansion sustaining double-digit momentum, monetary transmission remains steady.</p>

              <p>Governor remarks underscored that macroeconomic tailwinds, aided by a healthy monsoon distribution and record foreign exchange reserves, provide ample buffer against transatlantic interest-rate volatility.</p>
            `,
            metaTitle: 'RBI Monetary Policy Review: Inflation Control & Economic Resilience | RastraManthan',
            metaDescription: 'Detailed economic analysis of RBI MPC rate decisions, inflation outlook, and commercial banking indicators by Priya Raghuvanshi.',
            isComplete: true,
          },
        },
      },
      {
        slug: 'indo-pacific-diplomacy-maritime-security-quad',
        category: catMap['international'],
        author: authorShashank._id,
        status: 'PUBLISHED',
        primaryLanguage: 'both',
        isLeadStory: false,
        isBreaking: false,
        isTrending: false,
        isEditorPick: true,
        viewsCount: 5410,
        readTimeMinutes: 5,
        publishedAt: new Date(Date.now() - 14 * 60 * 60 * 1000), // 14 hours ago
        featuredImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80',
        imageCaption: {
          hi: 'हिंद महासागर में रणनीतिक नौसैनिक गश्त और समुद्री सुरक्षा अभ्यास।',
          en: 'Strategic naval coordination and maritime domain awareness operations across Indo-Pacific waters.',
        },
        imageCredit: {
          hi: 'भारतीय नौसेना / राष्ट्र मंथन',
          en: 'Indian Navy / RastraManthan',
        },
        location: { hi: 'नई दिल्ली', en: 'New Delhi' },
        tags: ['ForeignPolicy', 'IndoPacific', 'Navy', 'Quad', 'Defense'],
        translations: {
          hi: {
            title: 'हिंद-प्रशांत में समुद्री सुरक्षा और भारत की केंद्रीय भूमिका: क्वाड साझेदारी में रणनीतिक समन्वय को नई ऊंचाई',
            subtitle: 'मलक्का जलडमरूमध्य से लेकर अफ्रीकी तट तक स्वतंत्र एवं सुरक्षित नौवहन की गारंटी',
            excerpt: 'भारत ने एक बार फिर साबित किया है कि वह हिंद महासागर क्षेत्र में पहला सुरक्षा प्रदाता (First Responder) है। समुद्री डकैती रोधी अभियानों और मानवीय सहायता में नौसेना की मुस्तैदी को वैश्विक मान्यता मिल रही है।',
            content: `
              <p class="lead"><strong>नई दिल्ली:</strong> हिंद-प्रशांत क्षेत्र में नियम-आधारित अंतरराष्ट्रीय व्यवस्था सुनिश्चित करने के लिए भारत की कूटनीतिक और सामरिक सक्रियता अपने स्वर्णिम दौर में है। हाल ही में संपन्न वरिष्ठ सैन्य वार्ता में समुद्री डोमेन जागरूकता (MDA) को साझा करने पर ऐतिहासिक सहमति बनी है।</p>

              <h2>सागर (SAGAR) विजन और कूटनीतिक संतुलन</h2>
              <p>प्रधानमंत्री के <em>'सिक्योरिटी एंड ग्रोथ फॉर ऑल इन द रीजन' (SAGAR)</em> दृष्टिकोण के तहत भारत ने मित्र देशों को गश्ती नौकाओं, रडार नेटवर्क और क्षमता निर्माण में अभूतपूर्व सहयोग प्रदान किया है। समुद्री व्यापार मार्गों की सुरक्षा केवल क्षेत्रीय मुद्दा नहीं, बल्कि वैश्विक ऊर्जा आपूर्ति की जीवनरेखा है।</p>
            `,
            metaTitle: 'हिंद-प्रशांत में भारत की समुद्री रणनीति और क्वाड समन्वय | राष्ट्र मंथन',
            metaDescription: 'हिंद महासागर और हिंद-प्रशांत क्षेत्र में भारतीय नौसेना की रणनीतिक भूमिका और कूटनीतिक पहलों पर शशांक शेखर त्रिपाठी का विशेष संपादकीय।',
            isComplete: true,
          },
          en: {
            title: 'Indo-Pacific Strategic Architecture: India’s Centrality in Maritime Domain Security',
            subtitle: 'Reinforcing rules-based maritime order and counter-piracy capabilities from Malacca to Mozambique',
            excerpt: 'India cements its credential as the Net Security Provider in the Indian Ocean Region through proactive interoperability, Quad coordination, and rapid disaster relief response.',
            content: `
              <p class="lead"><strong>New Delhi:</strong> Amid heightened contestation across international shipping lanes, India’s maritime doctrine has evolved with calibrated deterrence and cooperative security partnerships.</p>

              <h2>The SAGAR Doctrine in Action</h2>
              <p>Under the institutional framework of 'Security and Growth for All in the Region' (SAGAR), New Delhi has integrated real-time maritime tracking systems with island nations spanning Seychelles, Mauritius, and Maldives, preserving navigational openness.</p>
            `,
            metaTitle: 'Indo-Pacific Maritime Architecture & Indian Navy Strategy | RastraManthan',
            metaDescription: 'Diplomatic and defense assessment of India naval presence and Quad strategic coordination in the Indian Ocean Region.',
            isComplete: true,
          },
        },
      },
      {
        slug: 'editorial-democratic-values-responsible-journalism',
        category: catMap['opinion'],
        author: authorEditorial._id,
        status: 'PUBLISHED',
        primaryLanguage: 'both',
        isLeadStory: false,
        isBreaking: false,
        isTrending: false,
        isEditorPick: true,
        viewsCount: 6890,
        readTimeMinutes: 4,
        publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000), // 18 hours ago
        featuredImage: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1200&q=80',
        imageCaption: {
          hi: 'संपादकीय दृष्टि: लोकतांत्रिक चेतना और स्वतंत्र पत्रकारिता की अटूट प्रतिबद्धता।',
          en: 'Editorial viewpoint: The indispensable role of factual media in democratic governance.',
        },
        imageCredit: {
          hi: 'राष्ट्र मंथन आर्काइव',
          en: 'RastraManthan Archive',
        },
        location: { hi: 'नई दिल्ली', en: 'New Delhi' },
        tags: ['Editorial', 'Journalism', 'Democracy', 'FreeSpeech', 'MediaEthics'],
        translations: {
          hi: {
            title: 'संपादकीय: शोर और सनसनी के दौर में तथ्य-आधारित पत्रकारिता ही लोकतंत्र की सच्ची रक्षक',
            subtitle: 'डिजिटल युग में जनविश्वास की पुनर्स्थापना और राष्ट्रहित में निष्पक्ष विमर्श का संकल्प',
            excerpt: 'जब सूचना का अतिरेक सत्य को धुंधला करने लगे, तब पत्रकारिता का कर्तव्य केवल खबर देना नहीं, बल्कि सही परिप्रेक्ष्य स्थापित करना बन जाता है। राष्ट्र मंथन का यह संपादकीय संकल्प है।',
            content: `
              <p class="lead"><strong>संपादकीय:</strong> आज जब सोशल मीडिया एल्गोरिदम विभाजनकारी शोर को बढ़ावा दे रहे हैं, तब एक निष्पक्ष, गंभीर और दायित्वपूर्ण समाचार संस्थान की आवश्यकता पहले से कहीं अधिक महसूस की जा रही है। पत्रकारिता का मूल मंत्र सत्ता से सच बोलना और जनता को निष्पक्ष तथ्य उपलब्ध कराना है।</p>

              <h2>खबर और विचार का स्पष्ट भेद</h2>
              <p>आधुनिक मीडिया में सबसे बड़ा संकट यह है कि रिपोर्टिंग और राय के बीच की सीमा रेखाएं समाप्त कर दी गई हैं। राष्ट्र मंथन में हमारा यह स्पष्ट सिद्धांत है कि तथ्यों के साथ कोई समझौता नहीं हो सकता। विचार विविध हो सकते हैं, किंतु तथ्य अटल हैं।</p>

              <blockquote>"पत्रकारिता जब तक विवेकशील और निर्भीक है, तभी तक गणतंत्र जीवंत और सशक्त है।"</blockquote>

              <p>हम अपने पाठकों को विश्वास दिलाते हैं कि राष्ट्र मंथन न किसी पूर्वाग्रह का बंधक बनेगा, न किसी दवाब में झुकेगा। हमारी निष्ठा केवल और केवल भारत की जनता और संविधान के प्रति है।</p>
            `,
            metaTitle: 'संपादकीय: निष्पक्ष पत्रकारिता और लोकतांत्रिक मूल्य | राष्ट्र मंथन',
            metaDescription: 'राष्ट्र मंथन संपादकीय मंडल का आलेख: डिजिटल युग में विश्वसनीयता, तथ्यपरक पत्रकारिता और लोकतांत्रिक मूल्यों की रक्षा का संकल्प।',
            isComplete: true,
          },
          en: {
            title: 'Editorial: Restoring Public Trust in an Era of Sensationalized Media Fractures',
            subtitle: 'The imperative for disciplined, verifiable reporting over algorithmic polarization',
            excerpt: 'In an information ecosystem saturated with speculative outrage, principled journalism must anchor itself in unyielding factual integrity. This is RastraManthan’s guiding charter.',
            content: `
              <p class="lead"><strong>Editorial:</strong> As digital feeds weaponize instant gratification and partisan hyperbole, the democratic compact demands editorial rigor that refuses to compromise on verified truth.</p>

              <h2>Demarcating News From Commentary</h2>
              <p>The cardinal vulnerability of contemporary discourse is the deliberate blurring of investigative reporting and editorial speculation. At RastraManthan, facts are inviolable; viewpoints remain pluralistic, rigorous, and accountable to public scrutiny.</p>

              <p>Our commitment remains anchored to constitutional governance, institutional accountability, and fearless truth-telling.</p>
            `,
            metaTitle: 'Editorial: Truth, Accountability and Democratic Journalism | RastraManthan',
            metaDescription: 'Institutional statement from RastraManthan Editorial Board on media ethics, factual reporting, and defending constitutional public discourse.',
            isComplete: true,
          },
        },
      },
      {
        slug: 'national-education-policy-vocational-skills-transformation',
        category: catMap['education'],
        author: authorPriya._id,
        status: 'PUBLISHED',
        primaryLanguage: 'both',
        isLeadStory: false,
        isBreaking: false,
        isTrending: false,
        isEditorPick: false,
        viewsCount: 4200,
        readTimeMinutes: 3,
        publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        featuredImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
        imageCaption: {
          hi: 'कौशल विकास और व्यावहारिक शिक्षा से सशक्त होती युवा पीढ़ी।',
          en: 'Youth empowerment through vocational integration and experiential academic curricula.',
        },
        imageCredit: {
          hi: 'राष्ट्र मंथन',
          en: 'RastraManthan',
        },
        location: { hi: 'नई दिल्ली', en: 'New Delhi' },
        tags: ['Education', 'NEP2020', 'SkillIndia', 'Youth', 'Employment'],
        translations: {
          hi: {
            title: 'राष्ट्रीय शिक्षा नीति 2020: स्कूली स्तर से व्यावसायिक कौशल जोड़ने से 2 करोड़ छात्रों को मिला व्यावहारिक अनुभव',
            subtitle: 'मातृभाषा में तकनीकी शिक्षा को बढ़ावा देने से ग्रामीण प्रतिभाओं को मिला खुला मंच',
            excerpt: 'भारतीय शिक्षा प्रणाली अब रट्टा मारने की परिपाटी से निकलकर प्रयोग और नवाचार की दिशा में कदम बढ़ा चुकी है। क्रेडिट बैंक और बहु-प्रवेश प्रणाली से उच्च शिक्षा में क्रांतिकारी सुधार।',
            content: `
              <p class="lead"><strong>नई दिल्ली:</strong> राष्ट्रीय शिक्षा नीति (NEP 2020) के क्रियान्वयन के चौथे वर्ष में केंद्रीय शिक्षा मंत्रालय की समीक्षा रिपोर्ट ने उत्साहवर्धक परिणाम दर्शाए हैं। माध्यमिक स्तर से कोडिंग, इलेक्ट्रॉनिक्स और पारंपरिक शिल्पकला जैसे 10-दिवसीय बैगलेस इंटर्नशिप कार्यक्रमों ने विद्यार्थियों के दृष्टिकोण को विस्तृत किया है।</p>
            `,
            metaTitle: 'राष्ट्रीय शिक्षा नीति: कौशल विकास और उच्च शिक्षा में सुधार | राष्ट्र मंथन',
            metaDescription: 'एनईपी 2020 के प्रभाव, मातृभाषा में तकनीकी शिक्षा और युवाओं के कौशल विकास पर विस्तृत रिपोर्ट।',
            isComplete: true,
          },
          en: {
            title: 'National Education Policy: Vocational Skill Integration Reaches 20 Million Secondary Students',
            subtitle: 'Mother-tongue pedagogy in technical institutes broadens grassroots access',
            excerpt: 'The pedagogical shift from rote memorization towards experiential learning and Academic Bank of Credits transforms student mobility across Indian universities.',
            content: `
              <p class="lead"><strong>New Delhi:</strong> Review audits released by the Ministry of Education highlight substantial strides in experiential education, vocational modules, and digital classroom equity.</p>
            `,
            metaTitle: 'National Education Policy: Vocational Reform & Higher Ed Flexibility | RastraManthan',
            metaDescription: 'Comprehensive overview of NEP 2020 implementation milestones and vocational training across Indian secondary schools.',
            isComplete: true,
          },
        },
      },
      {
        slug: 'isro-gaganyaan-crewed-mission-orbital-module-test',
        category: catMap['technology'],
        author: authorShashank._id,
        status: 'PUBLISHED',
        primaryLanguage: 'both',
        isLeadStory: false,
        isBreaking: false,
        isTrending: true,
        isEditorPick: true,
        viewsCount: 11200,
        readTimeMinutes: 4,
        publishedAt: new Date(Date.now() - 28 * 60 * 60 * 1000), // 28 hours ago
        featuredImage: 'https://images.unsplash.com/photo-1517976487502-5f65355447b9?auto=format&fit=crop&w=1200&q=80',
        imageCaption: {
          hi: 'इसरो का मानव अंतरिक्ष उड़ान मिशन: गगनयान परीक्षण यान का सफल प्रक्षेप।',
          en: 'ISRO’s Human Spaceflight Program: Rigorous integration testing of Gaganyaan orbital module.',
        },
        imageCredit: {
          hi: 'इसरो / राष्ट्र मंथन',
          en: 'ISRO / RastraManthan',
        },
        location: { hi: 'बेंगलुरु', en: 'Bengaluru' },
        tags: ['ISRO', 'Space', 'Gaganyaan', 'Science', 'Technology'],
        translations: {
          hi: {
            title: 'इसरो का गगनयान मिशन: क्रू मॉड्यूल के जीवन रक्षक परीक्षण सफल, भारतीय अंतरिक्ष यात्रियों की ऐतिहासिक उड़ान की तैयारी',
            subtitle: 'सतीश धवन अंतरिक्ष केंद्र से क्रू एस्केप सिस्टम का सटीक प्रदर्शन',
            excerpt: 'भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) ने गगनयान परियोजना के तहत मानवरहित परीक्षणों में अभूतपूर्व सफलता अर्जित की है। अंतरिक्ष यात्रियों की सुरक्षा प्रणाली ने सभी मानकों को पार कर लिया है।',
            content: `
              <p class="lead"><strong>बेंगलुरु:</strong> भारत के पहले मानवयुक्त अंतरिक्ष मिशन <strong>'गगनयान'</strong> की उल्टी गिनती निर्णायक मोड़ पर पहुंच चुकी है। इसरो वैज्ञानिकों ने श्रीहरिकोटा में जटिल पैड एबॉर्ट और इन-फ्लाइट एबॉर्ट परीक्षणों को सफलतापूर्वक पूर्ण कर लिया है।</p>
              <p>चारों भारतीय वायुसेना के फाइटर टेस्ट पायलट्स—जो इस ऐतिहासिक अभियान के लिए चुने गए हैं—ने रूस और भारत में कठोर शारीरिक एवं सिम्युलेटर प्रशिक्षण पूर्ण कर लिया है। भारत सोवियत संघ, अमेरिका और चीन के बाद स्वदेशी तकनीक से मानव को अंतरिक्ष में भेजने वाला विश्व का चौथा देश बनने की दहलीज पर खड़ा है।</p>
            `,
            metaTitle: 'इसरो गगनयान मिशन: क्रू मॉड्यूल परीक्षण और अंतरिक्ष उड़ान की तैयारी | राष्ट्र मंथन',
            metaDescription: 'इसरो के गगनयान मिशन की नवीनतम प्रगति और भारतीय अंतरिक्ष यात्रियों के प्रशिक्षण पर शशांक शेखर त्रिपाठी की विशेष वैज्ञानिक समीक्षा।',
            isComplete: true,
          },
          en: {
            title: 'ISRO’s Gaganyaan Milestone: Orbital Module Life-Support Trials Validate Astronaut Safety Grids',
            subtitle: 'Pinpoint execution of high-altitude crew escape maneuvers at Sriharikota',
            excerpt: 'India inches closer to joining an elite pantheon of nations capable of sovereign human spaceflight as critical environmental and abort systems pass rigorous benchmarks.',
            content: `
              <p class="lead"><strong>Bengaluru:</strong> The Indian Space Research Organisation (ISRO) has marked an immaculate technological trial for the prestigious <strong>Gaganyaan</strong> human spaceflight program.</p>
              <p>With high-altitude atmospheric abort simulations executed to millisecond precision, the agency has demonstrated crew retrieval protocols across offshore Bay of Bengal recovery grids.</p>
            `,
            metaTitle: 'ISRO Gaganyaan Crewed Mission: Orbital Module Testing & Flight Plan | RastraManthan',
            metaDescription: 'In-depth aerospace reporting on India human spaceflight project, Gaganyaan crew module tests, and mission timeline.',
            isComplete: true,
          },
        },
      },
    ];

    const createdArticles = await Article.insertMany(articlesData);
    console.log(`[Seed] Created ${createdArticles.length} detailed bilingual articles.`);

    // 6. Breaking News Ticker Items
    const breakingNewsData = [
      {
        title: {
          hi: 'संसद में भारत के सेमीकंडक्टर फैब मिशन पर विशेष चर्चा; सरकार ने स्वदेशी चिप उत्पादन के लिए नए प्रोत्साहन पैकेज की घोषणा की।',
          en: 'Parliament holds special debate on Semiconductor Mission; Government unveils enhanced fiscal incentives for domestic fabrication.',
        },
        destinationArticle: createdArticles[0]._id,
        linkUrl: `/news/${createdArticles[0].slug}`,
        priority: 10,
        isActive: true,
        startsAt: new Date(Date.now() - 3600000),
      },
      {
        title: {
          hi: 'उत्तर प्रदेश गंगा एक्सप्रेसवे का निर्माण रिकॉर्ड समय में पूरा; मेरठ से प्रयागराज 7 घंटे में पहुंचने का सपना साकार।',
          en: 'Uttar Pradesh Ganga Expressway construction achieves final milestone, shrinking travel time between Meerut and Prayagraj.',
        },
        destinationArticle: createdArticles[1]._id,
        linkUrl: `/news/${createdArticles[1].slug}`,
        priority: 8,
        isActive: true,
        startsAt: new Date(Date.now() - 7200000),
      },
      {
        title: {
          hi: 'आरबीआई ने रेपो रेट में कोई बदलाव नहीं किया; भारतीय अर्थव्यवस्था की वृद्धि दर 7.2% रहने का मजबूत अनुमान।',
          en: 'RBI maintains status quo on key policy rates, projects GDP growth to remain resilient at 7.2%.',
        },
        destinationArticle: createdArticles[2]._id,
        linkUrl: `/news/${createdArticles[2].slug}`,
        priority: 6,
        isActive: true,
        startsAt: new Date(Date.now() - 10800000),
      },
    ];

    await BreakingNews.insertMany(breakingNewsData);
    console.log('[Seed] Breaking news ticker items created.');

    // 7. RastraManthan TV Videos (Curated Real / Placeholder Broadcasts)
    const videosData = [
      {
        title: {
          hi: 'राष्ट्र मंथन प्राइम बुलेटिन: भारत की सेमीकंडक्टर क्रांति और वैश्विक महाशक्तियों की कूटनीति पर विशेष विश्लेषण',
          en: 'RastraManthan Prime Bulletin: Inside India’s Semiconductor Revolution and Global Chip Geopolitics',
        },
        description: {
          hi: 'प्रधान संपादक शशांक शेखर त्रिपाठी के साथ देखिए राष्ट्र मंथन का विशेष प्राइम टाइम विश्लेषण।',
          en: 'Special prime-time analytical broadcast hosted by Editor-in-Chief Shashank S. Tripathi.',
        },
        youtubeId: 'dQw4w9WgXcQ', // Standard embeddable safe YouTube ID
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        thumbnail: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
        duration: '24:15',
        playlist: 'Prime Bulletin',
        isFeatured: true,
        publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      },
      {
        title: {
          hi: 'ग्राउंड रिपोर्ट लखनऊ: गंगा एक्सप्रेसवे और डिफेंस कॉरिडोर से कैसे बदल रहा है उत्तर प्रदेश का ग्रामीण ढांचा?',
          en: 'Ground Report Lucknow: How Expressways and Defense Corridors are Reshaping Rural Uttar Pradesh',
        },
        description: {
          hi: 'अविनाश वाजपेयी की ग्राउंड जीरो से एक्सक्लूसिव रिपोर्ट। किसानों और उद्यमियों से सीधी बातचीत।',
          en: 'Avinash Vajpayee reports from ground zero, interviewing local agro-industrialists and engineers.',
        },
        youtubeId: 'L_LUpnjgPso',
        youtubeUrl: 'https://www.youtube.com/watch?v=L_LUpnjgPso',
        thumbnail: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=800&q=80',
        duration: '18:30',
        playlist: 'Ground Dispatches',
        isFeatured: false,
        publishedAt: new Date(Date.now() - 36 * 60 * 60 * 1000),
      },
      {
        title: {
          hi: 'अर्थव्यवस्था का मंथन: क्या भारत 2027 तक विश्व की तीसरी सबसे बड़ी अर्थव्यवस्था बन जाएगा?',
          en: 'Economic Briefing: Analyzing India’s Trajectory Toward Becoming the Third Largest Global Economy by 2027',
        },
        description: {
          hi: 'प्रिया रघुवंशी के साथ आरबीआई के पूर्व अधिकारियों और अर्थशास्त्रियों की गहन परिचर्चा।',
          en: 'Panel discussion featuring leading economists on fiscal reforms and consumer markets.',
        },
        youtubeId: 'kJQP7kiw5Fk',
        youtubeUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
        thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80',
        duration: '31:40',
        playlist: 'Economy Debates',
        isFeatured: false,
        publishedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
      },
      {
        title: {
          hi: 'गगनयान से अंतरिक्ष में तिरंगा: इसरो के वैज्ञानिकों ने कैसे तैयार की भारत की पहली मानवयुक्त उड़ान?',
          en: 'Gaganyaan Mission: Inside ISRO’s High-Stakes Preparations for India’s First Crewed Space Mission',
        },
        description: {
          hi: 'श्रीहरिकोटा और बेंगलुरु से विशेष रिपोर्ट। देखिए क्रू मॉड्यूल के अंदर की तकनीकी विशेषताएं।',
          en: 'Special documentary looking inside ISRO’s crew module integration facilities.',
        },
        youtubeId: 'fJ9rUzIMcZQ',
        youtubeUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
        thumbnail: 'https://images.unsplash.com/photo-1517976487502-5f65355447b9?auto=format&fit=crop&w=800&q=80',
        duration: '15:20',
        playlist: 'Science & Defense',
        isFeatured: false,
        publishedAt: new Date(Date.now() - 60 * 60 * 60 * 1000),
      },
    ];

    await Video.insertMany(videosData);
    console.log('[Seed] RastraManthan TV videos created.');

    // 8. Editorial Advertisements (Standard IAB Placements)
    const advertisementsData = [
      {
        title: 'राष्ट्रीय डिजिटल साक्षरता मिशन / National Digital Literacy',
        placement: 'header_top',
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&h=120&q=80',
        destinationUrl: 'https://digitalindia.gov.in',
        sponsorName: 'सार्वजनिक सूचना / Public Information Initiative',
        displayOrder: 1,
        isActive: true,
      },
      {
        title: 'मेक इन इंडिया इलेक्ट्रॉनिक्स शिखर सम्मेलन 2026',
        placement: 'home_banner',
        imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&h=200&q=80',
        destinationUrl: 'https://makeinindia.com',
        sponsorName: 'इलेक्ट्रॉनिक्स एवं आईटी मंत्रालय',
        displayOrder: 1,
        isActive: true,
      },
      {
        title: 'उत्तर प्रदेश पर्यटन: विरासत और आधुनिकता का संगम',
        placement: 'sidebar',
        imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&h=600&q=80',
        destinationUrl: 'https://uptourism.gov.in',
        sponsorName: 'यूपी टूरिज्म',
        displayOrder: 1,
        isActive: true,
      },
      {
        title: 'सतत ऊर्जा और सौर ऊर्जा मिशन / National Solar Mission',
        placement: 'in_article',
        imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&h=250&q=80',
        destinationUrl: 'https://mnre.gov.in',
        sponsorName: 'नवीकरणीय ऊर्जा विकास',
        displayOrder: 1,
        isActive: true,
      },
    ];

    await Advertisement.insertMany(advertisementsData);
    console.log('[Seed] Advertisements created.');

    console.log('===============================================================');
    console.log('  RASTRAMANTHAN DATABASE SEEDED SUCCESSFULLY!');
    console.log('  Admin Login Credentials:');
    console.log('    Super Admin: admin@rastramanthan.com / Admin@12345');
    console.log('    Editor:      editor@rastramanthan.com / Editor@12345');
    console.log('    Reporter:    reporter@rastramanthan.com / Reporter@12345');
    console.log('===============================================================');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error] Failed to seed database:', error);
    process.exit(1);
  }
};

seedData();

