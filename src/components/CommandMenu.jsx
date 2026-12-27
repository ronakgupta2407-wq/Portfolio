import { useEffect } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Layers,
  Palette,
  RefreshCw,
  Search,
  Sparkles,
  User,
  Briefcase,
  Mail,
  Compass,
  X,
} from 'lucide-react';
import { GitHubLogo, LinkedInLogo } from './BrandIcons.jsx';
import { PALETTES } from '../data/palettes.js';

export default function CommandMenu({
  open,
  onClose,
  palette,
  onSelectPalette,
  onNavigate,
  onReplayLoader,
  portfolio,
}) {
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(!open);
      } else if (e.key === 'Escape' && open) {
        onClose(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const rawEmail = (portfolio.links.email || '').replace(/^mailto:/i, '');

  const jump = (id) => {
    onClose(false);
    onNavigate(id);
  };

  const copyEmail = async () => {
    if (!rawEmail) return;
    try {
      await navigator.clipboard.writeText(rawEmail);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
    onClose(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => onClose(false)}
        >
          <motion.div
            className="cmd-dialog"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <Command label="Command Menu">
              <div className="cmd-input-row">
                <Search size={15} className="cmd-search-icon" />
                <Command.Input autoFocus placeholder="Jump to section, switch palette, or run an action..." />
                <button
                  type="button"
                  className="cmd-close-btn"
                  onClick={() => onClose(false)}
                  aria-label="Close command palette"
                >
                  <X size={14} />
                </button>
              </div>

              <Command.List className="cmd-list">
                <Command.Empty className="cmd-empty">No matching commands found.</Command.Empty>

                <Command.Group heading="Navigation">
                  <Command.Item onSelect={() => jump('home')}>
                    <Compass size={14} /><span>Intro / Hero</span><kbd>01</kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => jump('about')}>
                    <User size={14} /><span>Profile &amp; Philosophy</span><kbd>02</kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => jump('skills')}>
                    <Layers size={14} /><span>Technical Toolkit</span><kbd>03</kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => jump('projects')}>
                    <Briefcase size={14} /><span>Selected Work</span><kbd>04</kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => jump('journey')}>
                    <Sparkles size={14} /><span>Journey Timeline</span><kbd>05</kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => jump('pipeline')}>
                    <GitBranch size={14} /><span>CI/CD Pipeline</span><kbd>06</kbd>
                  </Command.Item>
                  <Command.Item onSelect={() => jump('contact')}>
                    <Mail size={14} /><span>Contact &amp; Links</span><kbd>07</kbd>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Dark Color Palettes">
                  {PALETTES.map((item) => (
                    <Command.Item
                      key={item.id}
                      onSelect={() => {
                        onSelectPalette(item.id);
                        onClose(false);
                      }}
                    >
                      <Palette size={14} />
                      <span className="cmd-swatch-dot" style={{ background: item.swatch }} />
                      <span>{item.name} Dark</span>
                      {palette === item.id && <Check size={14} className="cmd-check" />}
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Actions">
                  <Command.Item
                    onSelect={() => {
                      onClose(false);
                      onReplayLoader();
                    }}
                  >
                    <RefreshCw size={14} />
                    <span>Replay Opening Sequence</span>
                  </Command.Item>
                  {rawEmail && (
                    <Command.Item onSelect={copyEmail}>
                      <Copy size={14} />
                      <span>Copy Email ({rawEmail})</span>
                    </Command.Item>
                  )}
                  {portfolio.links.github && (
                    <Command.Item
                      onSelect={() => {
                        window.open(portfolio.links.github, '_blank', 'noreferrer');
                        onClose(false);
                      }}
                    >
                      <GitHubLogo size={16} />
                      <span>Open GitHub</span>
                      <ArrowUpRight size={13} className="cmd-check" />
                    </Command.Item>
                  )}
                  {portfolio.links.linkedin && (
                    <Command.Item
                      onSelect={() => {
                        window.open(portfolio.links.linkedin, '_blank', 'noreferrer');
                        onClose(false);
                      }}
                    >
                      <LinkedInLogo size={16} />
                      <span>Open LinkedIn</span>
                      <ArrowUpRight size={13} className="cmd-check" />
                    </Command.Item>
                  )}
                </Command.Group>
              </Command.List>

              <div className="cmd-footer">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
