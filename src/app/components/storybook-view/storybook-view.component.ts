import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LAYER_META, SPECIES_LIST, SPECIES_MAP } from '../../../engine/data/species';
import { Season, SpeciesDef } from '../../../engine/types';

interface CardDetailTab {
  id: 'above' | 'below' | 'story';
  label: string;
}

@Component({
  selector: 'app-storybook-view',
  standalone: true,
  imports: [CommonModule],
  styles: [
    `
      .storybook-stage {
        perspective: 1200px;
        transform-style: preserve-3d;
      }

      .stage-scene {
        transform-style: preserve-3d;
        transition: transform 180ms ease-out;
      }

      @keyframes popupSpring {
        0% {
          opacity: 0;
          transform: perspective(600px) rotateX(-78deg) scaleY(0.4);
        }
        65% {
          opacity: 1;
          transform: perspective(600px) rotateX(10deg) scaleY(1.04);
        }
        100% {
          opacity: 1;
          transform: perspective(600px) rotateX(0deg) scaleY(1);
        }
      }

      .popup-plant {
        transform-origin: bottom center;
        animation: popupSpring 560ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      @keyframes rootGrow {
        0% {
          opacity: 0;
          transform: scaleY(0.15);
        }
        100% {
          opacity: 1;
          transform: scaleY(1);
        }
      }

      .root-grow {
        transform-origin: top center;
        animation: rootGrow 520ms ease-out forwards;
      }

      @keyframes floatSlow {
        0%,
        100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-6px);
        }
      }

      .bee-float {
        animation: floatSlow 2.6s ease-in-out infinite;
      }

      @keyframes pulseDash {
        to {
          stroke-dashoffset: -28;
        }
      }

      .synergy-arc {
        stroke-dasharray: 7 7;
        animation: pulseDash 1.4s linear infinite;
      }
    `,
  ],
  template: `
    <div class="w-full h-full overflow-y-auto bg-[#ece5d5] text-[#2c241b] pt-16 pb-10 px-4 sm:px-6">
      <div class="max-w-6xl mx-auto space-y-5">
        <!-- Storybook Header & Quick Presets -->
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3f6a45] font-semibold">
              Interactive 2.5D Pop-Up Field Guide
            </p>
            <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#1f3b26]">
              Lost Gardens — Above &amp; Below the Soil
            </h1>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <!-- Season Switcher -->
            <div class="inline-flex items-center rounded-xl bg-[#e0d6c2] p-1 border border-[#cfc2a8]">
              @for (s of seasons; track s) {
                <button
                  type="button"
                  (click)="season.set(s)"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-colors"
                  [class]="
                    season() === s
                      ? 'bg-[#22442c] text-[#f6f1e7] shadow-sm'
                      : 'text-[#4e4131] hover:bg-[#d5c8b0]'
                  "
                >
                  {{ s }}
                </button>
              }
            </div>

            <button
              type="button"
              (click)="showSynergies.set(!showSynergies())"
              class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors"
              [class]="
                showSynergies()
                  ? 'bg-[#2e6b43] text-[#f6f1e7] border-[#2e6b43]'
                  : 'bg-[#f6f1e7] text-[#3a3024] border-[#cfc2a8] hover:bg-white'
              "
            >
              {{ showSynergies() ? 'Synergies: On' : 'Synergies: Off' }}
            </button>

            <button
              type="button"
              (click)="resetToLawn()"
              class="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#f6f1e7] text-[#5c4a35] border border-[#cfc2a8] hover:bg-white transition-colors"
              title="Reset to a bare suburban lawn to compare"
            >
              Bare Lawn
            </button>

            <button
              type="button"
              (click)="plantFullGuild()"
              class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#c77d2b] text-white hover:bg-[#b56f22] transition-colors"
              title="Pop up a complete 7-layer food forest guild"
            >
              Full 7-Layer Guild
            </button>
          </div>
        </div>

        <!-- Main Layout: 2.5D Pop-Up Diorama + Pop-Out Card Inspector -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <!-- 2.5D Pop-Up Storybook Stage -->
          <div class="lg:col-span-8 flex flex-col">
            <div
              class="storybook-stage relative rounded-3xl overflow-hidden border-2 border-[#c8b99d] shadow-2xl bg-[#d6e9dc] min-h-[420px] sm:min-h-[470px] flex-1"
              (mousemove)="onStageMove($event)"
              (mouseleave)="resetParallax()"
            >
              <div
                class="stage-scene relative w-full h-full min-h-[420px] sm:min-h-[470px]"
                [style.transform]="stageTransform()"
              >
                <!-- SVG 2.5D Layered Botanical Diorama (Above Ground + Underground Cross-Section) -->
                <svg
                  viewBox="0 0 900 540"
                  preserveAspectRatio="xMidYMid slice"
                  class="w-full h-full block"
                  role="img"
                  aria-label="2.5D Food Forest Pop-Up Cross-Section"
                >
                  <defs>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" [attr.stop-color]="skyColors().top" />
                      <stop offset="100%" [attr.stop-color]="skyColors().bottom" />
                    </linearGradient>
                    <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" [attr.stop-color]="soilRichnessColors().top" />
                      <stop offset="42%" [attr.stop-color]="soilRichnessColors().mid" />
                      <stop offset="100%" stop-color="#362619" />
                    </linearGradient>
                    <linearGradient id="sunGlow" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#fff7c2" stop-opacity="0.95" />
                      <stop offset="100%" stop-color="#f7c86a" stop-opacity="0.2" />
                    </linearGradient>
                    <filter id="paperShadow" x="-15%" y="-15%" width="130%" height="130%">
                      <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#1b2618" flood-opacity="0.22" />
                    </filter>
                  </defs>

                  <!-- 1. Far Sky & Sun -->
                  <rect x="0" y="0" width="900" height="350" fill="url(#skyGrad)" />
                  <circle cx="760" cy="84" r="56" fill="url(#sunGlow)" />
                  <circle cx="760" cy="84" r="28" fill="#fff4b8" />

                  <!-- Soft storybook clouds -->
                  <g [attr.transform]="parallaxOffset(0.35)" opacity="0.82">
                    <path
                      d="M110 88 Q125 65 152 72 Q170 52 198 68 Q222 65 232 88 Z"
                      fill="#ffffff"
                    />
                    <path
                      d="M520 66 Q536 48 560 56 Q580 40 604 58 Q622 58 628 74 L515 74 Z"
                      fill="#ffffff"
                    />
                  </g>

                  <!-- 2. Distant Rolling Hills & Cozy Village Cottage -->
                  <g [attr.transform]="parallaxOffset(0.55)">
                    <path
                      d="M0 325 Q180 240 380 285 Q620 225 900 290 L900 355 L0 355 Z"
                      [attr.fill]="hillColors().far"
                    />
                    <path
                      d="M0 340 Q240 282 510 318 Q740 275 900 322 L900 360 L0 360 Z"
                      [attr.fill]="hillColors().near"
                    />

                    <!-- Cozy Kokiri-style Village Cottage in Midground -->
                    <g transform="translate(690, 232)" filter="url(#paperShadow)">
                      <!-- Chimney & smoke -->
                      <rect x="66" y="4" width="14" height="32" rx="2" fill="#8b7d6b" />
                      <circle cx="76" cy="-8" r="7" fill="#ffffff" opacity="0.55" />
                      <circle cx="84" cy="-22" r="10" fill="#ffffff" opacity="0.38" />
                      <!-- Plaster walls -->
                      <rect x="12" y="42" width="76" height="54" rx="4" fill="#efe3cd" stroke="#b9a789" stroke-width="2" />
                      <!-- Cobble base -->
                      <rect x="10" y="82" width="80" height="14" rx="3" fill="#8f8c7f" />
                      <!-- Curved Thatch Roof -->
                      <path d="M0 48 Q50 -10 100 48 Q50 56 0 48 Z" fill="#b48a4e" stroke="#7d5d30" stroke-width="2" />
                      <!-- Arched Door -->
                      <path d="M40 96 L40 64 Q50 56 60 64 L60 96 Z" fill="#78502e" />
                      <circle cx="55" cy="80" r="2.2" fill="#e5b84b" />
                      <!-- Warm Glowing Window -->
                      <rect x="19" y="57" width="15" height="15" rx="2" fill="#ffe08a" stroke="#6c4b2b" stroke-width="2" />
                      <line x1="26.5" y1="57" x2="26.5" y2="72" stroke="#6c4b2b" stroke-width="1.5" />
                      <line x1="19" y1="64.5" x2="34" y2="64.5" stroke="#6c4b2b" stroke-width="1.5" />
                    </g>
                  </g>

                  <!-- 3. UNDERGROUND SOIL CROSS-SECTION (y=345..540) -->
                  <rect x="0" y="345" width="900" height="195" fill="url(#soilGrad)" />
                  <!-- Subsoil mineral band at the bottom -->
                  <path
                    d="M0 485 Q220 468 450 486 Q680 502 900 478 L900 540 L0 540 Z"
                    fill="#473324"
                    opacity="0.7"
                  />
                  <!-- Subtle soil pebbles & mineral flecks -->
                  <g fill="#a68a64" opacity="0.35">
                    <circle cx="130" cy="498" r="4" />
                    <circle cx="290" cy="512" r="5" />
                    <circle cx="440" cy="494" r="3.5" />
                    <circle cx="560" cy="518" r="4.5" />
                    <circle cx="720" cy="502" r="4" />
                  </g>

                  <!-- Soil Moisture Glow (expands when living mulch is planted) -->
                  @if (hasSpecies('clover') || hasSpecies('comfrey')) {
                    <ellipse
                      cx="410"
                      cy="374"
                      rx="290"
                      ry="26"
                      fill="#42a5c5"
                      opacity="0.22"
                    />
                  }

                  <!-- Glowing Mycelial Fungal Network underground when 3+ species coexist -->
                  @if (plantedIds().length >= 3 && showSynergies()) {
                    <g fill="none" stroke="#a8f0c6" stroke-width="2" opacity="0.72">
                      <path class="synergy-arc" d="M235 405 Q320 445 415 412" />
                      <path class="synergy-arc" d="M415 412 Q495 452 575 405" />
                      <path class="synergy-arc" d="M165 400 Q280 468 415 412" />
                      <path class="synergy-arc" d="M350 418 Q440 482 520 420" />
                    </g>
                    <text
                      x="450"
                      y="526"
                      text-anchor="middle"
                      fill="#a8f0c6"
                      font-size="11"
                      font-family="JetBrains Mono, monospace"
                    >
                      MYCELIAL NETWORK · SHARING NUTRIENTS &amp; WATER UNDERGROUND
                    </text>
                  }

                  <!-- UNDERGROUND ROOTS FOR PLANTED SPECIES -->
                  <g [attr.transform]="parallaxOffset(0.85)">
                    <!-- Apple Spreading Roots -->
                    @if (hasSpecies('apple')) {
                      <g class="root-grow" stroke="#966c45" fill="none" stroke-linecap="round">
                        <path d="M415 348 Q405 385 355 418" stroke-width="5" />
                        <path d="M415 348 Q420 392 470 422" stroke-width="5" />
                        <path d="M415 348 Q414 398 410 436" stroke-width="4" />
                        <path d="M375 396 Q340 412 318 426" stroke-width="2.5" />
                        <path d="M452 404 Q488 415 512 430" stroke-width="2.5" />
                      </g>
                    }

                    <!-- Comfrey Deep Mineral-Mining Taproot -->
                    @if (hasSpecies('comfrey')) {
                      <g class="root-grow">
                        <path
                          d="M312 348 Q308 420 318 506"
                          stroke="#c09be8"
                          stroke-width="4.5"
                          fill="none"
                          stroke-linecap="round"
                        />
                        <path d="M313 442 Q294 460 286 474" stroke="#c09be8" stroke-width="2" fill="none" />
                        <path d="M315 468 Q336 484 344 498" stroke="#c09be8" stroke-width="2" fill="none" />
                        @if (showSynergies()) {
                          <circle cx="318" cy="506" r="5" fill="#d8b4fe" />
                          <text x="328" y="502" fill="#e9d5ff" font-size="10" font-family="JetBrains Mono, monospace">
                            Mineral Taproot
                          </text>
                        }
                      </g>
                    }

                    <!-- White Clover Nitrogen-Fixing Nodules -->
                    @if (hasSpecies('clover')) {
                      <g class="root-grow">
                        @for (cx of [358, 392, 438, 474]; track cx) {
                          <path
                            [attr.d]="'M' + cx + ' 348 Q' + (cx - 4) + ' 370 ' + (cx + 3) + ' 388'"
                            stroke="#8ee3a1"
                            stroke-width="2"
                            fill="none"
                          />
                          <circle [attr.cx]="cx + 1" cy="374" r="3.5" fill="#fde047" />
                          <circle [attr.cx]="cx - 3" cy="384" r="2.8" fill="#fde047" />
                        }
                        @if (showSynergies()) {
                          <text x="415" y="402" text-anchor="middle" fill="#fef08a" font-size="10" font-family="JetBrains Mono, monospace">
                            N₂ Nodules
                          </text>
                        }
                      </g>
                    }

                    <!-- Hazelnut & Elderberry Roots -->
                    @if (hasSpecies('hazelnut')) {
                      <path class="root-grow" d="M188 348 Q182 388 152 414 M188 348 Q198 386 226 410" stroke="#8c6742" stroke-width="3.5" fill="none" />
                    }
                    @if (hasSpecies('elderberry')) {
                      <path class="root-grow" d="M582 348 Q572 382 548 402 M582 348 Q592 384 616 404" stroke="#7d5d40" stroke-width="3" fill="none" />
                    }
                    @if (hasSpecies('wild_garlic')) {
                      <g class="root-grow">
                        <ellipse cx="255" cy="368" rx="7" ry="10" fill="#f3ebd8" />
                        <ellipse cx="272" cy="370" rx="6" ry="9" fill="#f3ebd8" />
                      </g>
                    }
                  </g>

                  <!-- 4. Surface Turf Line -->
                  <path
                    d="M0 346 Q220 338 450 346 Q680 354 900 344 L900 356 L0 356 Z"
                    [attr.fill]="turfColor()"
                  />

                  <!-- 5. ABOVE-GROUND POP-UP FOOD FOREST PLANTS -->
                  <g [attr.transform]="parallaxOffset(1.0)" filter="url(#paperShadow)">
                    <!-- Layer 1: Heritage Apple Tree (Center Anchor) -->
                    @if (hasSpecies('apple')) {
                      <g
                        class="popup-plant cursor-pointer"
                        (click)="inspectSpecies('apple')"
                      >
                        <!-- Trunk & forked limbs -->
                        <path
                          d="M398 348 Q404 280 402 225 L368 185 L376 178 L406 208 L422 208 L452 178 L460 185 L428 225 Q426 280 434 348 Z"
                          fill="#6e4b30"
                        />
                        <!-- Layered painted canopy -->
                        <circle cx="355" cy="165" r="56" [attr.fill]="foliageColor('apple', 0)" />
                        <circle cx="475" cy="168" r="54" [attr.fill]="foliageColor('apple', 1)" />
                        <circle cx="415" cy="128" r="68" [attr.fill]="foliageColor('apple', 2)" />
                        <circle cx="415" cy="176" r="52" [attr.fill]="foliageColor('apple', 0)" />
                        <!-- Spring blossoms or Autumn apples -->
                        @if (season() === 'spring') {
                          @for (pt of [[365,150],[410,110],[455,148],[390,170],[440,175]]; track $index) {
                            <circle [attr.cx]="pt[0]" [attr.cy]="pt[1]" r="6" fill="#ffe4ef" />
                          }
                        }
                        @if (season() === 'autumn') {
                          @for (pt of [[360,162],[408,125],[462,162],[392,182],[442,180],[425,148]]; track $index) {
                            <circle [attr.cx]="pt[0]" [attr.cy]="pt[1]" r="7.5" fill="#d93b3b" />
                            <circle [attr.cx]="pt[0] - 2" [attr.cy]="pt[1] - 2" r="2" fill="#ff9e9e" />
                          }
                        }
                      </g>
                    }

                    <!-- Layer 7: Scarlet Runner Bean climbing Apple Trunk -->
                    @if (hasSpecies('runner_bean')) {
                      <g class="popup-plant cursor-pointer" (click)="inspectSpecies('runner_bean')">
                        <path
                          d="M428 348 Q444 316 410 292 Q388 268 424 242 Q442 222 414 202"
                          fill="none"
                          stroke="#3f8f43"
                          stroke-width="4"
                          stroke-linecap="round"
                        />
                        @if (season() !== 'winter') {
                          @for (pt of [[434,316],[404,284],[426,246],[416,210]]; track $index) {
                            <circle [attr.cx]="pt[0]" [attr.cy]="pt[1]" r="5" fill="#e54848" />
                          }
                        }
                      </g>
                    }

                    <!-- Layer 2: Hazelnut Sub-Canopy (Left) -->
                    @if (hasSpecies('hazelnut')) {
                      <g class="popup-plant cursor-pointer" (click)="inspectSpecies('hazelnut')">
                        <path d="M180 348 L170 250 M188 348 L192 240 M196 348 L210 258" stroke="#6f5035" stroke-width="6" stroke-linecap="round" />
                        <circle cx="162" cy="238" r="38" [attr.fill]="foliageColor('hazelnut', 0)" />
                        <circle cx="212" cy="240" r="36" [attr.fill]="foliageColor('hazelnut', 1)" />
                        <circle cx="188" cy="210" r="42" [attr.fill]="foliageColor('hazelnut', 2)" />
                        @if (season() === 'autumn') {
                          @for (pt of [[168,244],[198,225],[212,248]]; track $index) {
                            <circle [attr.cx]="pt[0]" [attr.cy]="pt[1]" r="5" fill="#a6743c" />
                          }
                        }
                      </g>
                    }

                    <!-- Layer 3: Elderberry Shrub (Right) -->
                    @if (hasSpecies('elderberry')) {
                      <g class="popup-plant cursor-pointer" (click)="inspectSpecies('elderberry')">
                        <circle cx="556" cy="312" r="34" [attr.fill]="foliageColor('elderberry', 0)" />
                        <circle cx="604" cy="310" r="32" [attr.fill]="foliageColor('elderberry', 1)" />
                        <circle cx="580" cy="284" r="36" [attr.fill]="foliageColor('elderberry', 2)" />
                        @if (season() === 'summer' || season() === 'autumn') {
                          @for (pt of [[554,314],[580,290],[606,312],[572,320]]; track $index) {
                            <circle [attr.cx]="pt[0]" [attr.cy]="pt[1]" r="6" fill="#4f226d" />
                          }
                        }
                        @if (season() === 'spring') {
                          @for (pt of [[554,312],[580,286],[605,310]]; track $index) {
                            <circle [attr.cx]="pt[0]" [attr.cy]="pt[1]" r="6" fill="#faf4cf" />
                          }
                        }
                      </g>
                    }

                    <!-- Layer 4a: Comfrey Rosette -->
                    @if (hasSpecies('comfrey')) {
                      <g class="popup-plant cursor-pointer" (click)="inspectSpecies('comfrey')">
                        <ellipse cx="294" cy="338" rx="22" ry="10" transform="rotate(-24 294 338)" fill="#4b8c44" />
                        <ellipse cx="330" cy="338" rx="22" ry="10" transform="rotate(24 330 338)" fill="#3f7c3a" />
                        <ellipse cx="312" cy="326" rx="14" ry="22" fill="#5aa150" />
                        @if (season() !== 'winter') {
                          <circle cx="308" cy="306" r="4.5" fill="#9a72d4" />
                          <circle cx="317" cy="309" r="4.5" fill="#885fc4" />
                        }
                      </g>
                    }

                    <!-- Layer 4b: Lavender & Pollinator Bees -->
                    @if (hasSpecies('lavender')) {
                      <g class="popup-plant cursor-pointer" (click)="inspectSpecies('lavender')">
                        <ellipse cx="508" cy="340" rx="26" ry="12" fill="#5e876d" />
                        @if (season() !== 'winter') {
                          @for (lx of [492, 500, 508, 516, 524]; track lx) {
                            <line [attr.x1]="lx" y1="336" [attr.x2]="lx" y2="306" stroke="#4f735c" stroke-width="2" />
                            <ellipse [attr.cx]="lx" cy="304" rx="3.5" ry="9" fill="#8f6ce0" />
                          }
                          <!-- Animated Bees -->
                          <g class="bee-float">
                            <ellipse cx="496" cy="284" rx="5" ry="3.5" fill="#facc15" />
                            <line x1="496" y1="280.5" x2="496" y2="287.5" stroke="#2c241b" stroke-width="1.5" />
                            <ellipse cx="526" cy="274" rx="4.5" ry="3" fill="#facc15" />
                          </g>
                        }
                      </g>
                    }

                    <!-- Layer 5: White Clover Living Mulch -->
                    @if (hasSpecies('clover')) {
                      <g class="popup-plant cursor-pointer" (click)="inspectSpecies('clover')">
                        @for (cx of [345, 372, 400, 428, 456, 480]; track cx) {
                          <ellipse [attr.cx]="cx" cy="346" rx="18" ry="7" fill="#5ca84f" />
                          @if (season() !== 'winter') {
                            <circle [attr.cx]="cx + 3" cy="339" r="3.5" fill="#fbfbf2" />
                          }
                        }
                      </g>
                    }

                    <!-- Layer 6: Wild Garlic in Shade under Hazelnut -->
                    @if (hasSpecies('wild_garlic')) {
                      <g class="popup-plant cursor-pointer" (click)="inspectSpecies('wild_garlic')">
                        @for (gx of [242, 256, 270]; track gx) {
                          <path [attr.d]="'M' + gx + ' 348 Q' + (gx - 8) + ' 322 ' + (gx - 2) + ' 312 Q' + (gx + 8) + ' 324 ' + gx + ' 348 Z'" fill="#409446" />
                          @if (season() === 'spring') {
                            <circle [attr.cx]="gx" cy="309" r="4" fill="#ffffff" />
                          }
                        }
                      </g>
                    }

                    <!-- Glowing Above-Ground Synergy Arcs -->
                    @if (showSynergies()) {
                      <g fill="none" stroke-width="2.5" stroke-linecap="round">
                        @if (hasSpecies('clover') && hasSpecies('apple')) {
                          <path class="synergy-arc" d="M405 336 Q370 280 408 232" stroke="#57e389" />
                        }
                        @if (hasSpecies('comfrey') && hasSpecies('apple')) {
                          <path class="synergy-arc" d="M315 310 Q345 245 398 225" stroke="#c084fc" />
                        }
                        @if (hasSpecies('lavender') && (hasSpecies('apple') || hasSpecies('elderberry'))) {
                          <path class="synergy-arc" d="M510 296 Q485 225 445 188" stroke="#facc15" />
                        }
                        @if (hasSpecies('hazelnut') && hasSpecies('wild_garlic')) {
                          <path class="synergy-arc" d="M214 252 Q248 274 258 310" stroke="#60a5fa" />
                        }
                      </g>
                    }

                    <!-- Empty Lawn Prompt -->
                    @if (plantedIds().length === 0) {
                      <g>
                        <rect x="265" y="175" width="370" height="72" rx="16" fill="#f6f1e7" fill-opacity="0.92" stroke="#c8b99d" stroke-width="2" />
                        <text x="450" y="206" text-anchor="middle" fill="#22442c" font-size="16" font-weight="700" font-family="Fraunces, serif">
                          A Bare Suburban Lawn
                        </text>
                        <text x="450" y="229" text-anchor="middle" fill="#5a4b3a" font-size="12" font-family="Plus Jakarta Sans, sans-serif">
                          Click botanical cards below to pop up a living 7-layer food forest!
                        </text>
                      </g>
                    }
                  </g>

                  <!-- 6. Foreground Story Figures (Child Wanderer + Toddlers Pip & Milo) -->
                  <g [attr.transform]="parallaxOffset(1.2)" filter="url(#paperShadow)">
                    <g transform="translate(88, 294)">
                      <!-- Child Wanderer -->
                      <ellipse cx="14" cy="54" rx="14" ry="4" fill="#1e2b1d" opacity="0.25" />
                      <path d="M5 50 L10 26 L18 26 L23 50 Z" fill="#2e8544" />
                      <circle cx="14" cy="18" r="8" fill="#f3c8a4" />
                      <path d="M5 14 Q14 2 24 14 L29 18 L18 14 Z" fill="#246e38" />
                    </g>
                    <g transform="translate(124, 312)">
                      <!-- Toddler Pip -->
                      <path d="M4 34 L7 18 L13 18 L16 34 Z" fill="#d98a3c" />
                      <circle cx="10" cy="12" r="5.5" fill="#f3c8a4" />
                    </g>
                    <g transform="translate(144, 315)">
                      <!-- Toddler Milo -->
                      <path d="M4 31 L7 17 L13 17 L16 31 Z" fill="#c25b6e" />
                      <circle cx="10" cy="11" r="5" fill="#f3c8a4" />
                    </g>
                  </g>
                </svg>

                <!-- Floating Ecosystem Summary Pill on Stage -->
                <div class="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <div class="pointer-events-auto bg-[#1b2b20]/82 backdrop-blur-md text-[#f6f1e7] px-3.5 py-2 rounded-xl border border-white/15 flex items-center gap-4 text-xs">
                    <div>
                      <span class="text-[#a9d5b2] font-mono text-[10px] uppercase block">Layers</span>
                      <span class="font-mono font-semibold">{{ activeLayerCount() }} / 7</span>
                    </div>
                    <div class="h-5 w-px bg-white/15"></div>
                    <div>
                      <span class="text-[#a9d5b2] font-mono text-[10px] uppercase block">Guild Links</span>
                      <span class="font-mono font-semibold text-[#8ce09d]">{{ synergyCount() }}</span>
                    </div>
                    <div class="h-5 w-px bg-white/15"></div>
                    <div>
                      <span class="text-[#a9d5b2] font-mono text-[10px] uppercase block">Soil Life</span>
                      <span class="font-mono font-semibold text-[#f4c97a]">{{ soilVitality() }}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Pop-Out Illustrated Card Inspector (Right Column) -->
          <div class="lg:col-span-4 flex flex-col">
            @if (selectedSpecies(); as spec) {
              <div class="parchment-panel p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div class="space-y-4">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <span class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#e3efe5] text-[#265c34] font-semibold">
                        Layer {{ spec.layerOrder }} · {{ layerMeta[spec.layer].label }}
                      </span>
                      <h2 class="font-display text-2xl font-bold text-[#1f3b26] mt-1.5">
                        {{ spec.name }}
                      </h2>
                      <p class="italic text-xs text-[#73624d]">{{ spec.scientificName }} · {{ spec.roleLabel }}</p>
                    </div>
                    <span
                      class="w-5 h-5 rounded-full border-2 border-white shadow shrink-0 mt-1"
                      [style.backgroundColor]="spec.accentColor"
                    ></span>
                  </div>

                  <!-- Clickable Anatomy Tabs -->
                  <div class="grid grid-cols-3 gap-1 bg-[#e8dfd0] p-1 rounded-xl border border-[#d6c9b2]">
                    @for (tab of detailTabs; track tab.id) {
                      <button
                        type="button"
                        (click)="activeTab.set(tab.id)"
                        class="py-1.5 rounded-lg text-[11px] font-semibold transition-colors"
                        [class]="
                          activeTab() === tab.id
                            ? 'bg-white text-[#1f3b26] shadow-sm'
                            : 'text-[#5b4d3c] hover:text-[#1f3b26]'
                        "
                      >
                        {{ tab.label }}
                      </button>
                    }
                  </div>

                  <!-- Tab Content -->
                  @if (activeTab() === 'above') {
                    <div class="space-y-3 text-sm text-[#3c3226] leading-relaxed">
                      <p>{{ spec.fieldNote }}</p>
                      <div class="grid grid-cols-2 gap-2 text-xs">
                        <div class="rounded-xl bg-[#efe7d8] p-2.5 border border-[#dfd2bc]">
                          <span class="font-mono text-[10px] uppercase text-[#6e5d47] block">Sun Needs</span>
                          <span class="font-semibold capitalize">{{ spec.sunPreference }} Sun</span>
                        </div>
                        <div class="rounded-xl bg-[#efe7d8] p-2.5 border border-[#dfd2bc]">
                          <span class="font-mono text-[10px] uppercase text-[#6e5d47] block">Harvest</span>
                          <span class="font-semibold capitalize">{{ spec.harvestSeasons.join(', ') }}</span>
                        </div>
                      </div>
                    </div>
                  }

                  @if (activeTab() === 'below') {
                    <div class="space-y-2.5 text-xs text-[#3c3226]">
                      <p class="text-sm leading-relaxed">
                        Every plant contributes invisibly below the soil line—trading sugars, water,
                        and minerals through roots and friendly fungi.
                      </p>
                      <div class="space-y-1.5 pt-1">
                        <div class="flex justify-between rounded-lg bg-[#efe7d8] px-3 py-2">
                          <span>Nitrogen Fixation</span>
                          <span class="font-mono font-semibold text-[#266b38]">+{{ spec.nitrogenBoost }}</span>
                        </div>
                        <div class="flex justify-between rounded-lg bg-[#efe7d8] px-3 py-2">
                          <span>Deep Mineral Mining</span>
                          <span class="font-mono font-semibold text-[#6b429c]">+{{ spec.mineralBoost }}</span>
                        </div>
                        <div class="flex justify-between rounded-lg bg-[#efe7d8] px-3 py-2">
                          <span>Moisture Retention</span>
                          <span class="font-mono font-semibold text-[#236b8c]">+{{ spec.moistureRetention }}</span>
                        </div>
                        <div class="flex justify-between rounded-lg bg-[#efe7d8] px-3 py-2">
                          <span>Pollinator Magnetism</span>
                          <span class="font-mono font-semibold text-[#a87018]">+{{ spec.pollinatorBoost }}</span>
                        </div>
                      </div>
                    </div>
                  }

                  @if (activeTab() === 'story') {
                    <div class="space-y-3 text-sm leading-relaxed">
                      <div class="rounded-xl bg-[#efe7d8] border border-[#dfd2bc] p-3.5">
                        <span class="font-mono text-[10px] uppercase tracking-wider text-[#9d3f58] font-semibold block mb-1">
                          On a Walk with Pip &amp; Milo
                        </span>
                        <p class="italic text-[#3b2f24]">“{{ spec.toddlerQuestion }}”</p>
                        <p class="mt-2 font-medium text-[#1f442a]">“{{ spec.toddlerAnswer }}”</p>
                      </div>
                      <p class="text-xs text-[#5d4f3d]">
                        In a living village, children learn ecological relationships not from textbooks,
                        but by walking the garden with elders and younger kin.
                      </p>
                    </div>
                  }
                </div>

                <!-- Plant / Remove Toggle Button -->
                <button
                  type="button"
                  (click)="toggleSpecies(spec.id)"
                  class="w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-colors shadow-sm"
                  [class]="
                    hasSpecies(spec.id)
                      ? 'bg-[#e6ddd0] text-[#4b3e30] hover:bg-[#dad0c0]'
                      : 'bg-[#22442c] text-[#f6f1e7] hover:bg-[#2d5a3b]'
                  "
                >
                  {{ hasSpecies(spec.id) ? 'Remove from Pop-Up Page' : 'Pop Up into Food Forest' }}
                </button>
              </div>
            }
          </div>
        </div>

        <!-- Playable Botanical Card Deck -->
        <div>
          <div class="flex items-center justify-between mb-2.5">
            <h2 class="font-display text-lg font-bold text-[#1f3b26]">
              Botanical Guild Cards <span class="font-sans text-xs font-normal text-[#5f503e]">— click to inspect or pop up onto the 2.5D page</span>
            </h2>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            @for (spec of speciesList; track spec.id) {
              @let active = hasSpecies(spec.id);
              @let selected = selectedSpeciesId() === spec.id;
              <button
                type="button"
                (click)="onCardClick(spec.id)"
                class="text-left rounded-2xl p-3 border transition-all duration-150 flex flex-col justify-between gap-2"
                [class]="
                  selected
                    ? 'bg-white border-[#22442c] ring-2 ring-[#6ac9a2] -translate-y-1 shadow-md'
                    : active
                    ? 'bg-[#f6f1e7] border-[#4e8559] shadow-sm hover:-translate-y-0.5'
                    : 'bg-[#f6f1e7]/70 border-[#d6c9b2] hover:bg-white hover:-translate-y-0.5'
                "
              >
                <div class="flex items-center justify-between gap-1">
                  <span class="font-mono text-[10px] font-semibold text-[#3f6a45]">L{{ spec.layerOrder }}</span>
                  <span
                    class="w-2.5 h-2.5 rounded-full"
                    [style.backgroundColor]="active ? spec.accentColor : '#cfc4b2'"
                  ></span>
                </div>
                <div>
                  <div class="font-display font-bold text-xs text-[#1f3b26] leading-tight">
                    {{ spec.name }}
                  </div>
                  <div class="text-[10px] text-[#665642] mt-0.5 leading-tight">
                    {{ spec.roleLabel }}
                  </div>
                </div>
                <div
                  class="font-mono text-[10px] font-semibold pt-1 border-t border-[#e5dbc8]"
                  [class]="active ? 'text-[#28683a]' : 'text-[#8c7b65]'"
                >
                  {{ active ? '✓ Planted' : '+ Add' }}
                </div>
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class StorybookViewComponent {
  readonly speciesList = SPECIES_LIST;
  readonly layerMeta = LAYER_META;
  readonly seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
  readonly detailTabs: CardDetailTab[] = [
    { id: 'above', label: 'Above' },
    { id: 'below', label: 'Roots' },
    { id: 'story', label: 'Story' },
  ];

  readonly season = signal<Season>('spring');
  readonly showSynergies = signal<boolean>(true);
  readonly plantedIds = signal<string[]>(['apple', 'clover', 'comfrey', 'lavender']);
  readonly selectedSpeciesId = signal<string>('apple');
  readonly activeTab = signal<'above' | 'below' | 'story'>('above');

  readonly pointerX = signal(0);
  readonly pointerY = signal(0);

  readonly selectedSpecies = computed<SpeciesDef>(
    () => SPECIES_MAP[this.selectedSpeciesId()] ?? SPECIES_LIST[0]
  );

  readonly activeLayerCount = computed(() => {
    const layers = new Set(this.plantedIds().map((id) => SPECIES_MAP[id]?.layer).filter(Boolean));
    return layers.size;
  });

  readonly synergyCount = computed(() => {
    const set = new Set(this.plantedIds());
    let count = 0;
    if (set.has('clover') && set.has('apple')) count++;
    if (set.has('comfrey') && set.has('apple')) count++;
    if (set.has('lavender') && (set.has('apple') || set.has('elderberry'))) count++;
    if (set.has('hazelnut') && set.has('wild_garlic')) count++;
    if (set.has('runner_bean') && set.has('apple')) count++;
    if (set.size >= 3) count++; // Mycelial network
    return count;
  });

  readonly soilVitality = computed(() => {
    const count = this.plantedIds().length;
    if (count === 0) return 22;
    return Math.min(100, 35 + count * 7 + this.synergyCount() * 5);
  });

  readonly stageTransform = computed(() => {
    const rx = this.pointerY() * -3.5;
    const ry = this.pointerX() * 4.5;
    return `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });

  readonly skyColors = computed(() => {
    const map: Record<Season, { top: string; bottom: string }> = {
      spring: { top: '#8ecae6', bottom: '#e9f5db' },
      summer: { top: '#6cb8e6', bottom: '#d9f0ff' },
      autumn: { top: '#d99b66', bottom: '#f7e1b5' },
      winter: { top: '#94adc4', bottom: '#e1ebf2' },
    };
    return map[this.season()];
  });

  readonly hillColors = computed(() => {
    const map: Record<Season, { far: string; near: string }> = {
      spring: { far: '#7cb584', near: '#609c64' },
      summer: { far: '#5c9e68', near: '#478552' },
      autumn: { far: '#b38b59', near: '#8c7a45' },
      winter: { far: '#8ea8a0', near: '#a9bfb8' },
    };
    return map[this.season()];
  });

  readonly soilRichnessColors = computed(() => {
    const rich = this.plantedIds().length >= 3;
    return rich
      ? { top: '#4a3321', mid: '#5c402a' }
      : { top: '#7a6349', mid: '#6b533b' };
  });

  readonly turfColor = computed(() => {
    const s = this.season();
    if (s === 'winter') return '#b8cbc4';
    if (s === 'autumn') return '#918c44';
    return this.plantedIds().length === 0 ? '#9ab366' : '#539448';
  });

  parallaxOffset(depth: number): string {
    const tx = this.pointerX() * -14 * depth;
    const ty = this.pointerY() * -6 * depth;
    return `translate(${tx.toFixed(1)}, ${ty.toFixed(1)})`;
  }

  onStageMove(e: MouseEvent): void {
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    this.pointerX.set(nx);
    this.pointerY.set(ny);
  }

  resetParallax(): void {
    this.pointerX.set(0);
    this.pointerY.set(0);
  }

  hasSpecies(id: string): boolean {
    return this.plantedIds().includes(id);
  }

  inspectSpecies(id: string): void {
    this.selectedSpeciesId.set(id);
  }

  onCardClick(id: string): void {
    this.selectedSpeciesId.set(id);
    if (!this.hasSpecies(id)) {
      this.plantedIds.update((list) => [...list, id]);
    }
  }

  toggleSpecies(id: string): void {
    this.plantedIds.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );
  }

  resetToLawn(): void {
    this.plantedIds.set([]);
  }

  plantFullGuild(): void {
    this.plantedIds.set(SPECIES_LIST.map((s) => s.id));
  }

  foliageColor(speciesId: string, variant: number): string {
    const s = this.season();
    if (s === 'winter') return ['#7b8c82', '#6a7c73', '#8ca095'][variant % 3];
    if (s === 'autumn') {
      return speciesId === 'apple'
        ? ['#cf7b2d', '#de9a35', '#b86227'][variant % 3]
        : ['#c49234', '#ad7d2c', '#d1a843'][variant % 3];
    }
    if (s === 'spring') {
      return ['#5fa852', '#70ba5e', '#4c9445'][variant % 3];
    }
    return ['#3b8244', '#4a944e', '#2f6e39'][variant % 3];
  }
}
