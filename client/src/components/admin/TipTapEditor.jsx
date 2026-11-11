import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Youtube from '@tiptap/extension-youtube';
import Placeholder from '@tiptap/extension-placeholder';
import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Youtube as YoutubeIcon,
  Undo,
  Redo,
} from 'lucide-react';

const TipTapEditor = ({ content = '', onChange, placeholder = 'Write article content...' }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3],
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-rm-red underline',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'my-4 rounded max-w-full h-auto border border-rm-border',
        },
      }),
      Youtube.configure({
        width: 640,
        height: 360,
        HTMLAttributes: {
          class: 'my-4 aspect-video w-full rounded',
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL:', previousUrl);
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  const addImage = () => {
    const url = window.prompt('Enter Image URL:');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const addYoutube = () => {
    const url = window.prompt('Enter YouTube Video URL:');
    if (url) {
      editor.commands.setYoutubeVideo({ src: url });
    }
  };

  return (
    <div className="border border-rm-border rounded-md overflow-hidden bg-white">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-rm-bg border-b border-rm-border text-xs">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('bold') ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Bold"
        >
          <Bold size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('italic') ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Italic"
        >
          <Italic size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('strike') ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Strikethrough"
        >
          <Strikethrough size={15} />
        </button>

        <div className="w-[1px] h-4 bg-rm-border mx-1"></div>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('heading', { level: 2 }) ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Subheading H2"
        >
          <Heading2 size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('heading', { level: 3 }) ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Subheading H3"
        >
          <Heading3 size={15} />
        </button>

        <div className="w-[1px] h-4 bg-rm-border mx-1"></div>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('bulletList') ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Bullet List"
        >
          <List size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('orderedList') ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Numbered List"
        >
          <ListOrdered size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('blockquote') ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Editorial Blockquote"
        >
          <Quote size={15} />
        </button>

        <div className="w-[1px] h-4 bg-rm-border mx-1"></div>

        <button
          type="button"
          onClick={setLink}
          className={`p-1.5 rounded hover:bg-white transition-colors ${
            editor.isActive('link') ? 'bg-white text-rm-red font-bold shadow-sm' : 'text-rm-ink'
          }`}
          title="Insert Link"
        >
          <LinkIcon size={15} />
        </button>

        <button
          type="button"
          onClick={addImage}
          className="p-1.5 rounded hover:bg-white transition-colors text-rm-ink"
          title="Insert Image URL"
        >
          <ImageIcon size={15} />
        </button>

        <button
          type="button"
          onClick={addYoutube}
          className="p-1.5 rounded hover:bg-white transition-colors text-rm-ink"
          title="Embed YouTube Video"
        >
          <YoutubeIcon size={15} />
        </button>

        <div className="w-[1px] h-4 bg-rm-border mx-1"></div>

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="p-1.5 rounded hover:bg-white transition-colors text-rm-muted disabled:opacity-30"
          title="Undo"
        >
          <Undo size={14} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="p-1.5 rounded hover:bg-white transition-colors text-rm-muted disabled:opacity-30"
          title="Redo"
        >
          <Redo size={14} />
        </button>
      </div>

      {/* Editor Content Area */}
      <div className="p-4 min-h-[350px] focus:outline-none cursor-text">
        <EditorContent editor={editor} className="prose max-w-none focus:outline-none" />
      </div>
    </div>
  );
};

export default TipTapEditor;

