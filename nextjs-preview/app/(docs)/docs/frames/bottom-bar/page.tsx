import type { Metadata, Viewport } from 'next';
import { PageScripts } from '@/components/PageScripts';

// Source: docs/frames/bottom-bar.html  (preview address /docs/frames/bottom-bar.html)
export const metadata: Metadata = {
  title: "bottom-bar",
};

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add(\"ds-js\");var q=new URLSearchParams(location.search);if(q.get(\"theme\")===\"dark\")document.documentElement.setAttribute(\"data-theme\",\"dark\");if(q.get(\"audit\"))window.addEventListener(\"DOMContentLoaded\",function(){var x=document.createElement(\"script\");x.src=\"../../tools/audit.js\";document.body.appendChild(x)});if(q.get(\"smoke\"))window.addEventListener(\"DOMContentLoaded\",function(){var x=document.createElement(\"script\");x.src=\"../../tools/\"+(q.get(\"smoke\")===\"patterns\"?\"smoke_patterns.js\":\"smoke.js\");document.body.appendChild(x)});if(q.get(\"only\"))document.write(\"<style>.doc-sec{display:none}\"+q.get(\"only\").split(\",\").map(function(n){return \"#\"+n}).join(\",\")+\"{display:block}</style>\")" }} />
      <style href="docs-frames-bottom-bar-0" precedence="default" dangerouslySetInnerHTML={{ __html: "body{margin:0}\n.doc-wrap{max-width:960px;margin:0 auto;padding:var(--space-6) var(--gutter) var(--space-20)}\n.doc-top{display:flex;align-items:center;justify-content:space-between;gap:var(--space-4);padding-bottom:var(--space-4);border-bottom:1px solid var(--border-default)}\n.doc-top h1{margin:0;font-size:var(--fs-lg);line-height:var(--lh-lg);font-weight:var(--fw-sb);letter-spacing:-.02em}\n.doc-nav{display:flex;flex-wrap:wrap;gap:var(--space-2) var(--space-4);margin:var(--space-4) 0 0;padding:0;list-style:none}\n.doc-sec{margin-top:var(--space-12)}\n.doc-sec>h2{display:flex;align-items:baseline;gap:var(--space-3);margin:0 0 var(--space-2);font-size:var(--fs-lg);line-height:var(--lh-lg);font-weight:var(--fw-sb);letter-spacing:-.02em}\n.doc-sec>h2 small{font-size:var(--fs-xs);font-weight:var(--fw-m);color:var(--text-muted)}\n.doc-sec [data-reveal]>h3,.doc-sec>h3{margin:var(--space-6) 0 var(--space-3);font-size:var(--fs-xs);line-height:var(--lh-xs);font-weight:var(--fw-m);color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em}\n.doc-row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-4)}\n.doc-room{min-height:340px}\n.doc-frame{display:block;max-width:100%;border:1px solid var(--border-default);border-radius:var(--rad-card)}\n.doc-inset{padding:0 var(--gutter)}\n.doc-stack{display:flex;flex-direction:column;gap:var(--space-4);max-width:360px}\n.doc-card{max-width:360px;padding:var(--pad);border:1px solid var(--border-default);border-radius:var(--rad-card)}\n.doc-card-wide{max-width:560px}\n.doc-card-wide>*+*{margin-top:var(--space-4)}\n.doc-between{justify-content:space-between}\n.doc-text{max-width:var(--measure);margin:0;font-size:var(--fs-sm);line-height:var(--lh-body);color:var(--text-secondary)}\n.doc-focus{outline:var(--focus-ring);outline-offset:var(--focus-offset)}\n.ds-chips .doc-focus{outline-offset:-2px}\n.doc-focus-input>input{outline:var(--focus-ring);outline-offset:var(--focus-offset);border-color:var(--border-focus);background:var(--bg-surface)}" }} />
      <div className="ds-wrap">
        <p className="ds-prose">
          Page content scrolls behind the bar. The page gets bottom padding the height of the bar, so nothing is hidden.
        </p>
      </div>
      <div className="ds-bottom-bar">
        <div>
          <small data-ds-cycle-mirror="">RELIANCE · NSE</small>
          <b data-ds-mirror="#price">₹1,334.70</b>
        </div>
        <a className="ds-button ds-button--primary" href="#">Buy now</a>
      </div>
      <script dangerouslySetInnerHTML={{ __html: "document.addEventListener('click',function(e){if(e.target.closest('a[href=\"#\"]'))e.preventDefault()});" }} />
      <PageScripts srcs={["/dist/design-system.js"]} />
    </>
  );
}
