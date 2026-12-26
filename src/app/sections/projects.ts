import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { norm } from '../core/assistant/text';
import { I18nService } from '../core/i18n.service';
import { ScrollFxService } from '../core/scroll-fx.service';
import { UiBusService } from '../core/ui-bus.service';
import { DATA } from '../data/portfolio.data';
import { Project } from '../models/portfolio.models';
import { Gallery } from '../shared/gallery';
import { Cmd } from '../shared/cmd';
import { RevealDirective } from '../shared/reveal.directive';
import { TechChip, techIconUrl } from '../shared/tech-chip';

/** gradientes de fundo das vitrines (um por projeto, em ciclo) */
const GRADIENTS: [string, string, string][] = [['#55524a', '#171715', '#d9d4c7'], ['#8a7d63', '#1d1a14', '#e8d9b9'], ['#3f4857', '#0f1217', '#c9d3e3'], ['#6a5d52', '#181512', '#e3d2c4']];

/**
 * Projetos: filtros na lateral (fixos ao rolar) — busca digitável (nome, descrição, categoria, tag — sem acento), filtros por
 * categoria e por tecnologia (combinados), cards grandes e modal com o estudo de caso.
 */
@Component({
  selector: 'app-projects',
  imports: [Cmd, Gallery, NgTemplateOutlet, RevealDirective, TechChip],
  template: `
    <section id="projects" class="sec">
      <div class="wrap">
        <h2 appReveal>{{ i18n.t('nav_projects') }}</h2>
        <app-cmd c="ls" [a]="i18n.t('cmd_projects')" />

        <div class="proj-layout">
        <aside class="proj-side" appReveal>
          <label class="search"><span class="sr-only">{{ i18n.t('search_ph') }}</span>
            <input type="search" autocomplete="off" [placeholder]="i18n.t('search_ph')"
                   [value]="query()" (input)="query.set($any($event.target).value)" /></label>
          <div class="fgroup">
            <h4 class="mono">{{ i18n.t('f_cat') }}</h4>
            <div class="filters" role="group">
              @for (c of categories; track c) {
                <button type="button" [class.on]="cat() === c" [attr.aria-pressed]="cat() === c" (click)="cat.set(c)">
                  {{ c === 'all' ? i18n.t('all') : c }}</button>
              }
            </div>
          </div>
          <div class="fgroup">
            <h4 class="mono">{{ i18n.t('f_tech') }}</h4>
            <div class="filters" role="group">
              @for (t of tags; track t) {
                <button type="button" [class.on]="tagSel().has(t)" [attr.aria-pressed]="tagSel().has(t)" (click)="toggleTag(t)">
                  @if (icon(t)) {<img [src]="icon(t)" alt="" loading="lazy" />}{{ t }}</button>
              }
            </div>
          </div>
          <button type="button" class="btn small" (click)="clear()">{{ i18n.t('clear') }}</button>
        </aside>

        <div>
        <p class="count mono" aria-live="polite">{{ list().length }} / {{ all.length }} {{ i18n.t('found') }}</p>
        <div class="cards proj-grid">
          @for (p of list(); track p.id; let i = $index) {
            @if (p.status === 'wip') {
              <!-- em construção: card mais apagado, só a vitrine e o resumo, sem modal -->
              <article class="card proj-card wip" appReveal="item" [revealIndex]="i">
                <ng-container *ngTemplateOutlet="shot; context: { $implicit: p }" />
                <ng-container *ngTemplateOutlet="cardBody; context: { $implicit: p, wip: true }" />
              </article>
            } @else {
              <button type="button" class="card click proj-card" appReveal="item" [revealIndex]="i" (click)="open(p)">
                <ng-container *ngTemplateOutlet="shot; context: { $implicit: p }" />
                <ng-container *ngTemplateOutlet="cardBody; context: { $implicit: p, wip: false }" />
              </button>
            }
          } @empty {
            <p class="empty" style="grid-column:1/-1">{{ i18n.t('no_results') }}</p>
          }
        </div>
        </div>
        </div>
      </div>
    </section>

    <ng-template #cardBody let-p let-wip="wip">
      <div class="body">
        <h3>{{ p.title }}</h3>
        <p>{{ i18n.tr(p.desc) }}</p>
        <div class="chips">@for (t of p.tags; track t) {<app-tech-chip [name]="t" />}</div>
        @if (wip) {<span class="more wip-more">{{ i18n.t('proj_wip') }}<i aria-hidden="true"></i></span>}
        @else {<span class="more">{{ i18n.t('more') }}</span>}
      </div>
    </ng-template>

    <!-- vitrine (fundo colorido + janela de navegador com a imagem do projeto ou uma ilustração animada) -->
    <ng-template #shot let-p>
      <div class="shot" [class.wip]="p.status === 'wip'" [style.--g1]="grad(p)[0]" [style.--g2]="grad(p)[1]" [style.--g3]="grad(p)[2]">
        @if (p.status === 'wip') {<span class="wip-badge mono"><i aria-hidden="true"></i>{{ i18n.t('proj_wip') }}</span>}
        <i class="blob b1"></i><i class="blob b2"></i>
        <span class="cat">{{ p.cat }}</span>
        <div class="mock">
          <div class="bar"><b></b><b></b><b></b><em>{{ p.id }}.dev</em></div>
          <div class="scr" [class.has-art]="!p.img && p.art">
            @if (p.img) {<img [src]="p.img" alt="" loading="lazy" />}
            @else if (p.art) {<ng-container *ngTemplateOutlet="art; context: { $implicit: p.art }" />}
          </div>
        </div>
      </div>
    </ng-template>

    <!-- ilustrações animadas (SVG + CSS); a cor de destaque é --g3, o brilho do projeto -->
    <ng-template #art let-a>
      @switch (a) {
        @case ('flow') {
          <!-- conciliação: eventos saindo do banco, passando pelo Kafka e chegando conciliados (ou com divergência) -->
          <svg class="art art-flow" viewBox="0 0 320 180" aria-hidden="true">
            <path class="wire" d="M62 60 C110 60 120 90 150 90" /><path class="wire" d="M62 120 C110 120 120 90 150 90" />
            <path class="wire" d="M210 90 C236 90 240 60 262 60" /><path class="wire" d="M210 90 C236 90 240 120 262 120" />
            <rect class="node" x="14" y="44" width="48" height="32" rx="8" /><text x="38" y="64">BANCO</text>
            <rect class="node" x="14" y="104" width="48" height="32" rx="8" /><text x="38" y="124">PIX</text>
            <rect class="node hub" x="150" y="70" width="60" height="40" rx="10" /><text x="180" y="94">KAFKA</text>
            <rect class="node ok" x="262" y="44" width="46" height="32" rx="8" /><text x="285" y="64">OK</text>
            <rect class="node warn" x="262" y="104" width="46" height="32" rx="8" /><text x="285" y="124">≠</text>
            <circle class="pkt" r="4"><animateMotion dur="2.4s" repeatCount="indefinite" path="M62 60 C110 60 120 90 150 90 L210 90 C236 90 240 60 262 60" /></circle>
            <circle class="pkt" r="4"><animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M62 120 C110 120 120 90 150 90 L210 90 C236 90 240 60 262 60" /></circle>
            <circle class="pkt bad" r="4"><animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path="M62 60 C110 60 120 90 150 90 L210 90 C236 90 240 120 262 120" /></circle>
          </svg>
        }
        @case ('blocks') {
          <!-- design system: componentes aparecendo e se encaixando numa grade -->
          <div class="art art-blocks" aria-hidden="true">
            <i class="b-btn"></i><i class="b-btn ghost"></i><i class="b-toggle"></i>
            <i class="b-input"></i><i class="b-chip"></i><i class="b-chip"></i>
            <i class="b-card"></i><i class="b-swatch"></i><i class="b-swatch"></i><i class="b-swatch"></i>
          </div>
        }
        @case ('chart') {
          <!-- saúde dos serviços: latência se desenhando e barras de erro pulsando -->
          <svg class="art art-chart" viewBox="0 0 320 180" aria-hidden="true">
            <g class="grid"><line x1="20" y1="40" x2="300" y2="40" /><line x1="20" y1="80" x2="300" y2="80" /><line x1="20" y1="120" x2="300" y2="120" /></g>
            <g class="bars"><rect x="34" y="132" width="14" height="24" /><rect x="74" y="140" width="14" height="16" /><rect x="114" y="124" width="14" height="32" /><rect x="154" y="136" width="14" height="20" /><rect x="194" y="128" width="14" height="28" /><rect x="234" y="142" width="14" height="14" /><rect x="274" y="134" width="14" height="22" /></g>
            <polyline class="line" points="20,98 60,84 100,92 140,58 180,70 220,46 260,60 300,36" />
            <circle class="dot" cx="300" cy="36" r="5" />
            <text class="lbl" x="22" y="28">p95 · 120ms</text>
          </svg>
        }
        @case ('saga') {
          <!-- SAGA orquestrado: o orquestrador manda comandos aos serviços; um falha e a compensação volta -->
          <svg class="art art-saga" viewBox="0 0 320 180" aria-hidden="true">
            <path class="wire" d="M125 84 C100 70 96 52 84 46" /><path class="wire" d="M125 96 C100 110 96 128 84 134" />
            <path class="wire" d="M195 84 C220 70 224 52 236 46" /><path class="wire" d="M195 96 C220 110 224 128 236 134" />
            <path class="comp" d="M236 134 C214 150 180 140 168 110" />
            <rect class="node" x="14" y="30" width="70" height="32" rx="8" /><text x="49" y="50">PEDIDO</text>
            <rect class="node" x="14" y="118" width="70" height="32" rx="8" /><text x="49" y="138">ESTOQUE</text>
            <rect class="node" x="236" y="30" width="70" height="32" rx="8" /><text x="271" y="50">PAGAMENTO</text>
            <rect class="node fail" x="236" y="118" width="70" height="32" rx="8" /><text x="271" y="138">ENVIO</text>
            <rect class="node hub" x="125" y="70" width="70" height="40" rx="10" /><text x="160" y="88">SAGA</text><text class="sub" x="160" y="100">orquestrador</text>
            <circle class="pkt" r="4"><animateMotion dur="3.2s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.25;1" calcMode="linear" path="M125 84 C100 70 96 52 84 46" /></circle>
            <circle class="pkt" r="4"><animateMotion dur="3.2s" begin=".8s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.25;1" calcMode="linear" path="M125 96 C100 110 96 128 84 134" /></circle>
            <circle class="pkt" r="4"><animateMotion dur="3.2s" begin="1.6s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.25;1" calcMode="linear" path="M195 84 C220 70 224 52 236 46" /></circle>
            <circle class="pkt bad" r="4"><animateMotion dur="3.2s" begin="2.4s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.25;1" calcMode="linear" path="M236 134 C214 150 180 140 168 110" /></circle>
          </svg>
        }
        @case ('mfe') {
          <!-- micro-frontends: o shell carrega e cada módulo remoto entra na sua área -->
          <div class="art art-mfe" aria-hidden="true">
            <span class="m-shell mono">shell</span>
            <span class="m-menu mono">menu</span>
            <span class="m-main mono">catálogo</span>
            <span class="m-side mono">carrinho</span>
            <span class="m-foot mono">checkout</span>
          </div>
        }
        @case ('patterns') {
          <!-- padrões de projeto: classes UML acendendo uma a uma -->
          <svg class="art art-patterns" viewBox="0 0 320 180" aria-hidden="true">
            <path class="rel" d="M160 66 L160 84 M64 84 L256 84 M64 84 L64 104 M160 84 L160 104 M256 84 L256 104" />
            <path class="tri" d="M154 72 L160 62 L166 72 Z" />
            <g class="cls c1"><rect x="112" y="14" width="96" height="48" rx="6" /><text class="st" x="160" y="29">«interface»</text><text x="160" y="42">Strategy</text><line x1="112" y1="49" x2="208" y2="49" /></g>
            <g class="cls c2"><rect x="16" y="104" width="96" height="52" rx="6" /><text x="64" y="122">Observer</text><line x1="16" y1="130" x2="112" y2="130" /><line class="m" x1="28" y1="142" x2="92" y2="142" /></g>
            <g class="cls c3"><rect x="112" y="104" width="96" height="52" rx="6" /><text x="160" y="122">Factory</text><line x1="112" y1="130" x2="208" y2="130" /><line class="m" x1="124" y1="142" x2="180" y2="142" /></g>
            <g class="cls c4"><rect x="208" y="104" width="96" height="52" rx="6" /><text x="256" y="122">Singleton</text><line x1="208" y1="130" x2="304" y2="130" /><line class="m" x1="220" y1="142" x2="290" y2="142" /></g>
          </svg>
        }
        @case ('route') {
          <!-- passeios: rota tracejada se desenhando até o destino -->
          <svg class="art art-route" viewBox="0 0 320 180" aria-hidden="true">
            <path class="land" d="M0 140 C60 120 90 150 150 132 C210 114 250 140 320 120 L320 180 L0 180 Z" />
            <path class="road" d="M40 150 C70 90 120 140 160 96 C200 52 240 104 276 52" />
            <circle class="stop" cx="40" cy="150" r="6" /><circle class="stop" cx="160" cy="96" r="5" />
            <g class="pin"><path d="M276 52 c-10 0 -16 -8 -16 -16 a16 16 0 0 1 32 0 c0 8 -6 16 -16 16 z" /><circle cx="276" cy="36" r="5" /></g>
          </svg>
        }
      }
    </ng-template>

    <dialog #dlg class="modal" (click)="$event.target === dlg ? dlg.close() : null">
      <button type="button" class="close" aria-label="Fechar" (click)="dlg.close()">✕</button>
      @if (selected(); as p) {
        @if (selectedGallery().length) {
          <app-gallery [images]="selectedGallery()" [title]="p.title" />
        } @else {
          <div class="m-shot"><ng-container *ngTemplateOutlet="shot; context: { $implicit: p }" /></div>
        }
        <div class="m-in">
          <h3 style="margin-top:0">{{ p.title }}</h3>
          <div class="chips">@for (t of p.tags; track t) {<app-tech-chip [name]="t" />}</div>
          <h4>{{ i18n.t('m_problem') }}</h4><p>{{ i18n.tr(p.problem) }}</p>
          <h4>{{ i18n.t('m_solution') }}</h4><p>{{ i18n.tr(p.solution) }}</p>
          <h4>{{ i18n.t('m_arch') }}</h4><p>{{ i18n.tr(p.arch) }}</p>
          <h4>{{ i18n.t('m_challenges') }}</h4><p>{{ i18n.tr(p.challenges) }}</p>
          <h4>{{ i18n.t('m_result') }}</h4><p>{{ i18n.tr(p.result) }}</p>
          <div class="links">
            @if (p.demo) {<a class="btn primary" [href]="p.demo" target="_blank" rel="noopener">{{ i18n.t('m_demo') }}</a>}
            @if (p.code) {<a class="btn" [href]="p.code" target="_blank" rel="noopener">{{ i18n.t('m_code') }}</a>}
          </div>
        </div>
      }
    </dialog>`,
})
export class Projects {
  protected readonly i18n = inject(I18nService);
  private readonly fx = inject(ScrollFxService);
  private readonly bus = inject(UiBusService);
  protected readonly all = DATA.projects;
  protected readonly categories = ['all', ...new Set(DATA.projects.map((p) => p.cat))];
  /** só as tecnologias principais (DATA.projectFilterTags) que aparecem em algum projeto; as outras ficam só nos cards */
  protected readonly tags = DATA.projectFilterTags.filter((t) => DATA.projects.some((p) => p.tags.includes(t)));

