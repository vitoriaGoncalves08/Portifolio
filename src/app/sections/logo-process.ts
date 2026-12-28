import { Component, DestroyRef, effect, inject, input, signal, untracked } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { Localized } from '../models/portfolio.models';
import { LOGO_GEO } from '../shared/logo-geometry';
import { Cmd } from '../shared/cmd';

interface Step { hash: string; v: string; tool: Localized; t: Localized; d: Localized; }

/** etapas da construção da logo, como um histórico de commits do arquivo logo.svg */
const STEPS: Step[] = [
  { hash: 'e3b1a07', v: '0.1', tool: { pt: '✎ lápis', en: '✎ pencil', es: '✎ lápiz' },
    t: { pt: 'Esboço', en: 'Sketch', es: 'Boceto' },
    d: { pt: 'Primeiros traços à mão: o v, o g e o p empilhados, testando como uma letra encaixa na outra.',
         en: 'First strokes by hand: v, g and p stacked, testing how one letter fits into the other.',
         es: 'Primeros trazos a mano: la v, la g y la p apiladas, probando cómo una letra encaja en la otra.' } },
  { hash: '9c4f2d1', v: '0.2', tool: { pt: '# grade', en: '# grid', es: '# cuadrícula' },
    t: { pt: 'Grade e proporções', en: 'Grid & proportions', es: 'Cuadrícula y proporciones' },
    d: { pt: 'Linhas-guia, círculos e diagonais para alinhar as curvas do g e do p e o ângulo do v.',
         en: 'Guide lines, circles and diagonals to align the curves of g and p and the angle of v.',
         es: 'Líneas guía, círculos y diagonales para alinear las curvas de la g y la p y el ángulo de la v.' } },
  { hash: '5a8e0b3', v: '0.3', tool: { pt: '✒ caneta', en: '✒ pen', es: '✒ pluma' },
    t: { pt: 'Vetorização', en: 'Vectorizing', es: 'Vectorización' },
    d: { pt: 'Cada linha redesenhada com a caneta: pontos de âncora e alças no lugar certo, sem atalhos.',
         en: 'Every line redrawn with the pen tool: anchor points and handles in the right place, no shortcuts.',
         es: 'Cada línea redibujada con la pluma: puntos de anclaje y manejadores en su lugar, sin atajos.' } },
  { hash: '71d9c6f', v: '0.4', tool: { pt: '■ preenchimento', en: '■ fill', es: '■ relleno' },
    t: { pt: 'Formas', en: 'Shapes', es: 'Formas' },
    d: { pt: 'Os contornos viram formas cheias, e a peça que liga o g ao p ganha peso próprio.',
         en: 'Outlines become solid shapes, and the piece linking g to p gets its own weight.',
         es: 'Los contornos se vuelven formas llenas, y la pieza que une la g con la p gana peso propio.' } },
  { hash: 'c02f4e8', v: '1.0', tool: { pt: '● cor', en: '● color', es: '● color' },
    t: { pt: 'Cor e versões', en: 'Color & versions', es: 'Color y versiones' },
    d: { pt: 'O v e o encaixe na cor de destaque, o g e o p em cinza, e versões para fundo claro e escuro.',
         en: 'The v and the link in the accent color, g and p in gray, plus versions for light and dark backgrounds.',
         es: 'La v y el encaje en el color de acento, la g y la p en gris, y versiones para fondo claro y oscuro.' } },
];

/**
 * "Do papel ao vetor": como a logo VGP foi construída, contada como `git log --follow logo.svg`.
 * À esquerda os commits (etapas); à direita uma prancheta que mostra a logo naquela etapa:
 * esboço a lápis → grade e linhas-guia → vetor com âncoras e alças → formas → cor e versões.
 * Fica dentro do Sobre, recolhida: o botão "Do papel ao vetor" do Sobre abre este painel para baixo.
 * Ao abrir, passa sozinho pelas etapas até a pessoa clicar numa etapa; o botão "animar" recomeça.
 * Passar o mouse não pausa: ao abrir, a página rola e o cursor costuma cair sobre a lista, o que travava na etapa 1.
 */
