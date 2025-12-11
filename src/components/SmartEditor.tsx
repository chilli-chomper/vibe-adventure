import React, { useState, useCallback, useRef, useEffect } from 'react';

// Types
interface SelectionInfo {
  text: string;
  startOffset: number;
  endOffset: number;
  position: { x: number; y: number };
}

interface SmartEditorProps {
  initialSummary: string;
  sourceTranscript: string;
}

// Simulated AI API function
const callContentedAI = async (prompt: string, _context?: string): Promise<string> => {
  // Simulate API delay (1-2 seconds)
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

  // For MVP, we'll return a modified version based on the action type
  // In production, this would call the actual AI backend

  // Extract the selected text from the prompt
  const selectedTextMatch = prompt.match(/"{1}([^"]+)"{1}/);
  const selectedText = selectedTextMatch ? selectedTextMatch[1] : '';

  // Determine action type based on prompt content
  if (prompt.includes('expand')) {
    // Simulate expansion - add more detail
    return `${selectedText} This point was further elaborated during the meeting, with team members providing additional context and examples to support the discussion. The participants agreed that this aspect deserved particular attention given its strategic importance.`;
  } else if (prompt.includes('shorten')) {
    // Simulate shortening - truncate and simplify
    const words = selectedText.split(' ');
    if (words.length > 5) {
      return words.slice(0, Math.ceil(words.length / 2)).join(' ') + '.';
    }
    return selectedText;
  } else if (prompt.includes('formal') || prompt.includes('professional')) {
    // Simulate formal rewrite
    return `It is worth noting that ${selectedText.toLowerCase().replace(/^we /i, 'the team ').replace(/^i /i, 'one ')}`;
  }

  return selectedText;
};

// Context Menu Component
interface ContextMenuProps {
  position: { x: number; y: number };
  onExpand: () => void;
  onShorten: () => void;
  onRewrite: () => void;
  onClose: () => void;
  isLoading: boolean;
}

const ContextMenu: React.FC<ContextMenuProps> = ({
  position,
  onExpand,
  onShorten,
  onRewrite,
  onClose,
  isLoading,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translateX(-50%)',
      }}
    >
      {isLoading ? (
        <div className="context-menu-loading">
          <span className="loading-spinner"></span>
          Transforming...
        </div>
      ) : (
        <>
          <button
            className="context-menu-button expand"
            onClick={onExpand}
            title="Add more detail from the transcript"
          >
            <span className="button-icon">↔</span>
            Expand
          </button>
          <button
            className="context-menu-button shorten"
            onClick={onShorten}
            title="Make more concise"
          >
            <span className="button-icon">⊖</span>
            Shorten
          </button>
          <button
            className="context-menu-button rewrite"
            onClick={onRewrite}
            title="Rewrite in a formal, professional tone"
          >
            <span className="button-icon">✎</span>
            Rewrite in My Voice
          </button>
        </>
      )}
    </div>
  );
};

// Main SmartEditor Component
const SmartEditor: React.FC<SmartEditorProps> = ({
  initialSummary,
  sourceTranscript,
}) => {
  const [editorText, setEditorText] = useState(initialSummary);
  const [selection, setSelection] = useState<SelectionInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  // Handle text selection
  const handleMouseUp = useCallback(() => {
    const windowSelection = window.getSelection();

    if (!windowSelection || windowSelection.isCollapsed || !editorRef.current) {
      return;
    }

    const selectedText = windowSelection.toString().trim();

    if (selectedText.length === 0) {
      return;
    }

    // Verify selection is within our editor
    const range = windowSelection.getRangeAt(0);
    if (!editorRef.current.contains(range.commonAncestorContainer)) {
      return;
    }

    // Calculate the text offsets within the editor content
    const editorContent = editorRef.current.textContent || '';
    const startOffset = editorContent.indexOf(selectedText);
    const endOffset = startOffset + selectedText.length;

    // Get position for the context menu
    const rect = range.getBoundingClientRect();
    const position = {
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    };

    setSelection({
      text: selectedText,
      startOffset,
      endOffset,
      position,
    });
  }, []);

  // Clear selection when clicking elsewhere
  const handleCloseMenu = useCallback(() => {
    setSelection(null);
    window.getSelection()?.removeAllRanges();
  }, []);

  // Replace selected text with new text
  const replaceSelectedText = useCallback((newText: string) => {
    if (!selection) return;

    const before = editorText.substring(0, selection.startOffset);
    const after = editorText.substring(selection.endOffset);

    setEditorText(before + newText + after);
    setSelection(null);
    window.getSelection()?.removeAllRanges();
  }, [selection, editorText]);

  // Handler: Expand
  const handleExpand = useCallback(async () => {
    if (!selection) return;

    setIsLoading(true);

    const prompt = `You are an expert editor. The user has selected the following text from a meeting summary:

"${selection.text}"

Here is the full, original transcript of the meeting:

"${sourceTranscript}"

Your task is to expand the selected text by adding more relevant detail, context, and nuance found ONLY in the full transcript. Do not add any new information that isn't in the transcript. The expanded text should be a seamless, drop-in replacement for the original selection.`;

    try {
      const expandedText = await callContentedAI(prompt, sourceTranscript);
      replaceSelectedText(expandedText);
    } catch (error) {
      console.error('Error expanding text:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selection, sourceTranscript, replaceSelectedText]);

  // Handler: Shorten
  const handleShorten = useCallback(async () => {
    if (!selection) return;

    setIsLoading(true);

    const prompt = `You are an expert editor. The user has selected the following text:

"${selection.text}"

Your task is to shorten this text, making it more concise while preserving its core meaning. The output should be a drop-in replacement for the original selection.`;

    try {
      const shortenedText = await callContentedAI(prompt);
      replaceSelectedText(shortenedText);
    } catch (error) {
      console.error('Error shortening text:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selection, replaceSelectedText]);

  // Handler: Rewrite in My Voice
  const handleRewriteInMyVoice = useCallback(async () => {
    if (!selection) return;

    setIsLoading(true);

    const prompt = `You are an expert editor. The user has selected the following text:

"${selection.text}"

Your task is to rewrite this text to sound more formal, professional, and confident. The output should preserve the core meaning but change the tone and style. It should be a drop-in replacement for the original selection.`;

    try {
      const rewrittenText = await callContentedAI(prompt);
      replaceSelectedText(rewrittenText);
    } catch (error) {
      console.error('Error rewriting text:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selection, replaceSelectedText]);

  return (
    <div className="smart-editor-container">
      <div className="editor-header">
        <h2>Meeting Summary</h2>
        <p className="editor-hint">
          Select any text to transform it with AI
        </p>
      </div>

      <div
        ref={editorRef}
        className="editor-content"
        onMouseUp={handleMouseUp}
      >
        {editorText}
      </div>

      {selection && (
        <ContextMenu
          position={selection.position}
          onExpand={handleExpand}
          onShorten={handleShorten}
          onRewrite={handleRewriteInMyVoice}
          onClose={handleCloseMenu}
          isLoading={isLoading}
        />
      )}

      <div className="transcript-section">
        <details>
          <summary>View Source Transcript</summary>
          <div className="transcript-content">
            {sourceTranscript}
          </div>
        </details>
      </div>
    </div>
  );
};

export default SmartEditor;
