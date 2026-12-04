import './BrandLogo.css';

/*
  Logo de marca — Allichay
  Símbolo: el aro abierto es el ciclo de facturación y la tilde, en el
  hueco, marca el pago a tiempo que lo cierra (viene de la "ú" de Fintú,
  el nombre anterior). Wordmark "ALLICHAY" dibujado con el mismo trazo.
  "& Co." en Fraunces itálica solo en el logo completo (`conCo`): espacios
  grandes de marca. El nombre es siempre "Allichay".
  Letras y aro heredan el color del contenedor (currentColor); la tilde usa
  --brand-accent, así se adapta solo a fondos claros u oscuros.

  Props:
   · size:    'xs' | 'sm' | 'md' | 'lg' | 'xl'   (default 'md')
   · conCo:   boolean — agrega "& Co." al lado del wordmark (default false)
   · tagline: boolean — muestra "TOMA EL CONTROL"  (default false)
   · as:      etiqueta contenedora ('div' | 'span' | 'h1' | 'h2'...) (default 'div')
   · className, onClick, ...rest
*/
export function BrandSymbol() {
  return (
    <svg className="brand-symbol" viewBox="4 2 112 112" aria-hidden="true">
      <path d="M85.46 38.54 A36 36 0 1 1 34.54 38.54" fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
      <path d="M55 35 L71 15" fill="none" stroke="var(--brand-accent)" strokeWidth="13" strokeLinecap="round" />
    </svg>
  );
}

/* A L L I C H A Y — letras de 55.5 de alto, trazo 9, 22 de aire entre letras */
function BrandWordmark() {
  return (
    <svg className="brand-logo-word" viewBox="0 0 431 64.5" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 60 L24.5 4.5 L44.5 60 M11.4 41 H37.6" />
        <path d="M66.5 4.5 V60 H96.5" />
        <path d="M118.5 4.5 V60 H148.5" />
        <path d="M170.5 4.5 V60" />
        <path d="M239.9 12.6 A27.75 27.75 0 1 0 239.9 51.9" />
        <path d="M262 4.5 V60 M302 4.5 V60 M262 32.25 H302" />
        <path d="M324 60 L344 4.5 L364 60 M330.9 41 H357.1" />
        <path d="M386 4.5 L406 31 L426 4.5 M406 31 V60" />
      </g>
    </svg>
  );
}

function BrandLogo({
  size = 'md',
  conCo = false,
  tagline = false,
  as: Tag = 'div',
  className = '',
  ...rest
}) {
  return (
    <Tag
      className={`brand-logo brand-logo--${size}${tagline ? ' has-tagline' : ''} ${className}`.trim()}
      aria-label="Allichay"
      {...rest}
    >
      <span className="brand-logo-lockup">
        <BrandSymbol />
        <BrandWordmark />
        {conCo && <span className="brand-logo-amp" aria-hidden="true">&amp; Co.</span>}
      </span>
      {tagline && (
        <span className="brand-logo-tagline" aria-hidden="true">
          <span className="brand-logo-rule" />
          Toma el control
        </span>
      )}
    </Tag>
  );
}

export default BrandLogo;
