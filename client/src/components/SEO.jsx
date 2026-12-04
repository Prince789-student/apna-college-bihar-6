import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://www.apnacollegebihar.online';

function buildBreadcrumbs(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: BASE_URL,
    },
  ];
  let acc = '';
  parts.forEach((part, idx) => {
    acc += `/${part}`;
    items.push({
      '@type': 'ListItem',
      position: idx + 2,
      name: part.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      item: `${BASE_URL}${acc}`,
    });
  });
  return items;
}

export default function SEO({
  title = 'Apna College Bihar | UGEAC Counselling 2026, B.Tech Notes, PYQ & College Predictor',
  description = 'Bihar Engineering Counselling 2026 - UGEAC College Predictor, Cutoff Ranks, B.Tech Notes, PYQ Papers & CGPA Calculator. Official resource for Bihar Engineering students.',
  keywords = 'UGEAC 2026, Bihar Engineering Counselling, BCECE counselling 2026, Bihar college predictor, B.Tech Notes PDF, Engineering Study Material Bihar',
  image = `${BASE_URL}/acb_brand_final.png`,
  canonical = null,
  schema = null,
  faqs = null,
  noindex = false,
}) {
  const location = useLocation();
  const fullTitle = title.includes('Apna College Bihar') ? title : `${title} | Apna College Bihar`;

  let canonicalUrl = canonical;
  if (!canonicalUrl) {
    const cleanPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/$/, '');
    canonicalUrl = `${BASE_URL}${cleanPath}`;
  }

  const graph = [
    {
      '@type': 'EducationalOrganization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Apna College Bihar',
      alternateName: ['ACB', 'Apna College Bihar BEU'],
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo-acb.png`,
      },
      description:
        'Free academic study engine, BEU semester notes, PYQs, CGPA calculator, and UGEAC college predictor for Bihar Engineering University (BEU) students across all 38 Government Engineering Colleges in Bihar.',
      founder: {
        '@type': 'Person',
        '@id': `${BASE_URL}/#founder`,
        name: 'Er. Prince Kumar',
        jobTitle: 'Founder & Lead Engineering Educator',
        url: `${BASE_URL}/about`,
      },
      areaServed: {
        '@type': 'State',
        name: 'Bihar',
        containedInPlace: {
          '@type': 'Country',
          name: 'India',
        },
      },
      knowsAbout: [
        'Bihar Engineering University (BEU Patna)',
        'UGEAC Bihar Engineering Counselling',
        'BCECEB Engineering Admission',
        'B.Tech Semester Notes and PYQs',
        'BEU SGPA and CGPA Calculation',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'prince86944@gmail.com',
        contactType: 'student support',
        availableLanguage: ['English', 'Hindi'],
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        category: 'Free Engineering Study Resources',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'Apna College Bihar',
      publisher: { '@id': `${BASE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${BASE_URL}/notes?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: fullTitle,
      description,
      isPartOf: { '@id': `${BASE_URL}/#website` },
      about: { '@id': `${BASE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: buildBreadcrumbs(location.pathname),
    },
  ];

  if (Array.isArray(faqs) && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  const unifiedSchema = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <Helmet>
      {/* Standard & Geo Meta */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <meta name="author" content="Er. Prince Kumar, Apna College Bihar" />
      <meta name="geo.region" content="IN-BR" />
      <meta name="geo.placename" content="Patna, Bihar" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Social Media Meta */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="Apna College Bihar" />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Unified AEO, GEO, ESO, REO & Conversion SEO Graph */}
      <script type="application/ld+json">{JSON.stringify(unifiedSchema)}</script>

      {/* Optional Page-Specific Custom Schema */}
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
}
