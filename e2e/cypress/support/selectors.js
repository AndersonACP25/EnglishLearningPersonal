// Stable IDs and semantic landmarks; do not bind tests to CSS module hashes.
export const selectors = {
  offline:{estimate:'[data-testid="offline-estimate"]',download:'[data-testid="offline-download"]',pack:'[data-testid="offline-pack"]',empty:'[data-testid="offline-empty"]',cancel:'[data-testid="offline-cancel"]',banner:'[data-testid="connection-banner"]',translator:'[data-testid="translator-offline"]'},
  search: {input:'#elp-search',category:'#elp-category',tag:'#elp-tag',results:lang=>`section[aria-label="${lang==='en'?'Results':'Resultados'}"]`},
  conjugation:{verb:'select[id$="-verb"]',person:'select[id$="-person"]',type:'select[id$="-type"]'},
  flashcards:{start:'[data-testid="flashcard-start"]',reveal:'[data-testid="flashcard-reveal"]',known:'[data-testid="flashcard-known"]',answer:'[data-testid="flashcard-answer"]'},
  exercises:{category:'[data-testid="exercise-category"]',type:'[data-testid="exercise-type"]',answer:'[data-testid="exercise-answer"]'},
  translator:{input:'#translation-input',submit:'main form button[type="submit"]',output:'main form [aria-live="polite"][aria-busy]',limit:'#translation-limit'},
  author:{photo:'.elp-author-avatar img[alt="Anderson Castillo"]'},
  highlights:{panel:'section[aria-label="Resaltados"]'},
  sidebar:{container:'.theme-doc-sidebar-container',filter:'.theme-doc-sidebar-container input[type="search"]'},
};
