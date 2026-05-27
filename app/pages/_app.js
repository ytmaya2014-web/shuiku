import Head from 'next/head'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>水库</title>
        <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Noto+Serif+SC:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      </Head>
      <style jsx global>{`
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        :root{
          --deep:#0B5E61;--teal:#0D7377;--aqua:#14A3B8;--spring:#7BC67E;
          --mist:#B8DFE2;--foam:#E4F2F3;--bg:#F4F9FA;--surface:#FFFFFF;
          --text:#1A3B3C;--text2:#5A7A7C;--text3:#8CA6A8;--border:#D8EAEC;
          --warn:#E8734A;--warn-bg:#FDF0EB;
          --serif:'Noto Serif SC','Songti SC',serif;
          --serif-en:'Playfair Display','DM Serif Display',Georgia,serif;
          --sans:'DM Sans',-apple-system,sans-serif;
          --mono:'JetBrains Mono','SF Mono',monospace;
          --r:10px;--r-lg:14px;
          --shadow:0 2px 8px rgba(11,94,97,.06);
          --shadow-lg:0 4px 20px rgba(11,94,97,.1);
        }
        html{font-size:16px;-webkit-font-smoothing:antialiased}
        body{font-family:var(--sans);background:var(--bg);color:var(--text);line-height:1.6}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:var(--mist);border-radius:2px}

        .btn{padding:7px 16px;border-radius:var(--r);font-size:12px;font-family:var(--sans);font-weight:500;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:6px;transition:.25s}
        .btn-primary{background:linear-gradient(135deg,var(--aqua),var(--teal));color:#fff}
        .btn-primary:hover{box-shadow:0 4px 12px rgba(13,115,119,.25);transform:translateY(-1px)}
        .btn-outline{background:var(--surface);border:1px solid var(--border);color:var(--text2)}
        .btn-outline:hover{background:var(--foam)}
        .btn-sm{padding:4px 10px;font-size:11px;border-radius:6px}
        .btn-warn{background:var(--warn-bg);color:var(--warn);border:1px solid #f5d5c5}

        .tag{display:inline-block;padding:2px 10px;border-radius:10px;font-size:10px;font-weight:600;white-space:nowrap}
        .tag.teal{background:var(--foam);color:var(--teal)}
        .tag.green{background:#E8F5E9;color:#5B9A5F}
        .tag.orange{background:var(--warn-bg);color:var(--warn)}
        .tag.gray{background:#F0F0F0;color:#888}

        .kpi-row{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px}
        .kpi-card{background:var(--surface);border-radius:var(--r-lg);padding:16px 18px;border:1px solid var(--border);display:flex;align-items:center;gap:12px}
        .kpi-icon{width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
        .kpi-icon.teal{background:var(--foam);color:var(--teal)}
        .kpi-icon.green{background:#E8F5E9;color:var(--spring)}
        .kpi-icon.orange{background:var(--warn-bg);color:var(--warn)}
        .kpi-icon.blue{background:#E3F2FD;color:#1976D2}
        .kpi-value{font-family:var(--serif-en);font-size:24px;color:var(--text);line-height:1.1}
        .kpi-label{font-size:10px;color:var(--text3);margin-top:2px}

        .data-table{width:100%;border-collapse:collapse;font-size:12px;background:var(--surface);border-radius:var(--r-lg);overflow:hidden;border:1px solid var(--border)}
        .data-table th{text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.05em;color:var(--text3);font-weight:600;padding:11px 14px;background:var(--bg);border-bottom:1px solid var(--border);white-space:nowrap}
        .data-table td{padding:10px 14px;border-bottom:1px solid var(--foam);color:var(--text)}
        .data-table tr:last-child td{border-bottom:none}
        .data-table tr:hover td{background:var(--bg)}
        .data-table .mono{font-family:var(--mono);font-size:10px;color:var(--text2)}

        .card{background:var(--surface);border-radius:var(--r-lg);border:1px solid var(--border);padding:18px}
        .card h3{font-family:var(--serif-en);font-size:15px;color:var(--text);margin-bottom:12px;font-weight:500}
        .card-row{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--foam);font-size:12px}
        .card-row:last-child{border-bottom:none}
        .card-row .label{color:var(--text3)}
        .card-row .value{font-weight:600}

        .form-group{margin-bottom:14px}
        .form-group label{display:block;font-size:11px;font-weight:600;color:var(--text2);margin-bottom:5px}
        .form-group input,.form-group select,.form-group textarea{width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r);font-size:13px;font-family:var(--sans);color:var(--text);background:var(--bg);outline:none}
        .form-group input:focus,.form-group select:focus,.form-group textarea:focus{border-color:var(--aqua)}

        .loading{text-align:center;padding:60px 20px;color:var(--text3);font-size:14px}
      `}</style>
      <Component {...pageProps} />
    </>
  )
}
