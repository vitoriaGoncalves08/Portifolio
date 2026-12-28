import { Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { DATA } from '../data/portfolio.data';
import { Cmd } from '../shared/cmd';
import { RevealDirective } from '../shared/reveal.directive';
import { TechChip } from '../shared/tech-chip';

/**
 * Serviços: faixa escura com ondas, frase que acende palavra por palavra e uma janela de editor de código
 * (a mesma da aba Pessoal, nas cores do tema do site): explorador com um arquivo por serviço, o arquivo aberto
 * com linhas numeradas (descrição e o que eu entrego, em linhas "+") e, ao lado, a pré-visualização com
 * ícone, número em destaque e a stack.
 */
@Component({
  selector: 'app-services',
  imports: [Cmd, RevealDirective, TechChip],
  template: `
    <section id="services" class="sec wine">
      <div class="wave top" aria-hidden="true"><svg viewBox="0 0 2880 90" preserveAspectRatio="none"><path d="M0 45 Q360 -5 720 45 T1440 45 T2160 45 T2880 45 L2880 0 L0 0 Z" /></svg></div>
      <div class="wave bot" aria-hidden="true"><svg viewBox="0 0 2880 90" preserveAspectRatio="none"><path d="M0 45 Q360 -5 720 45 T1440 45 T2160 45 T2880 45 L2880 0 L0 0 Z" /></svg></div>
      <div class="wrap">
        <p class="statement" [attr.aria-label]="i18n.t('statement')">
          @for (w of words(); track $index) {<span class="w" aria-hidden="true">{{ w }}</span>{{ ' ' }}}
        </p>
        <h2 appReveal>{{ i18n.t('nav_services') }}</h2>
        <app-cmd c="vitoria" a="--help" />

        <!-- mesma janela de editor da aba Pessoal: explorador à esquerda, arquivo aberto com linhas numeradas e pré-visualização -->
        @let s = cur();
        <div class="fx svc-ed" appReveal>
          <div class="fx-bar" aria-hidden="true"><i></i><i></i><i></i><span class="mono">{{ s.file }} — {{ i18n.t('svc_dir') }}</span></div>
          <div class="fx-body">
            <div class="fx-act" aria-hidden="true">
              <svg class="on" viewBox="0 0 24 24"><path d="M14 3v5h5 M6 3h8l5 5v13H6z"/></svg>
              <svg viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z M15.5 15.5L20 20"/></svg>
              <svg viewBox="0 0 24 24"><path [attr.d]="branch"/></svg>
            </div>
            <div class="fx-side mono" role="tablist" aria-orientation="vertical" [attr.aria-label]="i18n.t('nav_services')">
              <span class="fx-sh" aria-hidden="true">{{ i18n.t('fx_explorer') }}</span>
              <span class="fx-root" aria-hidden="true"><svg class="chev open" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>{{ i18n.t('svc_dir') }}</span>
              @for (f of data.services; track f.file; let i = $index) {
                <button type="button" role="tab" [id]="'svc-tab-' + i" aria-controls="svc-pane" [class.on]="sel() === i"
                        [attr.aria-selected]="sel() === i" [attr.tabindex]="sel() === i ? 0 : -1"
                        (click)="sel.set(i)" (keydown.arrowdown)="move(1)" (keydown.arrowup)="move(-1)"
                        (keydown.arrowright)="move(1)" (keydown.arrowleft)="move(-1)">
                  <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icon(f.file)"/></svg>
                  <span>{{ f.file }}</span>
                </button>
              }
            </div>
            <div class="fx-main" role="tabpanel" id="svc-pane" [attr.aria-labelledby]="'svc-tab-' + sel()">
              <div class="fx-tabs mono" aria-hidden="true"><span class="on"><b class="md">M↓</b>{{ s.file }}<i>×</i></span></div>
              <div class="fx-crumb mono" aria-hidden="true">{{ i18n.t('svc_dir') }} <i>›</i> {{ s.file }}</div>
              <div class="fx-split">
                <ol class="fx-code mono">
                  <li><span class="t-h"># </span><span class="t-hx">{{ i18n.tr(s.t) }}</span></li>
                  <li></li>
                  <li>{{ i18n.tr(s.d) }}</li>
                  <li></li>
                  <li><span class="t-h">## </span><span class="t-hx">{{ i18n.t('svc_deliver') }}</span></li>
                  @for (r of s.res ?? []; track $index) {
                    <li><span class="t-m">+ </span>{{ i18n.tr(r) }}</li>
                  }
                </ol>
                <div class="fx-view svc-view">
                  <span class="fx-vh mono" aria-hidden="true">{{ i18n.t('fx_preview') }}</span>
                  <div class="svc-hero">
                    <svg class="big" viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icon(s.file)"/></svg>
                    <h3>{{ i18n.tr(s.t) }}</h3>
                  </div>
                  @if (s.m) {
                    <div class="svc-metric"><b>{{ s.m.n }}</b><span>{{ i18n.tr(s.m.l) }}</span></div>
                  }
                  @if (s.stack?.length) {
                    <div>
                      <span class="mono svc-k">// stack</span>
                      <div class="chips">@for (t of s.stack; track t) {<app-tech-chip [name]="t" />}</div>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
          <div class="fx-status mono" aria-hidden="true">
            <span><svg viewBox="0 0 24 24"><path [attr.d]="branch"/></svg>main</span>
            <span class="sp"></span><span>Ln {{ 5 + (s.res?.length ?? 0) }}, Col 1</span><span>UTF-8</span><span>Markdown</span>
          </div>
        </div>
      </div>
    </section>`,
})
export class Services {
  protected readonly i18n = inject(I18nService);
  protected readonly data = DATA;
  protected readonly words = computed(() => this.i18n.t('statement').split(' '));
  /** serviço aberto no "editor" */
  protected readonly sel = signal(0);
  protected readonly cur = computed(() => DATA.services[this.sel()]);

  protected readonly branch = 'M7 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M7 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M17 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M7 8v8 M17 10c0 3-4 3-8 6';

  /** ícone de cada serviço no explorador (traço 24x24) */
  protected icon(file = ''): string {
    return ({
      'back-end.md': 'M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01 M12 7h4 M12 17h4',
      'front-end.md': 'M3 5h18v14H3z M3 9h18 M8 9v10 M11 13h6 M11 16h4',
      'landing-pages.md': 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
      'ux-ui.md': 'M12 3l7 7-4 9H9l-4-9z M12 3v7 M12 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M9 21h6',
    } as Record<string, string>)[file] ?? 'M14 3v5h5 M6 3h8l5 5v13H6z';
  }

  protected move(step: number): void {
    const n = DATA.services.length;
    const i = (this.sel() + step + n) % n;
    this.sel.set(i);
    document.getElementById('svc-tab-' + i)?.focus();
  }
}