  protected readonly query = signal('');
  protected readonly cat = signal('all');
  protected readonly tagSel = signal(new Set<string>());
  protected readonly selected = signal<Project | null>(null);
  protected readonly modal = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');

  protected readonly list = computed(() => {
    const words = norm(this.query()).split(/\s+/).filter(Boolean);
    const cat = this.cat();
    const sel = this.tagSel();
    return this.all.filter((p) => {
      if (cat !== 'all' && p.cat !== cat) return false;
      for (const t of sel) if (!p.tags.includes(t)) return false;
      const hay = norm([p.title, this.i18n.tr(p.desc), p.cat, p.tags.join(' ')].join(' '));
      return words.every((w) => hay.includes(w));
    });
  });

  constructor() {
    // o chat "Dúvidas?" pode pedir para abrir um projeto
    effect(() => {
      const id = this.bus.openProject();
      const p = id && this.all.find((x) => x.id === id);
      if (p) {
        this.open(p);
        this.bus.openProject.set(null);
      }
    });
    // depois de filtrar, recalcula o parallax das vitrines
    effect(() => {
      this.list();
      this.fx.refresh();
    });
  }

  protected icon = techIconUrl;
  /** cores da vitrine: as do projeto (p.tone, combinando com a imagem) ou um tom neutro */
  protected grad = (p: Project) => p.tone ?? GRADIENTS[this.all.indexOf(p) % GRADIENTS.length];

  protected toggleTag(t: string): void {
    const next = new Set(this.tagSel());
    next.has(t) ? next.delete(t) : next.add(t);
    this.tagSel.set(next);
  }

  protected clear(): void {
    this.query.set('');
    this.cat.set('all');
    this.tagSel.set(new Set());
  }

  /** todas as imagens do projeto aberto: a principal + as extras */
  protected readonly selectedGallery = computed(() => {
    const p = this.selected();
    return p ? [p.img, ...(p.imgs ?? [])].filter((x): x is string => !!x) : [];
  });

  protected open(p: Project): void {
    this.selected.set(p);
    this.modal().nativeElement.showModal();
  }
}
