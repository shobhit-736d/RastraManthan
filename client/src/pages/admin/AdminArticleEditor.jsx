import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { articleService } from '../../services/articleService';
import { categoryService } from '../../services/categoryService';
import { adminService } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';
import TipTapEditor from '../../components/admin/TipTapEditor';
import MediaUploadModal from '../../components/admin/MediaUploadModal';
import { slugifyText, resolveMediaUrl } from '../../utils/helpers';
import {
  Save,
  CheckCircle,
  Eye,
  Languages,
  Calendar,
  Image,
  Upload,
  AlertCircle,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';

const AdminArticleEditor = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { user, hasRole } = useAuth();

  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [activeTab, setActiveTab] = useState('hi'); // 'hi' or 'en'
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Form State
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState('DRAFT');
  const [scheduledAt, setScheduledAt] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [imageCaptionHi, setImageCaptionHi] = useState('');
  const [imageCaptionEn, setImageCaptionEn] = useState('');
  const [imageCreditHi, setImageCreditHi] = useState('राष्ट्र मंथन');
  const [imageCreditEn, setImageCreditEn] = useState('RastraManthan');
  const [tagsInput, setTagsInput] = useState('');
  const [youtubeVideoId, setYoutubeVideoId] = useState('');

  // Flags
  const [isLeadStory, setIsLeadStory] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);
  const [isTrending, setIsTrending] = useState(false);
  const [isEditorPick, setIsEditorPick] = useState(false);
  const [isDemoContent, setIsDemoContent] = useState(false);
  const [primaryLanguage, setPrimaryLanguage] = useState('hi');

  // Correction Notice
  const [hasCorrection, setHasCorrection] = useState(false);
  const [correctionTextHi, setCorrectionTextHi] = useState('');
  const [correctionTextEn, setCorrectionTextEn] = useState('');

  // Translations State
  const [transHi, setTransHi] = useState({
    title: '',
    subtitle: '',
    excerpt: '',
    content: '',
    metaTitle: '',
    metaDescription: '',
    isComplete: false,
  });

  const [transEn, setTransEn] = useState({
    title: '',
    subtitle: '',
    excerpt: '',
    content: '',
    metaTitle: '',
    metaDescription: '',
    isComplete: false,
  });

  useEffect(() => {
    // Load categories and authors
    categoryService.getCategories().then((res) => {
      setCategories(res.categories || []);
      if (res.categories?.length > 0 && !category) {
        setCategory(res.categories[0]._id);
      }
    });

    adminService.getAuthors().then((res) => {
      const list = res.authors || [];
      setAuthors(list);
      if (list.length > 0 && !isEditMode) {
        const matched = list.find(
          (a) =>
            (user?.id && String(a.userRef) === String(user.id)) ||
            (user?._id && String(a.userRef) === String(user._id))
        );
        setAuthor(matched ? matched._id : list[0]._id);
      }
    });

    if (isEditMode) {
      articleService
        .getAdminArticles({ id }) // or get by id
        .then((res) => {
          const art = res.articles?.find((a) => a._id === id);
          if (art) {
            setSlug(art.slug || '');
            setCategory(art.category?._id || art.category || '');
            setAuthor(art.author?._id || art.author || '');
            setStatus(art.status || 'DRAFT');
            setFeaturedImage(art.featuredImage || '');
            setImageCaptionHi(art.imageCaption?.hi || '');
            setImageCaptionEn(art.imageCaption?.en || '');
            setImageCreditHi(art.imageCredit?.hi || 'राष्ट्र मंथन');
            setImageCreditEn(art.imageCredit?.en || 'RastraManthan');
            setTagsInput((art.tags || []).join(', '));
            setYoutubeVideoId(art.youtubeVideoId || '');
            setIsLeadStory(Boolean(art.isLeadStory));
            setIsBreaking(Boolean(art.isBreaking));
            setIsTrending(Boolean(art.isTrending));
            setIsEditorPick(Boolean(art.isEditorPick));
            setIsDemoContent(Boolean(art.isDemoContent));
            setPrimaryLanguage(art.primaryLanguage || 'hi');
            if (art.primaryLanguage === 'en' && !art.translations?.hi?.title) {
              setActiveTab('en');
            }

            if (art.correctionNotice?.hasCorrection) {
              setHasCorrection(true);
              setCorrectionTextHi(art.correctionNotice.text?.hi || '');
              setCorrectionTextEn(art.correctionNotice.text?.en || '');
            }

            if (art.scheduledAt) {
              setScheduledAt(new Date(art.scheduledAt).toISOString().slice(0, 16));
            }

            if (art.translations?.hi) {
              setTransHi({ ...art.translations.hi });
            }
            if (art.translations?.en) {
              setTransEn({ ...art.translations.en });
            }
          }
        })
        .finally(() => setLoading(false));
    }
  }, [id, isEditMode]);

  // Auto-generate slug from English title or transliteration
  const handleTitleChange = (val, langKey) => {
    if (langKey === 'en') {
      setTransEn((prev) => ({ ...prev, title: val }));
      if (!isEditMode && !slug) {
        setSlug(slugifyText(val));
      }
    } else {
      setTransHi((prev) => ({ ...prev, title: val }));
      if (!isEditMode && !slug && !transEn.title) {
        // Simple fallback slug
        setSlug('news-' + Date.now().toString().slice(-6));
      }
    }
  };

  const handleSave = async (targetStatus) => {
    setSaving(true);
    setFeedback(null);

    const finalStatus = targetStatus || status;

    // Parse tags
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      slug: slug.trim(),
      category,
      author,
      status: finalStatus,
      featuredImage,
      imageCaption: { hi: imageCaptionHi, en: imageCaptionEn },
      imageCredit: { hi: imageCreditHi, en: imageCreditEn },
      tags,
      isLeadStory,
      isBreaking,
      isTrending,
      isEditorPick,
      isDemoContent,
      primaryLanguage,
      youtubeVideoId: youtubeVideoId.trim(),
      scheduledAt: scheduledAt ? new Date(scheduledAt).toISOString() : null,
      correctionNotice: {
        hasCorrection,
        text: { hi: correctionTextHi, en: correctionTextEn },
      },
      translations: {
        hi: {
          ...transHi,
          isComplete: Boolean(transHi.title && transHi.content),
        },
        en: {
          ...transEn,
          isComplete: Boolean(transEn.title && transEn.content),
        },
      },
    };

    try {
      if (isEditMode) {
        await articleService.updateArticle(id, payload);
        setFeedback({ type: 'success', text: 'Article updated successfully!' });
      } else {
        const res = await articleService.createArticle(payload);
        setFeedback({ type: 'success', text: 'Article created successfully!' });
        setTimeout(() => navigate('/admin/articles'), 1000);
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || err.message || 'Failed to save article.',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
          Loading Article Editor...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header bar with Save / Publish Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/articles')}
            className="p-1.5 rounded hover:bg-white text-rm-muted hover:text-rm-ink"
            title="Back to Articles"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-serif font-black text-rm-ink">
                {isEditMode ? 'Edit News Article' : 'Create News Article'}
              </h1>
              {isDemoContent && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold uppercase">
                  <Sparkles size={11} />
                  Sample Content
                </span>
              )}
            </div>
            <p className="text-xs text-rm-muted mt-0.5">
              Bilingual Editorial Workflow (Hindi & English)
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('DRAFT')}
            className="px-4 py-2 border border-rm-border rounded bg-white hover:bg-rm-bg text-xs font-bold text-rm-ink transition-colors"
          >
            Save Draft
          </button>

          {hasRole('SUPER_ADMIN', 'EDITOR') ? (
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('PUBLISHED')}
              className="px-5 py-2 bg-rm-red hover:bg-rm-red-dark text-white rounded text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5"
            >
              <CheckCircle size={14} />
              <span>{saving ? 'Publishing...' : 'Publish Immediately'}</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('PENDING_REVIEW')}
              className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded text-xs font-bold transition-colors shadow-sm"
            >
              Submit for Review
            </button>
          )}
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Main Grid: Left Editor & Tabs, Right Metadata & Publishing Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (8 cols): Bilingual Content Tabs */}
        <div className="lg:col-span-8 space-y-4">
          {/* Tab Selector: Hindi vs English */}
          <div className="flex items-center justify-between bg-white border border-rm-border rounded-t p-1">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('hi')}
                className={`px-4 py-2 rounded text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'hi'
                    ? 'bg-rm-red text-white shadow-sm'
                    : 'text-rm-muted hover:text-rm-ink'
                }`}
              >
                <span>हिन्दी (Hindi Content)</span>
                {transHi.title && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('en')}
                className={`px-4 py-2 rounded text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'en'
                    ? 'bg-rm-red text-white shadow-sm'
                    : 'text-rm-muted hover:text-rm-ink'
                }`}
              >
                <span>English (English Content)</span>
                {transEn.title && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
              </button>
            </div>

            <span className="text-[11px] text-rm-muted pr-2">
              {activeTab === 'hi' ? 'मुख्य हिन्दी संस्करण' : 'Secondary English Edition'}
            </span>
          </div>

          {/* Hindi Tab Body */}
          {activeTab === 'hi' && (
            <div className="bg-white border border-rm-border rounded-b p-5 space-y-4 shadow-sm">
              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1 font-serif">
                  मुख्य शीर्षक (Main Headline - Hindi) *
                </label>
                <input
                  type="text"
                  value={transHi.title}
                  onChange={(e) => handleTitleChange(e.target.value, 'hi')}
                  placeholder="उदा. सेमीकंडक्टर मिशन में भारत की लंबी छलांग..."
                  className="w-full p-2.5 text-sm font-serif font-bold border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1 font-serif">
                  उप-शीर्षक (Subheadline / Standfirst - Hindi)
                </label>
                <input
                  type="text"
                  value={transHi.subtitle}
                  onChange={(e) => setTransHi({ ...transHi, subtitle: e.target.value })}
                  placeholder="उदा. नीतिगत समीक्षा में आत्मनिर्भर भारत के इलेक्ट्रॉनिक्स तंत्र को मिली गति..."
                  className="w-full p-2 text-xs border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1">
                  संक्षिप्त सारांश (Excerpt - Hindi)
                </label>
                <textarea
                  rows="2"
                  value={transHi.excerpt}
                  onChange={(e) => setTransHi({ ...transHi, excerpt: e.target.value })}
                  placeholder="होमपेज और सोशल शेयरिंग के लिए 2 वाक्यों का संक्षिप्त विवरण..."
                  className="w-full p-2 text-xs border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
                ></textarea>
              </div>

              {/* TipTap Rich Text Editor */}
              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1">
                  विस्तृत आलेख सामग्री (Article Content - Hindi) *
                </label>
                <TipTapEditor
                  content={transHi.content}
                  onChange={(html) => setTransHi({ ...transHi, content: html })}
                  placeholder="यहाँ पूरी रिपोर्ट और विस्तृत संपादकीय आलेख लिखें..."
                />
              </div>

              {/* SEO Hindi */}
              <div className="pt-4 border-t border-rm-border">
                <span className="text-xs font-bold uppercase tracking-wider text-rm-muted block mb-2">
                  SEO मेटाडाटा (Hindi Search Optimization)
                </span>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <input
                    type="text"
                    value={transHi.metaTitle}
                    onChange={(e) => setTransHi({ ...transHi, metaTitle: e.target.value })}
                    placeholder="SEO Title (यदि खाली है तो मुख्य शीर्षक प्रयुक्त होगा)"
                    className="w-full p-2 border border-rm-border rounded"
                  />
                  <textarea
                    rows="2"
                    value={transHi.metaDescription}
                    onChange={(e) => setTransHi({ ...transHi, metaDescription: e.target.value })}
                    placeholder="SEO Meta Description (160 अक्षरों के भीतर)"
                    className="w-full p-2 border border-rm-border rounded"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* English Tab Body */}
          {activeTab === 'en' && (
            <div className="bg-white border border-rm-border rounded-b p-5 space-y-4 shadow-sm">
              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1 font-serif">
                  Headline (English)
                </label>
                <input
                  type="text"
                  value={transEn.title}
                  onChange={(e) => handleTitleChange(e.target.value, 'en')}
                  placeholder="e.g. India’s Silicon Leap: Semiconductor Fabrication Clusters Reshape..."
                  className="w-full p-2.5 text-sm font-serif font-bold border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1 font-serif">
                  Subheadline / Standfirst (English)
                </label>
                <input
                  type="text"
                  value={transEn.subtitle}
                  onChange={(e) => setTransEn({ ...transEn, subtitle: e.target.value })}
                  placeholder="e.g. Policy review presented in Parliament underscores strategic manufacturing shift..."
                  className="w-full p-2 text-xs border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1">
                  Excerpt (English)
                </label>
                <textarea
                  rows="2"
                  value={transEn.excerpt}
                  onChange={(e) => setTransEn({ ...transEn, excerpt: e.target.value })}
                  placeholder="2-sentence concise summary for homepage feeds and social previews..."
                  className="w-full p-2 text-xs border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
                ></textarea>
              </div>

              {/* TipTap Rich Text Editor */}
              <div>
                <label className="block text-xs font-bold text-rm-ink mb-1">
                  Article Content (English)
                </label>
                <TipTapEditor
                  content={transEn.content}
                  onChange={(html) => setTransEn({ ...transEn, content: html })}
                  placeholder="Write the comprehensive English news dispatch here..."
                />
              </div>

              {/* SEO English */}
              <div className="pt-4 border-t border-rm-border">
                <span className="text-xs font-bold uppercase tracking-wider text-rm-muted block mb-2">
                  SEO Metadata (English)
                </span>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <input
                    type="text"
                    value={transEn.metaTitle}
                    onChange={(e) => setTransEn({ ...transEn, metaTitle: e.target.value })}
                    placeholder="SEO Title Tag"
                    className="w-full p-2 border border-rm-border rounded"
                  />
                  <textarea
                    rows="2"
                    value={transEn.metaDescription}
                    onChange={(e) => setTransEn({ ...transEn, metaDescription: e.target.value })}
                    placeholder="SEO Meta Description (under 160 characters)"
                    className="w-full p-2 border border-rm-border rounded"
                  ></textarea>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column (4 cols): Categorization, Media, Publishing Status, SEO */}
        <div className="lg:col-span-4 space-y-4">
          {/* 1. Publishing Status & Schedule */}
          <div className="bg-white border border-rm-border p-4 rounded shadow-sm text-xs space-y-3">
            <h3 className="font-serif font-bold text-sm text-rm-ink pb-2 border-b border-rm-border">
              Publishing Workflow
            </h3>

            <div>
              <label className="block font-semibold mb-1">Editorial Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-2 border border-rm-border rounded bg-white"
              >
                <option value="DRAFT">DRAFT (कार्य प्रगति पर)</option>
                <option value="PENDING_REVIEW">PENDING REVIEW (संपादकीय समीक्षा)</option>
                {hasRole('SUPER_ADMIN', 'EDITOR') && (
                  <>
                    <option value="PUBLISHED">PUBLISHED (तुरंत प्रकाशित)</option>
                    <option value="SCHEDULED">SCHEDULED (निर्धारित समय पर)</option>
                    <option value="ARCHIVED">ARCHIVED (आर्काइव)</option>
                  </>
                )}
              </select>
            </div>

            {status === 'SCHEDULED' && (
              <div>
                <label className="block font-semibold mb-1">Schedule Publish Date & Time</label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="w-full p-2 border border-rm-border rounded bg-white"
                />
              </div>
            )}

            <div>
              <label className="block font-semibold mb-1">Permanent URL Slug *</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(slugifyText(e.target.value))}
                placeholder="semiconductor-mission-india"
                required
                className="w-full p-2 font-mono text-[11px] border border-rm-border rounded"
              />
              <span className="text-[10px] text-rm-muted mt-0.5 block">
                Live URL: /news/{slug || 'example-slug'}
              </span>
            </div>
          </div>

          {/* 2. Categorization & Byline */}
          <div className="bg-white border border-rm-border p-4 rounded shadow-sm text-xs space-y-3">
            <h3 className="font-serif font-bold text-sm text-rm-ink pb-2 border-b border-rm-border">
              Taxonomy & Byline
            </h3>

            <div>
              <label className="block font-semibold mb-1">Section / Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full p-2 border border-rm-border rounded bg-white"
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name.en} / {c.name.hi}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Reporter / Editorial Byline *</label>
              <select
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
                className="w-full p-2 border border-rm-border rounded bg-white"
              >
                {authors.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.name.en} ({a.designation.en})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Tags (Comma-separated)</label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Semiconductor, Technology, India, Economy"
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Embedded YouTube Video ID</label>
              <input
                type="text"
                value={youtubeVideoId}
                onChange={(e) => setYoutubeVideoId(e.target.value)}
                placeholder="e.g. dQw4w9WgXcQ"
                className="w-full p-2 font-mono border border-rm-border rounded"
              />
            </div>
          </div>

          {/* 3. Featured Image */}
          <div className="bg-white border border-rm-border p-4 rounded shadow-sm text-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-rm-border">
              <h3 className="font-serif font-bold text-sm text-rm-ink">
                Featured Photography
              </h3>
              <button
                type="button"
                onClick={() => setMediaModalOpen(true)}
                className="text-xs font-bold text-rm-red hover:underline flex items-center gap-1"
              >
                <Upload size={12} />
                <span>Upload</span>
              </button>
            </div>

            {featuredImage && (
              <div className="relative aspect-video rounded overflow-hidden border border-rm-border">
                <img src={resolveMediaUrl(featuredImage)} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setFeaturedImage('')}
                  className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 hover:bg-black text-[10px]"
                >
                  ✕
                </button>
              </div>
            )}

            <div>
              <label className="block font-semibold mb-1">Image URL</label>
              <input
                type="text"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold mb-1">Caption (Hindi)</label>
                <input
                  type="text"
                  value={imageCaptionHi}
                  onChange={(e) => setImageCaptionHi(e.target.value)}
                  placeholder="चित्र का विवरण"
                  className="w-full p-1.5 border border-rm-border rounded text-[11px]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1">Caption (English)</label>
                <input
                  type="text"
                  value={imageCaptionEn}
                  onChange={(e) => setImageCaptionEn(e.target.value)}
                  placeholder="Image caption"
                  className="w-full p-1.5 border border-rm-border rounded text-[11px]"
                />
              </div>
            </div>
          </div>

          {/* 4. Placement & Editorial Flags */}
          <div className="bg-white border border-rm-border p-4 rounded shadow-sm text-xs space-y-2">
            <h3 className="font-serif font-bold text-sm text-rm-ink pb-2 border-b border-rm-border">
              Display Placement Flags
            </h3>

            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={isLeadStory}
                onChange={(e) => setIsLeadStory(e.target.checked)}
                className="rounded text-rm-red"
              />
              <span className="font-bold text-rm-ink">Lead Story (होमपेज मुख्य खबर)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={isBreaking}
                onChange={(e) => setIsBreaking(e.target.checked)}
                className="rounded text-rm-red"
              />
              <span className="font-bold text-rm-red">Breaking News (ब्रेकिंग न्यूज़)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={isTrending}
                onChange={(e) => setIsTrending(e.target.checked)}
                className="rounded text-rm-red"
              />
              <span>Mark as Trending</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={isEditorPick}
                onChange={(e) => setIsEditorPick(e.target.checked)}
                className="rounded text-rm-red"
              />
              <span>Editor's Pick</span>
            </label>
          </div>

          {/* 5. Correction Notice Toggle */}
          <div className="bg-white border border-rm-border p-4 rounded shadow-sm text-xs space-y-2">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-rm-ink">
              <input
                type="checkbox"
                checked={hasCorrection}
                onChange={(e) => setHasCorrection(e.target.checked)}
                className="rounded text-amber-600"
              />
              <span>Add Editorial Correction Notice</span>
            </label>

            {hasCorrection && (
              <div className="space-y-2 pt-2">
                <div>
                  <label className="block text-[11px] font-semibold mb-1">Notice (Hindi)</label>
                  <textarea
                    rows="2"
                    value={correctionTextHi}
                    onChange={(e) => setCorrectionTextHi(e.target.value)}
                    placeholder="उदा. इस लेख के प्रारंभिक संस्करण में कंपनी के नाम को सुधारा गया है..."
                    className="w-full p-1.5 border border-rm-border rounded text-[11px]"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold mb-1">Notice (English)</label>
                  <textarea
                    rows="2"
                    value={correctionTextEn}
                    onChange={(e) => setCorrectionTextEn(e.target.value)}
                    placeholder="e.g. An earlier version of this report incorrectly stated..."
                    className="w-full p-1.5 border border-rm-border rounded text-[11px]"
                  ></textarea>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Media Upload Modal */}
      <MediaUploadModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(url) => {
          setFeaturedImage(url);
          setMediaModalOpen(false);
        }}
      />
    </div>
  );
};

export default AdminArticleEditor;

