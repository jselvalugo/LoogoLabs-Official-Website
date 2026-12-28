import React from 'react';
import { ArrowRight } from '@phosphor-icons/react';

// Homepage announcement bar for Florida TCG Shows. Every other page keeps
// SkillsTopBar, which is the site's only menu-level link to the Marketplace.
const URL = 'https://floridatcgshows.netlify.app/?src=loogolabs&utm_source=loogolabs&utm_medium=referral&utm_campaign=homepage-banner';

function FloridaTcgTopBar({ es }) {
  return (
    <aside aria-label={es ? 'Anuncio' : 'Announcement'}>
      <a href={URL} className="ll-topbar" target="_blank" rel="noopener">
        <span className="ll-topbar__inner">
          <span className="ll-topbar__tag">Florida TCG Shows</span>
          <span className="ll-topbar__sep" aria-hidden="true" />
          <span>{es ? 'No te pierdas otro show de cartas en Florida' : 'Never miss a Florida card show again'}</span>
          <span className="ll-sr-only">{es ? ' (abre en una pestaña nueva)' : ' (opens in a new tab)'}</span>
          <span className="ll-topbar__go" aria-hidden="true"><ArrowRight size={14} weight="light" /></span>
        </span>
      </a>
    </aside>
  );
}

export default FloridaTcgTopBar;
