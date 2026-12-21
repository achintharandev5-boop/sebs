'use client';

import { useExternal } from '../analytics/external';
import Cal, { getCalApi } from '@calcom/embed-react';
import { useEffect, useState } from 'react';

const bookingUrl = 'https://cal.com/sebslabs/30min';

export function CalBookingEmbed() {
  const external = useExternal();
  const [requested, setRequested] = useState(false);
  if (external && requested) return <Calendar />;
  return (
    <div className="booking-privacy">
      <p>Cal.com receives browser and booking details when you open its calendar. Its own privacy policy applies.</p>
      {external ? <button type="button" onClick={() => setRequested(true)}>Load booking calendar</button>
        : <button type="button" data-cookie-settings>Manage External Services</button>}
      <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book directly on Cal.com</a>
    </div>
  );
}

function Calendar() {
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
