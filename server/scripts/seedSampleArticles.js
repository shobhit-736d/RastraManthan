const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const mongoose = require('mongoose');
const sanitizeHtml = require('sanitize-html');
const connectDB = require('../config/db');
const { cloudinary, isConfigured: isCloudinaryConfigured } = require('../config/cloudinary');

const Category = require('../models/Category');
const Author = require('../models/Author');
const Article = require('../models/Article');
const Media = require('../models/Media');
const User = require('../models/User');
const Advertisement = require('../models/Advertisement');

const sampleArticlesData = require('./content/sampleArticlesData');
const { ensureLocalAssetFiles } = require('./lib/editorialIllustrations');
const { ARTICLE_PHOTOS, AD_PHOTOS, downloadPhotoToLocal } = require('./lib/realNewsPhotos');

const SANITIZE_OPTIONS = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'img', 'iframe', 'u', 's', 'span', 'figure', 'figcaption',
  ]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    img: ['src', 'alt', 'title', 'width', 'height', 'loading', 'class'],
    p: ['class'],
    h2: ['class', 'id'],
    h3: ['class', 'id'],
  },
};

const REQUIRED_CATEGORIES = [
  {
    name: { hi: 'राष्ट्रीय', en: 'National' },
    slug: 'national',
    description: {
      hi: 'देश भर की प्रमुख खबरें, केंद्रीय नीतियां, संसद और संवैधानिक संस्थाओं से जुड़े अपडेट्स।',
      en: 'Comprehensive national reporting, policy shifts, public infrastructure, and governance across India.',
    },
    displayOrder: 1,
    color: '#B82025',
  },
  {
    name: { hi: 'राजनीति', en: 'Politics' },
    slug: 'politics',
    description: {
      hi: 'भारतीय राजनीतिक दल, संसदीय प्रणाली, स्थानीय शासन और जनभागीदारी का विश्लेषण।',
      en: 'In-depth political analysis, parliamentary governance, local institutions, and civic participation.',
    },
    displayOrder: 2,
    color: '#8C1D40',
  },
  {
    name: { hi: 'उत्तर प्रदेश', en: 'Uttar Pradesh' },
    slug: 'uttar-pradesh',
    description: {
      hi: 'उत्तर प्रदेश की प्रशासनिक हलचल, विकास परियोजनाएं, सांस्कृतिक विरासत और जनसरोकार।',
      en: 'Special focus on governance, heritage, local enterprise, and community reporting across Uttar Pradesh.',
    },
    displayOrder: 3,
    color: '#D97706',
  },
  {
    name: { hi: 'अंतरराष्ट्रीय', en: 'International' },
    slug: 'international',
    description: {
      hi: 'विश्व राजनीति, कूटनीति, वैश्विक विज्ञान सहयोग और अंतरराष्ट्रीय मामले।',
      en: 'Global affairs, international relations, multilateral diplomacy, and science cooperation.',
    },
    displayOrder: 4,
    color: '#1E3A8A',
  },
  {
    name: { hi: 'अर्थव्यवस्था', en: 'Business & Economy' },
    slug: 'business',
    description: {
      hi: 'व्यापार, डिजिटल भुगतान, वित्तीय साक्षरता, लघु उद्यम और आर्थिक पहलू।',
      en: 'Macroeconomic indicators, small businesses, digital payments, financial literacy, and commerce.',
    },
    displayOrder: 5,
    color: '#065F46',
  },
  {
    name: { hi: 'प्रौद्योगिकी', en: 'Technology' },
    slug: 'technology',
    description: {
      hi: 'आर्टिफिशियल इंटेलिजेंस, डिजिटल इंडिया, साइबर सुरक्षा, ई-मोबिलिटी और तकनीकी इनोवेशन।',
      en: 'Artificial intelligence, cybersecurity, electric mobility, and technology breakthroughs.',
    },
    displayOrder: 6,
    color: '#4338CA',
  },
  {
    name: { hi: 'खेल', en: 'Sports' },
    slug: 'sports',
    description: {
      hi: 'क्रिकेट, जमीनी खेल संस्कृति, खेल बुनियादी ढांचा और भारतीय खिलाड़ियों की उपलब्धियां।',
      en: 'Cricket analytics, grassroots athletics, sports infrastructure, and emerging sporting talent.',
    },
    displayOrder: 8,
    color: '#047857',
  },
  {
    name: { hi: 'शिक्षा व करियर', en: 'Education' },
    slug: 'education',
    description: {
      hi: 'डिजिटल शिक्षा, विश्वविद्यालय, व्यावहारिक कौशल और युवा अवसर।',
      en: 'Digital classrooms, higher education, practical skills, and academic developments.',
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
      hi: 'निवारक स्वास्थ्य देखभाल, स्वस्थ जीवनशैली, चिकित्सा जागरूकता और पर्यावरण संतुलन।',
      en: 'Preventive healthcare, healthy lifestyle habits, public wellness, and climate resilience.',
    },
    displayOrder: 11,
    color: '#0D9488',
  },
];

