import React, { useEffect } from "react";

const Circle = ({
  size = 130, // overall diameter
  outerStroke = 2, // thickness of outer ring
  innerStroke = 2, // thickness of inner ring
  ringGap = 20, // gap between outer and inner ring
  label = "PLAY VIDEO", // text content
  repeat = 3, // repetitions around circle
  spinDuration = 5, // seconds per rotation
  ringColor = "#ffffff",
  centerDiameter = 20,
 playIconSize = 24,
  playIconColor = "#1f2937",
  // text controls
  textFontSize = 14,
  textLetterSpacing = 0.2,
  textColor = "#ffffff",
  startOffset = "0", // where the text starts along the path
  reverse = false, // reverse direction of text
  textRadiusOverride = null, // if provided, uses this radius instead of midpoint
  onClick = null,
  pauseOnHover = true,
}) => {
  useEffect(() => {
    const styleId = "circle-component-dynamic-style";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        @keyframes circle-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .circle-spin { animation: circle-spin ${spinDuration}s linear infinite; }
        ${pauseOnHover ? ".circle-spin:hover { animation-play-state: paused; }" : ""}
      `;
      document.head.appendChild(style);
    }
  }, [spinDuration, pauseOnHover]);

  const half = size / 2;
  const outerRadius = half - outerStroke / 2;
  const innerRadius = outerRadius - ringGap - innerStroke;
  // place text path at midpoint between outer and inner ring unless overridden
  const defaultTextRadius = (outerRadius + innerRadius) / 2;
  const textPathRadius = textRadiusOverride != null ? textRadiusOverride : defaultTextRadius;

  const repeatedText = Array.from({ length: repeat }, () => ` ${label} •`).join("");
  const pathId = reverse ? "circle-text-path-reverse" : "circle-text-path";

  return (
    <div
      style={{ width: size, height: size, cursor: onClick ? "pointer" : "default" }}
      onClick={onClick}
      aria-label={label}
      className="flex items-center justify-center"
    >
      <div className="relative w-full h-full">
        {/* Rotating rings + centered text */}
        <div className="absolute inset-0 flex items-center justify-center circle-spin">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            style={{ background: "transparent" }}
          >
            <defs>
              <path
                id={pathId}
                d={`
                  M ${half},${half}
                  m -${textPathRadius}, 0
                  a ${textPathRadius},${textPathRadius} 0 1,1 ${textPathRadius * 2},0
                  a ${textPathRadius},${textPathRadius} 0 1,1 -${textPathRadius * 2},0
                `}
                transform={reverse ? `scale(-1,1) translate(-${size},0)` : undefined}
              />
            </defs>

            {/* Outer circle */}
            <circle
              cx={half}
              cy={half}
              r={outerRadius}
              fill="none"
              stroke={ringColor}
              strokeWidth={outerStroke}
            />

            {/* Inner circle */}
            <circle
              cx={half}
              cy={half}
              r={innerRadius}
              fill="none"
              stroke={ringColor}
              strokeWidth={innerStroke}
            />

            {/* Text path centered between them */}
            <text
              fontSize={textFontSize}
              letterSpacing={textLetterSpacing}
              style={{ fill: textColor, fontFamily: "sans-serif" }}
            >
              <textPath
                href={`#${pathId}`}
                startOffset={startOffset}
                spacing="auto"
              >
                {repeatedText}
              </textPath>
            </text>
          </svg>
        </div>

        {/* Center play button */}
        <div className="absolute inset-0 flex items-center text-white justify-center pointer-events-none">
          <div
            style={{
             
              width: centerDiameter,
              height: centerDiameter,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
            }}
          >
           <svg
  width={playIconSize}
  height={playIconSize}
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
  xmlns="http://www.w3.org/2000/svg"
>
  <path d="M8 5V19L19 12L8 5Z" fill={playIconColor} />
</svg>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Circle;

/*
import React, { useEffect } from "react";

const Circle = ({
  size = 180, // overall diameter in px
  outerStroke = 2, // thickness of outer ring
  innerStroke = 2, // thickness of inner ring
  ringGap = 16, // gap between outer and inner ring
  label = "PLAY VIDEO",
  repeat = 3, // how many times the label repeats around circle
  spinDuration = 5, // seconds per rotation
  ringColor = "#ffffff",
  centerDiameter = 20,
  centerBg = "rgba(255,255,255,0.95)",
  playIconColor = "#1f2937",
  onClick = null,
  pauseOnHover = true,
}) => {
  useEffect(() => {
    const styleId = "circle-component-dynamic-style";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        @keyframes circle-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .circle-spin { animation: circle-spin ${spinDuration}s linear infinite; }
        ${pauseOnHover ? ".circle-spin:hover { animation-play-state: paused; }" : ""}
      `;
      document.head.appendChild(style);
    }
  }, [spinDuration, pauseOnHover]);

  // Radii calculation: ensure strokes fit inside the viewbox
  const half = size / 2;
  const outerRadius = half - outerStroke / 2; // stroke centered on perimeter
  const innerRadius = outerRadius - ringGap - innerStroke; // inset by gap + inner stroke
  const textPathRadius = outerRadius - 4; // slightly inset so text doesn't clip
  const repeatedText = Array.from({ length: repeat }, () => ` ${label} •`).join("");

  return (
    <div
      style={{ width: size, height: size, cursor: onClick ? "pointer" : "default" }}
      onClick={onClick}
      aria-label={label}
      className="flex items-center bg-black justify-center"
    >
      <div className="relative w-full h-full">
     
        <div className="absolute inset-0 flex items-center justify-center circle-spin">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            style={{ background: "transparent" }}
          >
            <defs>
              <path
                id="circle-text-path"
                d={`
                  M ${half},${half}
                  m -${textPathRadius}, 0
                  a ${textPathRadius},${textPathRadius} 0 1,1 ${textPathRadius * 2},0
                  a ${textPathRadius},${textPathRadius} 0 1,1 -${textPathRadius * 2},0
                `}
              />
            </defs>

         
            <circle
              cx={half}
              cy={half}
              r={outerRadius}
              fill="none"
              stroke={ringColor}
              strokeWidth={outerStroke}
            />

            
            <circle
              cx={half}
              cy={half}
              r={innerRadius}
              fill="none"
              stroke={ringColor}
              strokeWidth={innerStroke}
            />

            <text
              fontSize={13}
              letterSpacing={0.8}
              style={{ fill: ringColor, fontFamily: "sans-serif" }}
            >
              <textPath href="#circle-text-path" startOffset="0" spacing="auto">
                {repeatedText}
              </textPath>
            </text>
          </svg>
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            style={{
              background: centerBg,
              width: centerDiameter,
              height: centerDiameter,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 5V19L19 12L8 5Z" fill={playIconColor} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Circle; */