@Component({
  selector: 'app-logo-process',
  imports: [Cmd],
  host: { class: 'logo-process', '[class.open]': 'open()' },
  template: `
        <div class="lp-body" id="lp-body" role="region" [attr.aria-label]="i18n.t('lp_title')" [attr.inert]="open() ? null : ''">
        <div class="lp-inner">
        <div class="lp-panel">
          <div class="lp-head">
            <h3>{{ i18n.t('lp_title') }}</h3>
            <app-cmd c="git log --follow" a="logo.svg" />
            <p class="lp-lead">{{ i18n.t('lp_lead') }}</p>
          </div>
        <div class="lp">
          <ol class="lp-log" role="tablist" [attr.aria-label]="i18n.t('lp_title')">
            @for (s of steps; track s.hash; let i = $index) {
              <li>
                <button type="button" role="tab" [id]="'lp-tab-' + i" aria-controls="lp-board"
                        [attr.aria-selected]="step() === i" [attr.tabindex]="step() === i ? 0 : -1" [class.done]="i < step()"
                        (click)="go(i)" (keydown.arrowdown)="move(1)" (keydown.arrowup)="move(-1)">
                  <span class="lp-node" aria-hidden="true"></span>
                  <span class="lp-row mono"><b>{{ s.hash }}</b><em>v{{ s.v }}</em></span>
                  <strong>{{ i18n.tr(s.t) }}</strong>
                  <span class="lp-d">{{ i18n.tr(s.d) }}</span>
                </button>
              </li>
            }
          </ol>

          <figure class="lp-board" id="lp-board" role="tabpanel" [attr.aria-labelledby]="'lp-tab-' + step()" [attr.data-step]="step()">
            <div class="lp-top mono">
              <span aria-hidden="true">logo.svg</span>
              <span class="lp-tool" aria-hidden="true">{{ i18n.tr(steps[step()].tool) }}</span>
              <span>{{ step() + 1 }}/{{ steps.length }}</span>
              @if (!playing()) {
                <button type="button" class="lp-play" (click)="play()">▶ {{ i18n.t('lp_play') }}</button>
              }
            </div>
            <div class="lp-canvas">
              <svg [attr.viewBox]="'0 0 ' + geo.w + ' ' + geo.h" role="img" [attr.aria-label]="'Logo VGP — ' + i18n.tr(steps[step()].t)">
                <defs>
                  <filter id="lp-pencil" x="-5%" y="-5%" width="110%" height="110%">
                    <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="1" seed="4" />
                    <feDisplacementMap in="SourceGraphic" scale="1.4" />
                  </filter>
                  <!-- esconde os contornos do g/p que ficam por baixo da peça roxa (evita linhas sobrepostas) -->
                  <mask id="lp-cut" maskUnits="userSpaceOnUse" x="0" y="0" [attr.width]="geo.w" [attr.height]="geo.h">
                    <rect [attr.width]="geo.w" [attr.height]="geo.h" fill="#fff" />
                    <path [attr.d]="geo.vg.d" fill="#000" stroke="#000" stroke-width="3" />
                  </mask>
                </defs>
                <!-- linhas-guia (etapa 2) -->
                <g class="lp-guides">
                  <line x1="0" y1="22" [attr.x2]="geo.w" y2="22" /><line x1="0" y1="168" [attr.x2]="geo.w" y2="168" />
                  <line x1="0" y1="240" [attr.x2]="geo.w" y2="240" /><line x1="0" y1="375" [attr.x2]="geo.w" y2="375" />
                  <line x1="146" y1="0" x2="146" [attr.y2]="geo.h" /><line x1="301" y1="0" x2="301" [attr.y2]="geo.h" />
                  <line class="diag" x1="15" y1="22" x2="69" y2="165" /><line class="diag" x1="151" y1="22" x2="98" y2="165" />
                  <circle cx="224" cy="94" r="76" /><circle cx="224" cy="268" r="62" />
                  <circle class="dot" cx="224" cy="94" r="2.5" /><circle class="dot" cx="224" cy="268" r="2.5" />
                </g>
                <!-- formas (vetor e preenchimento) -->
                <g class="lp-shapes">
                  <path class="sh-gp" fill-rule="evenodd" mask="url(#lp-cut)" [attr.d]="geo.gp.d" />
                  <path class="sh-vg" fill-rule="evenodd" [attr.d]="geo.vg.d" />
                </g>
                <!-- esboço a lápis (etapa 1) -->
                <g class="lp-sketch" filter="url(#lp-pencil)">
                  <path pathLength="1" mask="url(#lp-cut)" [attr.d]="geo.gp.d" /><path pathLength="1" [attr.d]="geo.vg.d" />
                </g>
                <!-- âncoras e alças (etapa 3) -->
                <g class="lp-anchors">
                  @for (h of handles; track $index) {
                    <line [attr.x1]="h[0]" [attr.y1]="h[1]" [attr.x2]="h[2]" [attr.y2]="h[3]" />
                    <circle [attr.cx]="h[0]" [attr.cy]="h[1]" r="2" /><circle [attr.cx]="h[2]" [attr.cy]="h[3]" r="2" />
                  }
                  @for (a of anchors; track $index) {<rect [attr.x]="a[0] - 2.6" [attr.y]="a[1] - 2.6" width="5.2" height="5.2" />}
                </g>
              </svg>
              <!-- versões para fundo claro e escuro (etapa 5) -->
              <div class="lp-vers" aria-hidden="true">
                @for (v of ['claro', 'escuro']; track v) {
                  <span class="lp-ver" [class.dark]="v === 'escuro'">
                    <svg [attr.viewBox]="'0 0 ' + geo.w + ' ' + geo.h">
                      <path class="sh-gp" fill-rule="evenodd" [attr.d]="geo.gp.d" /><path class="sh-vg" fill-rule="evenodd" [attr.d]="geo.vg.d" />
                    </svg>
                  </span>
                }
              </div>
            </div>
            <figcaption class="lp-meta mono">
              <span>{{ anchors.length }} {{ i18n.t('lp_anchors') }}</span>
              <span>2 {{ i18n.t('lp_colors') }}</span>
              <span>100% {{ i18n.t('lp_vector') }}</span>
            </figcaption>
          </figure>
        </div>
        </div>
        </div>
        </div>`,
})
export class LogoProcess {
  protected readonly i18n = inject(I18nService);
  protected readonly steps = STEPS;
  protected readonly geo = LOGO_GEO;
  protected readonly anchors = [...LOGO_GEO.vg.anchors, ...LOGO_GEO.gp.anchors];
  protected readonly handles = [...LOGO_GEO.vg.handles, ...LOGO_GEO.gp.handles];
  protected readonly step = signal(0);
  /** aberto pelo botão do Sobre */
  readonly open = input(false);
  private timer: ReturnType<typeof setInterval> | null = null;
  /** passando sozinho pelas etapas */
  protected readonly playing = signal(false);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.pause());
    // ao abrir, recomeça do esboço e passa sozinho pelas etapas; ao fechar, para
    effect(() => {
      const open = this.open();
      untracked(() => {
        this.pause();
        if (!open) return;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          this.step.set(STEPS.length - 1);
          return;
        }
        this.play();
      });
    });
  }

  /** recomeça do esboço e passa sozinho pelas etapas (só para quando a pessoa escolhe uma etapa) */
  protected play(): void {
    this.pause();
    this.step.set(0);
    this.playing.set(true);
    this.timer = setInterval(() => this.step.update((s) => (s + 1) % STEPS.length), 1500);
  }

  /** para a passagem automática (quando a pessoa interage) */
  protected pause(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.playing.set(false);
  }

  protected go(i: number): void {
    this.pause();
    this.step.set(i);
  }

  protected move(d: number): void {
    const i = (this.step() + d + STEPS.length) % STEPS.length;
    this.go(i);
    document.getElementById('lp-tab-' + i)?.focus();
  }
}