function countWords(html = '') {
  return html.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
}

async function resolveRealPhotoUrl({
  mediaKey,
  title,
  sourceUrl,
  localPath,
  localUrl,
  folder,
  publicIdName,
  width = 1200,
  height = 675,
  uploaderId,
}) {
  const existingMedia = await Media.findOne({ title: mediaKey }).lean();
  if (existingMedia?.url && !existingMedia.url.endsWith('.svg')) {
    return existingMedia.url;
  }

  let downloaded = false;
  if (sourceUrl) {
    try {
      await downloadPhotoToLocal(sourceUrl, localPath);
      downloaded = true;
    } catch (dlErr) {
      console.warn(`[Seed Samples] Download warning for ${mediaKey}: ${dlErr.message}`);
    }
  }

  let finalUrl = downloaded ? localUrl : sourceUrl;
  let publicId = '';
  let storageType = 'local';

  if (isCloudinaryConfigured && downloaded && fs.existsSync(localPath)) {
    try {
      const uploadResult = await cloudinary.uploader.upload(localPath, {
        folder,
        public_id: publicIdName,
        overwrite: true,
        resource_type: 'image',
        transformation: [
          { width, height, crop: 'fill', gravity: 'auto', quality: 'auto:good', fetch_format: 'auto' },
        ],
      });
      finalUrl = uploadResult.secure_url;
      publicId = uploadResult.public_id;
      storageType = 'cloudinary';
    } catch (err) {
      console.warn(`[Seed Samples] Cloudinary upload fallback to local for ${mediaKey}: ${err.message}`);
    }
  }

  const sizeBytes = fs.existsSync(localPath) ? fs.statSync(localPath).size : 0;

  await Media.findOneAndUpdate(
    { title: mediaKey },
    {
      title: mediaKey,
      altText: title,
      caption: title,
      url: finalUrl,
      publicId,
      storageType,
      mimeType: 'image/jpeg',
      sizeBytes,
      width,
      height,
      ...(uploaderId ? { uploader: uploaderId } : {}),
    },
    { upsert: true, new: true }
  );

  return finalUrl;
}

