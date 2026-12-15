import { ArrowUpRight, Plus } from 'lucide-react';
import '@/styles/products-showcase.css';
import { products } from '@/config/homepage-checkpoint-b';
import { ScrollReveal } from './ScrollReveal';

function BrowserChrome({ address }: { address: string }) {
  return (
    <div className="products-b__chrome">
      <div className="products-b__browser-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <span>{address}</span>
      <span className="products-b__chrome-lock" aria-hidden="true">•••</span>
    </div>
  );
}

function WhatsFlowDashboard() {
  return (
    <div className="products-b__app products-b__app--whatsflow" aria-hidden="true">
      <aside className="products-b__sidebar">
        <strong>WhatsFlow <span>AI</span></strong>
        <span className="products-b__sidebar-active">Inbox</span>
        <span>Contacts</span>
        <span>Automations</span>
        <span>Campaigns</span>
      </aside>
      <div className="products-b__workspace">
        <header>
          <div>
            <small>WORKSPACE / CONVERSATIONS</small>
            <strong>Customer inbox</strong>
          </div>
          <span className="products-b__concept-dot">Illustrative</span>
        </header>
        <div className="products-b__inbox">
          <div className="products-b__conversation-list">
            <span className="products-b__search">Search conversations</span>
            <div className="products-b__conversation products-b__conversation--active">
              <i>AR</i><span><b>Alex R.</b><small>Could you tell me more?</small></span>
            </div>
            <div className="products-b__conversation">
              <i>MK</i><span><b>Morgan K.</b><small>Thanks for the update.</small></span>
            </div>
            <div className="products-b__conversation">
              <i>JT</i><span><b>Jamie T.</b><small>I have a question.</small></span>
            </div>
          </div>
          <div className="products-b__chat">
            <div className="products-b__chat-heading"><i>AR</i><span><b>Alex R.</b><small>Sample conversation</small></span></div>
            <p className="products-b__message products-b__message--incoming">Hello, I&apos;d like to learn about your services.</p>
            <p className="products-b__message products-b__message--outgoing">Of course. What would you like help with?</p>
            <p className="products-b__message products-b__message--incoming">Could you share more about the options?</p>
            <span className="products-b__reply">Write a reply…</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsuBuddyDashboard() {
  return (
    <div className="products-b__app products-b__app--insubuddy" aria-hidden="true">
      <aside className="products-b__sidebar">
        <strong>InsuBuddy</strong>
        <span className="products-b__sidebar-active">Overview</span>
        <span>Explore options</span>
        <span>My policies</span>
        <span>Renewals</span>
      </aside>
      <div className="products-b__workspace">
        <header>
          <div>
            <small>INSUBUDDY / DISCOVERY</small>
            <strong>Explore coverage</strong>
          </div>
          <span className="products-b__concept-dot">Concept only</span>
        </header>
        <p className="products-b__question">What would you like to explore?</p>
        <div className="products-b__coverage-options">
          <div><i className="products-b__coverage-icon">H</i><b>Health</b><small>Explore coverage</small><span>View details <ArrowUpRight size={12} /></span></div>
          <div><i className="products-b__coverage-icon">L</i><b>Life</b><small>Explore coverage</small><span>View details <ArrowUpRight size={12} /></span></div>
          <div><i className="products-b__coverage-icon">V</i><b>Vehicle</b><small>Explore coverage</small><span>View details <ArrowUpRight size={12} /></span></div>
        </div>
        <div className="products-b__guidance">
          <span>GUIDANCE</span>
          <p>Compare coverage details and review policy information in one place.</p>
        </div>
      </div>
    </div>
  );
}

function ProductPreview({ productId }: { productId: string }) {
  const isWhatsFlow = productId === 'whatsflow-ai';

  return (
    <div
      className={`products-b__visual products-b__visual--${productId}`}
      role="img"
      aria-label={`Illustrative ${isWhatsFlow ? 'WhatsFlow AI customer inbox' : 'InsuBuddy insurance discovery'} interface concept`}
    >
      <span className="products-b__visual-label">
        Illustrative product concept
      </span>
      <div className="products-b__device-stage">
        <div className="products-b__browser">
          <BrowserChrome address={isWhatsFlow ? 'workspace / inbox' : 'workspace / explore'} />
          {isWhatsFlow ? <WhatsFlowDashboard /> : <InsuBuddyDashboard />}
        </div>
        <div className="products-b__phone" aria-hidden="true">
          <div className="products-b__phone-speaker" />
          <div className="products-b__phone-screen">
            {isWhatsFlow ? (
              <>
                <strong>WhatsFlow <span>AI</span></strong>
                <small>Sample inbox</small>
                <p className="products-b__phone-bubble">Hi, how can I help?</p>
                <p className="products-b__phone-bubble products-b__phone-bubble--outgoing">I&apos;d like to know more.</p>
                <span className="products-b__phone-input">Write a message…</span>
              </>
            ) : (
              <>
                <strong>InsuBuddy</strong>
                <small>Explore options</small>
                <p className="products-b__phone-prompt">What do you need help protecting?</p>
                <span className="products-b__phone-option">Health coverage</span>
                <span className="products-b__phone-option">Vehicle coverage</span>
                <span className="products-b__phone-option">Life coverage</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductsShowcaseSection() {
  return (
    <section
      className="products-b"
      id="products"
      aria-labelledby="products-b-heading"
    >
      <div className="section-shell">
        <header className="products-b__header">
          <p className="editorial-label">Our products</p>
          <h2 className="editorial-heading" id="products-b-heading">
            Innovation, built from within.
          </h2>
          <p>
            Explore the intelligent digital products we are developing to
            simplify complex business challenges.
          </p>
        </header>

        <div className="products-b__showcases">
          {products.map((product, index) => (
            <ScrollReveal
              key={product.id}
              delay={index * 0.08}
              className={`products-b__showcase products-b__showcase--${product.id}`}
            >
              <ProductPreview productId={product.id} />
              <article className="products-b__content">
                <p className="products-b__category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="products-b__description">{product.description}</p>
                <p className="products-b__status">
                  <span aria-hidden="true" />
                  {product.status}
                </p>
                <ul className="products-b__capabilities">
                  {product.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
                <div className="products-b__actions">
                  <details className="products-b__details">
                    <summary aria-controls={`product-details-${product.id}`}>
                      Learn more
                      <Plus aria-hidden="true" size={16} strokeWidth={1.8} />
                    </summary>
                    <div id={`product-details-${product.id}`}>
                      <p>{product.disclosure}</p>
                    </div>
                  </details>
                  <a href="#consultation" className="products-b__enquiry">
                    Discuss {product.name}
                    <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <p className="products-b__note">
          Interface previews are original illustrative concepts, not verified
          product screenshots or a statement of public availability.
        </p>
      </div>
    </section>
  );
}
