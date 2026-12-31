export default function CakeCutting() {
  return (
    <div className="cake-scene">
      <svg className="cake-svg" viewBox="0 0 520 300" role="img" aria-label="Animated cake being cut with a knife">
        <ellipse className="cake-plate" cx="260" cy="253" rx="190" ry="24" />
        <ellipse className="cake-plate-shine" cx="260" cy="248" rx="155" ry="13" />

        <g className="cake-half cake-left">
          <path className="cake-base" d="M105 135 Q105 112 128 112 H260 V232 H128 Q105 232 105 209 Z" />
          <path className="cake-filling" d="M105 157 H260 V178 H105 Z" />
          <path className="cake-frosting" d="M105 135 Q105 112 128 112 H260 V145 Q235 157 215 145 Q195 160 175 145 Q155 158 135 145 Q120 153 105 145 Z" />
          <path className="cake-drip" d="M125 143 V163 M155 148 V174 M190 145 V165 M225 146 V172" />
          <circle className="cake-cherry" cx="155" cy="112" r="10" />
          <circle className="cake-cherry" cx="215" cy="110" r="9" />
        </g>

        <g className="cake-half cake-right">
          <path className="cake-base" d="M260 112 H392 Q415 112 415 135 V209 Q415 232 392 232 H260 Z" />
          <path className="cake-filling" d="M260 157 H415 V178 H260 Z" />
          <path className="cake-frosting" d="M260 112 H392 Q415 112 415 135 V145 Q400 153 385 145 Q365 158 345 145 Q325 160 305 145 Q285 157 260 145 Z" />
          <path className="cake-drip" d="M285 146 V172 M320 145 V165 M355 148 V174 M385 143 V163" />
          <circle className="cake-cherry" cx="305" cy="110" r="9" />
          <circle className="cake-cherry" cx="365" cy="112" r="10" />
        </g>

        <path className="cake-cut-line" d="M260 112 V232" />
        <g className="cake-knife">
          <rect className="knife-handle" x="244" y="12" width="32" height="48" rx="9" />
          <path className="knife-blade" d="M250 58 H270 L266 157 Q260 169 254 157 Z" />
          <path className="knife-shine" d="M257 66 V145" />
        </g>
        <g className="cake-crumbs" aria-hidden="true">
          <circle cx="250" cy="235" r="4" />
          <circle cx="270" cy="239" r="3" />
          <circle cx="278" cy="230" r="4" />
        </g>
        <g className="cake-sparkles" aria-hidden="true">
          <path d="M82 82 L88 96 L102 102 L88 108 L82 122 L76 108 L62 102 L76 96 Z" />
          <path d="M438 72 L443 83 L454 88 L443 93 L438 104 L433 93 L422 88 L433 83 Z" />
          <circle cx="105" cy="55" r="5" />
          <circle cx="420" cy="55" r="5" />
        </g>
      </svg>
      <p className="cake-caption">Happy New Year Suravi.</p>
    </div>
  )
}