async function seedSampleArticles() {
  const conn = await connectDB();
  if (!conn) {
    throw new Error('Could not establish MongoDB connection. Check MONGODB_URI.');
  }

  console.log('[Seed Samples] Connected to MongoDB. Preserving all existing records...');

  // 1. Ensure the 3 standard staff roles (SUPER_ADMIN, EDITOR, REPORTER) exist if missing
  const staffSpecs = [
    {
      name: 'शशांक शेखर त्रिपाठी / Shashank S. Tripathi',
      email: 'admin@rastramanthan.com',
      password: process.env.SEED_ADMIN_PASSWORD || 'Admin@12345',
      role: 'SUPER_ADMIN',
      designation: 'प्रधान संपादक / Editor-in-Chief',
      bio: 'Editorial administrator and Super Admin for RashtraManthan CMS.',
    },
    {
      name: 'प्रिया रघुवंशी / Priya Raghuvanshi',
      email: 'editor@rastramanthan.com',
      password: process.env.SEED_EDITOR_PASSWORD || 'Editor@12345',
      role: 'EDITOR',
      designation: 'कार्यकारी संपादक / Managing Editor',
      bio: 'Managing Editor overseeing editorial review, publishing, and sections.',
    },
    {
      name: 'अविनाश कुमार वाजपेयी / Avinash Vajpayee',
      email: 'reporter@rastramanthan.com',
      password: process.env.SEED_REPORTER_PASSWORD || 'Reporter@12345',
      role: 'REPORTER',
      designation: 'विशेष संवाददाता / Special Correspondent',
      bio: 'Field correspondent submitting drafts and reports for editorial review.',
    },
  ];

  const staffByRole = {};
  for (const spec of staffSpecs) {
    let existingUser = await User.findOne({ email: spec.email }).lean();
    if (!existingUser) {
      const created = await User.create({ ...spec, isActive: true });
      existingUser = created.toObject();
      console.log(`[Seed Samples] Created ${spec.role} account: ${spec.email}`);
    }
    staffByRole[spec.role] = existingUser;
  }
  const referenceUser = staffByRole.SUPER_ADMIN || staffByRole.EDITOR;

  // Ensure linked Author profiles exist for Editor and Reporter if missing
  if (staffByRole.EDITOR) {
    await Author.findOneAndUpdate(
      { slug: 'priya-raghuvanshi' },
      {
        $setOnInsert: {
          name: { hi: 'प्रिया रघुवंशी', en: 'Priya Raghuvanshi' },
          slug: 'priya-raghuvanshi',
          designation: { hi: 'कार्यकारी संपादक', en: 'Managing Editor' },
          email: 'priya@rastramanthan.com',
          isStaff: true,
          isActive: true,
          userRef: staffByRole.EDITOR._id,
        },
      },
      { upsert: true, new: true }
    );
  }
  if (staffByRole.REPORTER) {
    await Author.findOneAndUpdate(
      { slug: 'avinash-vajpayee' },
      {
        $setOnInsert: {
          name: { hi: 'अविनाश कुमार वाजपेयी', en: 'Avinash K. Vajpayee' },
          slug: 'avinash-vajpayee',
          designation: { hi: 'विशेष संवाददाता', en: 'Special Correspondent' },
          email: 'avinash@rastramanthan.com',
          isStaff: true,
          isActive: true,
          userRef: staffByRole.REPORTER._id,
        },
      },
      { upsert: true, new: true }
    );
  }

  // 2. Ensure all 10 required categories exist without overwriting existing ones
  const categoryMap = {};
  for (const cat of REQUIRED_CATEGORIES) {
    const doc = await Category.findOneAndUpdate(
      { slug: cat.slug },
      { $setOnInsert: { ...cat, isActive: true } },
      { upsert: true, new: true }
    );
    categoryMap[cat.slug] = doc._id;
  }
  console.log(`[Seed Samples] Verified ${Object.keys(categoryMap).length} categories.`);

  // 3. Prepare local fallback assets and author avatar
  const { avatarLocalPath, avatarLocalUrl } = ensureLocalAssetFiles(sampleArticlesData);

  // Download a real JPEG editorial fallback for client/public/images/editorial-fallback.jpg
  try {
    const fallbackDest = path.join(__dirname, '../../../client/public/images/editorial-fallback.jpg');
    await downloadPhotoToLocal(
      ARTICLE_PHOTOS['understanding-indian-parliamentary-system-governance'].url,
      fallbackDest
    );
  } catch (err) {
    console.warn('[Seed Samples] Could not cache fallback JPEG:', err.message);
  }

  let avatarUrl = avatarLocalUrl;
  const existingAuthor = await Author.findOne({ slug: 'rastramanthan-editorial-team' }).lean();
  if (!existingAuthor) {
    if (isCloudinaryConfigured && fs.existsSync(avatarLocalPath)) {
      try {
        const avRes = await cloudinary.uploader.upload(avatarLocalPath, {
          folder: 'rastramanthan/authors',
          public_id: 'rastramanthan-editorial-team',
          overwrite: false,
          resource_type: 'image',
        });
        avatarUrl = avRes.secure_url;
      } catch (e) {}
    }
  } else {
    avatarUrl = existingAuthor.avatar || avatarLocalUrl;
  }

  const editorialAuthor = await Author.findOneAndUpdate(
    { slug: 'rastramanthan-editorial-team' },
    {
      $setOnInsert: {
        name: {
          hi: 'राष्ट्रमंथन संपादकीय टीम',
          en: 'RashtraManthan Editorial Team',
        },
        slug: 'rastramanthan-editorial-team',
        designation: {
          hi: 'संपादकीय डेस्क',
          en: 'Editorial Desk',
        },
        bio: {
          hi: 'राष्ट्रमंथन संपादकीय टीम द्वारा नीति, समाज, विज्ञान, तकनीक, अर्थव्यवस्था और शिक्षा पर आधारित जानकारीपूर्ण एवं शैक्षिक आलेख।',
          en: 'Illustrative, educational, and public-interest reporting by the RashtraManthan Editorial Team.',
        },
        avatar: avatarUrl,
        email: 'editorial@rastramanthan.com',
        isStaff: true,
        isActive: true,
      },
    },
    { upsert: true, new: true }
  );
  console.log(`[Seed Samples] Author ready: ${editorialAuthor.name.en}`);

  // 4. Insert missing sample articles AND upgrade legacy SVG / missing bilingual translations
  let insertedCount = 0;
  let upgradedPhotoCount = 0;
  let backfilledTranslationsCount = 0;
  let skippedCount = 0;

  for (const item of sampleArticlesData) {
    const langKey = item.primaryLanguage === 'hi' ? 'hi' : 'en';
    const hiTrans = item.translations?.hi;
    const enTrans = item.translations?.en;
    const primaryTranslation = item.translations[langKey] || hiTrans || enTrans;

    const sanitizedHi = hiTrans?.content ? sanitizeHtml(hiTrans.content, SANITIZE_OPTIONS) : '';
    const sanitizedEn = enTrans?.content ? sanitizeHtml(enTrans.content, SANITIZE_OPTIONS) : '';

    const photoMeta = ARTICLE_PHOTOS[item.slug];
    const localPhotoPath = path.join(__dirname, '../../uploads/sample-articles', `${item.slug}.jpg`);
    const localPhotoUrl = `/uploads/sample-articles/${item.slug}.jpg`;

    const existing = await Article.findOne({ slug: item.slug }).lean();
    if (existing) {
      const updateSet = {};

      // Upgrade only if this is a demo article still pointing to a generated .svg graphic
      if (existing.isDemoContent && photoMeta && (!existing.featuredImage || existing.featuredImage.includes('.svg'))) {
        const realUrl = await resolveRealPhotoUrl({
          mediaKey: `photo-${item.slug}`,
          title: primaryTranslation.title,
          sourceUrl: photoMeta.url,
          localPath: localPhotoPath,
          localUrl: localPhotoUrl,
          folder: 'rastramanthan/sample-articles',
          publicIdName: `${item.slug}-photo`,
          width: 1200,
          height: 675,
          uploaderId: referenceUser?._id,
        });
        updateSet.featuredImage = realUrl;
        updateSet.imageCredit = {
          hi: photoMeta.creditHi,
          en: photoMeta.creditEn,
        };
        upgradedPhotoCount++;
      }

      // Backfill missing translation on demo articles without overwriting existing translations
      if (existing.isDemoContent) {
        if ((!existing.translations?.hi?.title || !existing.translations?.hi?.content) && hiTrans?.title) {
          updateSet['translations.hi'] = { ...hiTrans, content: sanitizedHi, isComplete: true };
        }
        if ((!existing.translations?.en?.title || !existing.translations?.en?.content) && enTrans?.title) {
          updateSet['translations.en'] = { ...enTrans, content: sanitizedEn, isComplete: true };
        }
        if (updateSet['translations.hi'] || updateSet['translations.en']) {
          backfilledTranslationsCount++;
        }
      }

      if (Object.keys(updateSet).length > 0) {
        await Article.updateOne({ _id: existing._id }, { $set: updateSet });
        console.log(`  [~] Updated demo article (${Object.keys(updateSet).join(', ')}): ${item.slug}`);
      } else {
        skippedCount++;
      }
      continue;
    }

    const words = countWords(sanitizedHi || sanitizedEn);
    const readTimeMinutes = Math.max(1, Math.ceil(words / 180));

    const featuredImage = await resolveRealPhotoUrl({
      mediaKey: `photo-${item.slug}`,
      title: primaryTranslation.title,
      sourceUrl: photoMeta?.url,
      localPath: localPhotoPath,
      localUrl: localPhotoUrl,
      folder: 'rastramanthan/sample-articles',
      publicIdName: `${item.slug}-photo`,
      width: 1200,
      height: 675,
      uploaderId: referenceUser?._id,
    });

    const translationsPayload = {
      hi: hiTrans?.title
        ? { ...hiTrans, content: sanitizedHi, isComplete: true }
        : { title: '', subtitle: '', excerpt: '', content: '', metaTitle: '', metaDescription: '', isComplete: false },
      en: enTrans?.title
        ? { ...enTrans, content: sanitizedEn, isComplete: true }
        : { title: '', subtitle: '', excerpt: '', content: '', metaTitle: '', metaDescription: '', isComplete: false },
    };

    const publishedAt = new Date(Date.now() - item.hoursAgo * 60 * 60 * 1000);

    await Article.create({
      slug: item.slug,
      category: categoryMap[item.categorySlug],
      author: editorialAuthor._id,
      status: 'PUBLISHED',
      primaryLanguage: item.primaryLanguage,
      translations: translationsPayload,
      featuredImage,
      imageCaption: item.imageCaption,
      imageCredit: {
        hi: photoMeta?.creditHi || 'राष्ट्रमंथन संपादकीय टीम',
        en: photoMeta?.creditEn || 'RashtraManthan Editorial Team',
      },
      tags: item.tags,
      isBreaking: Boolean(item.isBreaking),
      isLeadStory: Boolean(item.isLeadStory),
      isTrending: Boolean(item.isTrending),
      isEditorPick: Boolean(item.isEditorPick),
      isDemoContent: true,
      viewsCount: item.viewsCount || 0,
      readTimeMinutes,
      location: item.location,
      publishedAt,
      ...(referenceUser?._id ? { createdBy: referenceUser._id, updatedBy: referenceUser._id } : {}),
    });

    insertedCount++;
    console.log(`  [+] Inserted (${item.primaryLanguage.toUpperCase()} | ${item.categorySlug} | ${words}w): ${item.slug}`);
  }

  // 5. Ensure active advertisements exist per placement and have bilingual title/sponsor strings
  let adsInserted = 0;
  for (const adItem of AD_PHOTOS) {
    const existingAd = await Advertisement.findOne({ placement: adItem.placement, isActive: true }).lean();
    if (existingAd) {
      if (!existingAd.title?.includes(' / ')) {
        await Advertisement.updateOne(
          { _id: existingAd._id },
          { $set: { title: adItem.title, sponsorName: adItem.sponsorName } }
        );
      }
      continue;
    }

    const adLocalPath = path.join(__dirname, '../../uploads/ads', `${adItem.key}.jpg`);
    const adLocalUrl = `/uploads/ads/${adItem.key}.jpg`;
    const adImageUrl = await resolveRealPhotoUrl({
      mediaKey: `ad-${adItem.key}`,
      title: adItem.title,
      sourceUrl: adItem.url,
      localPath: adLocalPath,
      localUrl: adLocalUrl,
      folder: 'rastramanthan/ads',
      publicIdName: adItem.key,
      width: adItem.width,
      height: adItem.height,
      uploaderId: referenceUser?._id,
    });

    await Advertisement.create({
      title: adItem.title,
      placement: adItem.placement,
      imageUrl: adImageUrl,
      destinationUrl: adItem.destinationUrl,
      sponsorName: adItem.sponsorName,
      displayOrder: adItem.displayOrder,
      isActive: true,
      ...(referenceUser?._id ? { createdBy: referenceUser._id } : {}),
    });
    adsInserted++;
    console.log(`  [+] Seeded advertisement for placement: ${adItem.placement}`);
  }

  console.log(`\n[Seed Samples] Summary: ${insertedCount} articles inserted, ${upgradedPhotoCount} photos upgraded, ${backfilledTranslationsCount} translations backfilled, ${skippedCount} skipped, ${adsInserted} ads seeded.`);
  await mongoose.connection.close();
}

if (require.main === module) {
  seedSampleArticles()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[Seed Samples Error]', err);
      process.exit(1);
    });
}

module.exports = seedSampleArticles;
