'use client';

import Cal, { getCalApi } from '@calcom/embed-react';
import { useEffect, useState } from 'react';

const bookingUrl = 'https://cal.com/sebslabs/30min';

export function CalBookingEmbed() {
  const [embedFailed, setEmbedFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let api: Awaited<ReturnType<typeof getCalApi>> | undefined;
    const timer = window.setTimeout(() => setEmbedFailed(true), 15_000);
    const linkReady = () => {
      if (!active) return;
      window.clearTimeout(timer);
      setEmbedFailed(false);
    };
    const linkFailed = () => {
      if (!active) return;
      window.clearTimeout(timer);
      setEmbedFailed(true);
    };

    void getCalApi({ namespace: '30min' }).then(calApi => {
      if (!active) return;
      api = calApi;
      api('on', { action: 'linkReady', callback: linkReady });
      api('on', { action: 'linkFailed', callback: linkFailed });
      api('ui', { hideEventTypeDetails: false, layout: 'month_view', theme: 'dark' });
    }).catch(linkFailed);

    return () => {
      active = false;
      window.clearTimeout(timer);
      api?.('off', { action: 'linkReady', callback: linkReady });
      api?.('off', { action: 'linkFailed', callback: linkFailed });
    };
  }, []);

  return (
    <div className="contact-page__calendar">
      <Cal
        calLink="sebslabs/30min"
        namespace="30min"
        config={{ layout: 'month_view', theme: 'dark', useSlotsViewOnSmallScreen: 'true' }}
        className="contact-page__calendar-embed"
      />
      {embedFailed && (
        <p className="contact-page__direct-booking" role="status">
          The embedded calendar couldn&apos;t load. <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book directly on Cal.com.</a>
        </p>
      )}
    </div>
  );
}
