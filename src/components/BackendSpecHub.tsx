import React, { useState } from 'react';
import { Code, Database, Server, ShieldCheck, Copy, Check, Terminal, FileCode, Layers } from 'lucide-react';
import { MYSQL_SCHEMA_DDL, SPRING_BOOT_SNIPPETS, REST_API_SPECS } from '../data/springBootSpecs';

export const BackendSpecHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'mysql' | 'java' | 'rest'>('architecture');
  const [selectedJavaSnippet, setSelectedJavaSnippet] = useState<string>('SecurityConfig.java');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div id="backend-spec-hub-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn text-[#121214]">
      
      {/* Header */}
      <div className="border-b border-stone-200 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-stone-900 text-stone-200 text-xs font-mono rounded-none mb-2">
              <Server className="w-3.5 h-3.5 text-emerald-400" />
              <span>Production Architecture Specification</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#121214]">
              Java Spring Boot 3 & MySQL Architecture Suite
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 font-light mt-1 max-w-3xl">
              Complete blueprint for Spring Security JWT authentication, JPA 3.x domain models, MySQL 8.0 DDL relational schema, and RESTful microservices.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold">
              Spring Boot 3.3.0 &bull; Java 21
            </span>
            <span className="text-xs font-mono px-3 py-1 bg-sky-100 text-sky-800 border border-sky-300 font-semibold">
              MySQL 8.0 InnoDB
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 mt-6 border-b border-stone-200 overflow-x-auto">
          {[
            { id: 'architecture', label: 'Architecture Overview', icon: Layers },
            { id: 'mysql', label: 'MySQL Schema DDL', icon: Database },
            { id: 'java', label: 'Java Spring Source Code', icon: FileCode },
            { id: 'rest', label: 'REST API Catalog', icon: Terminal }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-xs uppercase tracking-wider font-mono font-medium flex items-center space-x-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#121214] text-[#121214] font-bold bg-white'
                    : 'border-transparent text-stone-500 hover:text-black'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: ARCHITECTURE OVERVIEW */}
      {activeTab === 'architecture' && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Architecture Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 bg-white border border-stone-200 space-y-3">
              <div className="w-10 h-10 bg-stone-900 text-white flex items-center justify-center font-mono font-bold">
                01
              </div>
              <h3 className="font-serif text-lg font-medium">Security & IAM Tier</h3>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Spring Security 6.x stateless filter chain with JWT tokens (HMAC-SHA256), BCrypt password hashing (strength 12), and role-based request matchers (<code className="font-mono bg-stone-100 px-1">ROLE_CUSTOMER</code> vs <code className="font-mono bg-stone-100 px-1">ROLE_ADMIN</code>).
              </p>
              <ul className="text-xs text-stone-500 font-mono space-y-1 pt-2 border-t border-stone-100">
                <li>&bull; <code className="text-stone-800">JwtAuthenticationFilter</code></li>
                <li>&bull; <code className="text-stone-800">UserDetailsServiceImpl</code></li>
                <li>&bull; CORS & CSRF Defense</li>
              </ul>
            </div>

            <div className="p-6 bg-white border border-stone-200 space-y-3">
              <div className="w-10 h-10 bg-stone-900 text-white flex items-center justify-center font-mono font-bold">
                02
              </div>
              <h3 className="font-serif text-lg font-medium">Spring Data JPA & MySQL</h3>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Hibernate ORM with indexed foreign keys, pessimistic locking for inventory updates, HikariCP connection pooling, and multi-variant product relations.
              </p>
              <ul className="text-xs text-stone-500 font-mono space-y-1 pt-2 border-t border-stone-100">
                <li>&bull; One-to-Many Variant Cascades</li>
                <li>&bull; ACID Transactional Checkout</li>
                <li>&bull; Dynamic Specification Filters</li>
              </ul>
            </div>

            <div className="p-6 bg-white border border-stone-200 space-y-3">
              <div className="w-10 h-10 bg-stone-900 text-white flex items-center justify-center font-mono font-bold">
                03
              </div>
              <h3 className="font-serif text-lg font-medium">AI Size Recommendation Engine</h3>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Integrated Google GenAI / Gemini Flash anthropometric advisor calculating shoulder ease, chest stretch, and body shape fit matrices with strict JSON response schemas.
              </p>
              <ul className="text-xs text-stone-500 font-mono space-y-1 pt-2 border-t border-stone-100">
                <li>&bull; Sub-second fit computation</li>
                <li>&bull; Multi-brand sizing mapping</li>
                <li>&bull; Confidence score gauges</li>
              </ul>
            </div>

          </div>

          {/* System Data Flow ASCII Box */}
          <div className="p-6 bg-[#18181A] text-stone-200 border border-stone-800 font-mono text-xs overflow-x-auto space-y-3">
            <div className="flex justify-between items-center text-amber-300 font-bold">
              <span>[ SYSTEM COMPONENT PIPELINE ]</span>
              <span className="text-[10px] text-stone-400">High Availability &bull; Stateless Container</span>
            </div>
            <pre className="text-stone-300 leading-relaxed text-[11px]">
{`[ React 19 + Tailwind Client ]
      │  (HTTPS JSON / Bearer JWT)
      ▼
[ Nginx Reverse Proxy / Load Balancer ] (Port 3000 -> 8080)
      │
      ▼
[ Spring Security 6.x Filter Chain ] ──▶ [ JwtTokenProvider ]
      │
      ▼
[ Spring Boot 3.3 REST Controllers ]
   ├── /api/auth/* ──────────▶ [ AuthService & PasswordEncoder ]
   ├── /api/products/* ──────▶ [ ProductService + Specifications ]
   ├── /api/orders/* ────────▶ [ OrderService @Transactional ]
   └── /api/recommendations ─▶ [ Gemini AI Anthropometric Client ]
      │
      ▼
[ Spring Data JPA (Hibernate 6) / HikariCP Pool ]
      │
      ▼
[ MySQL 8.0 Database (InnoDB Engine, utf8mb4) ]
   ├── users, roles, addresses
   ├── products, product_variants, product_images
   ├── cart_items, orders, order_items
   └── reviews, coupons, analytics_logs`}
            </pre>
          </div>

        </div>
      )}

      {/* TAB 2: MYSQL SCHEMA DDL */}
      {activeTab === 'mysql' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center bg-stone-100 p-4 border border-stone-200">
            <div>
              <span className="font-mono text-xs uppercase font-bold text-stone-800">
                MySQL 8.0 Relational DDL (schema.sql)
              </span>
              <p className="text-[11px] text-stone-500 font-mono mt-0.5">
                InnoDB tables with indexes, foreign key cascading, and utf8mb4 collation.
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(MYSQL_SCHEMA_DDL, 'mysql')}
              className="px-4 py-2 bg-[#121214] text-white text-xs font-mono uppercase tracking-wider flex items-center space-x-1.5 hover:bg-black"
            >
              {copiedKey === 'mysql' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied SQL!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy SQL</span>
                </>
              )}
            </button>
          </div>

          <div className="relative bg-[#18181A] p-6 text-stone-200 font-mono text-xs overflow-x-auto max-h-[600px] border border-stone-800">
            <pre className="text-emerald-300 leading-relaxed text-[11px] whitespace-pre">
              {MYSQL_SCHEMA_DDL}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: JAVA SOURCE CODE SNIPPETS */}
      {activeTab === 'java' && (
        <div className="space-y-4 animate-fadeIn">
          
          {/* File Picker */}
          <div className="flex space-x-2 overflow-x-auto bg-stone-100 p-2 border border-stone-200">
            {SPRING_BOOT_SNIPPETS.map((snip) => (
              <button
                key={snip.filename}
                onClick={() => setSelectedJavaSnippet(snip.filename)}
                className={`px-3 py-2 text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                  selectedJavaSnippet === snip.filename
                    ? 'bg-stone-900 text-white font-bold'
                    : 'bg-white text-stone-700 hover:bg-stone-200'
                }`}
              >
                {snip.filename}
              </button>
            ))}
          </div>

          {/* Active Snippet Viewer */}
          {(() => {
            const active = SPRING_BOOT_SNIPPETS.find(s => s.filename === selectedJavaSnippet) || SPRING_BOOT_SNIPPETS[0];
            return (
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-stone-200/70 p-3 text-xs font-mono">
                  <span className="text-stone-800 font-bold">{active.description}</span>
                  <button
                    onClick={() => copyToClipboard(active.code, active.filename)}
                    className="px-3 py-1 bg-stone-900 text-white text-[11px] font-mono flex items-center space-x-1"
                  >
                    {copiedKey === active.filename ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === active.filename ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>

                <div className="bg-[#18181A] p-6 text-stone-200 font-mono text-xs overflow-x-auto max-h-[600px] border border-stone-800">
                  <pre className="text-amber-200 leading-relaxed text-[11px] whitespace-pre">
                    {active.code}
                  </pre>
                </div>
              </div>
            );
          })()}

        </div>
      )}

      {/* TAB 4: REST API MATRIX */}
      {activeTab === 'rest' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="p-4 bg-stone-100 border border-stone-200 text-xs font-mono">
            <span>Spring MVC REST Controller Endpoints Specification</span>
          </div>

          <div className="overflow-x-auto bg-white border border-stone-200">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-stone-100 border-b border-stone-200 text-stone-700 uppercase">
                <tr>
                  <th className="p-3">HTTP</th>
                  <th className="p-3">Path Endpoint</th>
                  <th className="p-3">Auth Scope</th>
                  <th className="p-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {REST_API_SPECS.map((spec, i) => (
                  <tr key={i} className="hover:bg-stone-50">
                    <td className="p-3">
                      <span className={`px-2 py-0.5 text-[10px] font-bold ${
                        spec.method === 'GET' ? 'bg-sky-100 text-sky-800' :
                        spec.method === 'POST' ? 'bg-emerald-100 text-emerald-800' :
                        spec.method === 'PUT' ? 'bg-amber-100 text-amber-800' :
                        'bg-rose-100 text-rose-800'
                      }`}>
                        {spec.method}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-black">{spec.path}</td>
                    <td className="p-3">
                      <span className="text-[10px] text-stone-500 font-bold">{spec.auth}</span>
                    </td>
                    <td className="p-3 text-stone-600 font-sans text-xs">{spec.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
