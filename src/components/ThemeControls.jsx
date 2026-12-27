import { Command as CommandIcon } from 'lucide-react';
import { PALETTES } from '../data/palettes.js';

export default function ThemeControls({ palette, onSelectPalette, onOpenCommand }) {
  return (
    <div className="header-controls" role="group" aria-label="Appearance and command controls">
      <div className="palette-switcher" role="radiogroup" aria-label="Dark accent palette">
        {PALETTES.map((item) => {
          const active = palette === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${item.name} palette`}
              title={`${item.name} dark palette`}
              className={`palette-swatch${active ? ' is-active' : ''}`}
              style={{ '--swatch': item.swatch }}
              onClick={() => onSelectPalette(item.id)}
              data-cursor={item.name.toUpperCase()}
            >
              <span />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="cmd-trigger"
        onClick={onOpenCommand}
        aria-label="Open command menu (Ctrl+K)"
        title="Command Menu (Ctrl+K)"
        data-cursor="MENU"
      >
        <CommandIcon size={13} />
        <span className="cmd-trigger-key">K</span>
      </button>
    </div>
  );
}
