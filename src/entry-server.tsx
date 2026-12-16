import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { ROUTES_SEO, buildJsonLd, type RouteKey } from './seo/seoConfig';

export { ROUTES_SEO, buildJsonLd };

export function renderRoute(routeKey: RouteKey): string {
  return renderToString(
    <React.StrictMode>
      <App initialRoute={routeKey} />
    </React.StrictMode>
  );
}
