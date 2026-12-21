# Testing Checklist

Use this checklist to verify the Weather Dashboard in a browser.

## Search and weather

- [ ] Search for an Indian city and verify its location, temperature,
      condition, humidity, and wind speed.
- [ ] Test each quick-city button.
- [ ] Submit a search using Enter and the search button.
- [ ] Search for a made-up city and verify a helpful error appears.
- [ ] Submit empty and whitespace-only input; verify no request is made.

## Forecast and refresh

- [ ] Verify five forecast cards show dates, icons, conditions,
      and high and low temperatures.
- [ ] Search for another city and verify the weather and forecast update.
- [ ] Verify refresh is disabled before the first successful search.
- [ ] Refresh a loaded city and verify the timestamp updates.
- [ ] Verify the timestamp uses the device's local time.

## Errors and recovery

- [ ] Go offline in browser Developer Tools and verify a connection error.
- [ ] Delay a request for more than 10 seconds and verify a timeout message.
- [ ] Simulate an API error and verify controls are re-enabled.
- [ ] After a successful load, cause a refresh to fail and verify the
      previous weather and timestamp remain visible.
- [ ] Restore the connection and verify a new search succeeds and clears
      the error.

## Layout and usability

- [ ] Test mobile, tablet, and desktop widths for overlap and horizontal
      scrolling.
- [ ] Verify forecast cards wrap and buttons are easy to tap.
- [ ] Zoom to 200% and verify text and controls remain usable.
- [ ] Navigate with the keyboard and verify visible focus indicators. 