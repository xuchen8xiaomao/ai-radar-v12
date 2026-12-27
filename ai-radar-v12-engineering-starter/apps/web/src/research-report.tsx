import type { ReactNode } from 'react';
import { KIND_META, researchDate } from './research';
import type { ProductResearchReport, StoredReport, TechnologyLearningOutcome } from './research';

function Section({ index, title, tone, children, className = '' }: { index: string; title: string; tone?: string; children: ReactNode; className?: string }) {
  return <section className={`kd-paper-section ${className}`}>
    <h3><span className="kd-paper-section-index">{index}</span><span>{title}</span>{tone && <i className="kd-paper-section-rule" aria-hidden="true"/>}</h3>
    <div className="kd-paper-section-body">{children}</div>
  </section>;
}

function BulletList({ items, tone }: { items: string[]; tone?: 'positive' | 'risk' | 'quiet' }) {
  return <ul className={`kd-paper-list${tone ? ' is-' + tone : ''}`}>{items.map((item, index) => <li key={index}><i aria-hidden="true"/><span>{item}</span></li>)}</ul>;
}

function ProductPaper({ data }: { data: ProductResearchReport }) {
  return <>
    <Section index="01" title="产品概览"><p className="kd-paper-lead">{data.overview}</p></Section>
    <Section index="02" title="问题与机会">
      <div className="kd-paper-problem"><strong>{data.problem.statement}</strong><p>{data.problem.context}</p></div>
    </Section>
    <Section index="03" title="目标用户">
      <div className="kd-paper-user-grid">{data.targetUsers.map((user, index) => <div className="kd-paper-user" key={index}>
        <span className="kd-paper-mini-index">{String(index + 1).padStart(2, '0')}</span>
        <h4>{user.segment}</h4><p>{user.need}</p>
      </div>)}</div>
    </Section>
    <Section index="04" title="核心功能">
      <div className="kd-paper-features">{data.coreFeatures.map((feature, index) => <div className="kd-paper-feature" key={index}>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <div><h4>{feature.name}</h4><p>{feature.description}</p></div>
      </div>)}</div>
    </Section>
    <Section index="05" title="商业模式">
      <p>{data.businessModel.summary}</p>
      {data.businessModel.revenueStreams.length > 0 && <div className="kd-paper-streams"><span>可见收入来源</span><div>{data.businessModel.revenueStreams.map((item, index) => <em key={index}>{item}</em>)}</div></div>}
    </Section>
    <Section index="06" title="差异与壁垒"><BulletList items={data.differentiation}/></Section>
    <Section index="07" title="优势与风险" className="kd-paper-split-section">
      <div className="kd-paper-split">
        <div className="kd-paper-split-col is-positive"><h4><i aria-hidden="true">＋</i> 优势与积极信号</h4><BulletList items={data.strengths} tone="positive"/></div>
        <div className="kd-paper-split-col is-risk"><h4><i aria-hidden="true">－</i> 风险与短板</h4><BulletList items={data.risks} tone="risk"/></div>
      </div>
    </Section>
    <Section index="08" title="综合判断"><blockquote className="kd-paper-verdict">{data.conclusion}</blockquote></Section>
    <Section index="09" title="待验证的问题"><ol className="kd-paper-questions">{data.openQuestions.map((item, index) => <li key={index}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}</ol></Section>
  </>;
}

function TechnologyPaper({ data }: { data: TechnologyLearningOutcome }) {
  return <>
    <Section index="01" title="它是什么"><p className="kd-paper-lead">{data.overview}</p></Section>
    <Section index="02" title="为什么出现"><p>{data.problem}</p></Section>
    <Section index="03" title="核心思想"><blockquote className="kd-paper-insight"><span aria-hidden="true">“</span><p>{data.coreIdea}</p></blockquote></Section>
    <Section index="04" title="关键机制">
      <div className="kd-paper-principles">{data.principles.map((principle, index) => <div className="kd-paper-principle" key={index}>
        <div className="kd-paper-principle-rail"><span>{String(index + 1).padStart(2, '0')}</span><i aria-hidden="true"/></div>
        <div><h4>{principle.name}</h4><p>{principle.explanation}</p></div>
      </div>)}</div>
    </Section>
    <Section index="05" title="必懂概念">
      <dl className="kd-paper-glossary">{data.keyConcepts.map((concept, index) => <div key={index}><dt>{concept.term}</dt><dd>{concept.explanation}</dd></div>)}</dl>
    </Section>
    <Section index="06" title="真实应用">
      <div className="kd-paper-apps">{data.applications.map((application, index) => <div className="kd-paper-app" key={index}>
        <h4>{application.scenario}</h4><p>{application.value}</p>
      </div>)}</div>
    </Section>
    <Section index="07" title="局限与边界"><BulletList items={data.limitations} tone="risk"/></Section>
    <Section index="08" title="常见误解">
      <div className="kd-paper-myths">{data.misconceptions.map((item, index) => <div className="kd-paper-myth" key={index}>
        <div className="kd-paper-myth-row is-myth"><span>误解</span><p>{item.myth}</p></div>
        <div className="kd-paper-myth-row is-reality"><span>更准确的理解</span><p>{item.reality}</p></div>
      </div>)}</div>
    </Section>
    <Section index="09" title="学习成果" className="kd-paper-takeaways"><ol>{data.takeaways.map((item, index) => <li key={index}><span aria-hidden="true">✓</span><p>{item}</p></li>)}</ol></Section>
    <Section index="10" title="继续探索"><ol className="kd-paper-questions">{data.nextQuestions.map((item, index) => <li key={index}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}</ol></Section>
  </>;
}

/** The single reading layout for an archived product report or technology learning outcome. */
export function ReportPaper({ report }: { report: StoredReport }) {
  const meta = KIND_META[report.kind];
  const data = report.data;
  const tags = Array.isArray(data.tags) ? data.tags : [];
  return <article className={`kd-paper ${meta.toneClass}`} aria-label={`${meta.reportLabel}：${report.title}`}>
    <header className="kd-paper-head">
      <div className="kd-paper-rule-top"><span><i aria-hidden="true"/> AI RADAR · KNOWLEDGE ARTIFACT</span><span>{meta.reportLabel}</span></div>
      <h2>{report.title}</h2>
      <p className="kd-paper-oneliner">{report.oneLiner}</p>
      <div className="kd-paper-meta">
        <span><small>研究对象</small><strong>{report.subject}</strong></span>
        <span><small>{report.status === 'archived' ? '归档时间' : '生成时间'}</small><strong>{researchDate(report.status === 'archived' ? report.archivedAt || report.updatedAt : report.createdAt)}</strong></span>
        <span><small>证据基础</small><strong>{report.sources.length ? `${report.sources.length} 份资料` : '仅研究对话'}</strong></span>
        <span><small>正文引用</small><strong>{report.citedSourceIds.length} 处</strong></span>
      </div>
      {tags.length > 0 && <div className="kd-paper-tags">{tags.map(tag => <span key={tag}>#{tag}</span>)}</div>}
    </header>
    <div className="kd-paper-body">
      {report.kind === 'product' ? <ProductPaper data={data as ProductResearchReport}/> : <TechnologyPaper data={data as TechnologyLearningOutcome}/>}
    </div>
    <footer className="kd-paper-sources">
      <div className="kd-paper-sources-head"><h3>研究依据</h3><span>{report.sources.length ? `${report.sources.length} 份资料 · ${report.citedSourceIds.length} 份被正文引用` : '本次研究未附加外部资料'}</span></div>
      {report.sources.length > 0 ? <ol>{report.sources.map((source, index) => {
        const cited = report.citedSourceIds.includes(source.id);
        const title = <>{source.title}</>;
        const origin = source.kind === 'url' ? '网页资料' : source.kind === 'article' ? '粘贴文章' : '实时检索';
        return <li key={source.id} className={cited ? 'is-cited' : ''}>
          <span className="kd-paper-source-index">S{index + 1}</span>
          <div><div className="kd-paper-source-title">{source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer">{title}<i aria-hidden="true">↗</i></a> : title}</div><p>{source.excerpt}</p></div>
          <span className="kd-paper-source-kind">{cited ? '正文引用' : origin}{source.publishedDate ? ` · ${source.publishedDate}` : ''}</span>
        </li>;
      })}</ol> : <p className="kd-paper-no-source">这份成果来自与 AI 的讨论，没有附加网页或文章。价格、数据、发布时间等时效性信息，请再用一手来源核实。</p>}
      <div className="kd-paper-disclaimer"><span aria-hidden="true">✦</span><p>由 AI 辅助整理，事实、推断与待验证项已在正文中区分。重要决策请回到原始来源核验。</p></div>
    </footer>
  </article>;
}
