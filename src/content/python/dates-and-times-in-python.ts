import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'dates-and-times-in-python',
  title: 'Working with Dates and Times',
  description:
    'Build fixed dates, shift them with timedelta and format them for humans — calendar math without the clock.',
  sections: [
    {
      kind: 'intro',
      title: 'Calendar math, minus the headaches',
      lead: 'The datetime module turns dates into objects you can read, shift, compare and format — no manual month-counting.',
      points: [
        {
          heading: 'Fixed Dates First',
          text: 'date(2025, 1, 15) builds a date you choose — no dependence on today while you learn.',
        },
        {
          heading: 'Dates Are Objects',
          text: 'One date object carries year, month and day — read each part with dot access.',
        },
        {
          heading: 'Math on the Calendar',
          text: 'Add or subtract timedelta durations; Python handles month and year rollovers.',
        },
        {
          heading: 'Text on Demand',
          text: 'strftime turns any date into exactly the text format you need.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'One date, five moves',
      caption: 'Press Run to watch a single date travel from construction to formatted text.',
      stages: [
        {
          id: 'build',
          label: 'build',
          detail: 'date(2025, 1, 15) constructs a date from plain numbers: year, month, day.',
        },
        {
          id: 'read',
          label: 'read parts',
          detail: '.year, .month and .day give the components back one by one.',
        },
        {
          id: 'shift',
          label: 'shift',
          detail: 'Adding timedelta(days=17) produces a new date — month ends handled automatically.',
        },
        {
          id: 'compare',
          label: 'compare',
          detail: 'Dates order naturally, so < and > compare calendar position directly.',
        },
        {
          id: 'format',
          label: 'format',
          detail: 'strftime("%B %d") renders the date as human-friendly text.',
        },
      ],
      finalLabel: '2025-02-01',
    },
    {
      kind: 'stepper',
      title: 'Build a date, shift it, format it',
      caption: 'A fixed release date gets read, formatted, pushed 17 days ahead and compared.',
      programs: [
        {
          file: 'release.py',
          code: `from datetime import date, timedelta

release = date(2025, 1, 15)
print(release.year)
print(release.strftime("%B %d"))

party = release + timedelta(days=17)
print(party)
print(party > release)`,
          steps: [
            { line: 1, explain: 'date and timedelta live in the datetime module — part of the standard library.', scope: 'main', vars: [] },
            { line: 3, explain: 'date(2025, 1, 15) builds a FIXED calendar date — year, month, day. No clock involved.', scope: 'main', vars: [{ name: 'release', value: '2025-01-15' }] },
            { line: 4, explain: 'Dot access reads one part: the year.', scope: 'main', vars: [{ name: 'release', value: '2025-01-15' }], out: '2025' },
            { line: 5, explain: 'strftime turns the date into text: %B is the month name, %d the day number.', scope: 'main', vars: [{ name: 'release', value: '2025-01-15' }], out: 'January 15' },
            { line: 7, explain: 'timedelta(days=17) is a duration — adding it to a date returns a NEW date.', scope: 'main', vars: [{ name: 'release', value: '2025-01-15' }, { name: 'party', value: '2025-02-01' }] },
            { line: 8, explain: 'January 15 plus 17 days lands on February 1 — the rollover was handled for you.', scope: 'main', vars: [{ name: 'release', value: '2025-01-15' }, { name: 'party', value: '2025-02-01' }], out: '2025-02-01' },
            { line: 9, explain: 'Dates know their order: a later date compares as greater.', scope: 'main', vars: [{ name: 'release', value: '2025-01-15' }, { name: 'party', value: '2025-02-01' }], out: 'True' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the datetime tools',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'date(2025, 1, 15)', right: 'A fixed calendar date: year, month, day' },
        { left: 'timedelta(days=7)', right: 'A duration you add to or subtract from dates' },
        { left: 'd.strftime("%B")', right: 'The month as a full word, like January' },
        { left: 'd.year', right: 'Just the year part of the date' },
        { left: 'd2 > d1', right: 'True when d2 is later on the calendar' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A flight, a two-day trip, and a format to read it back.',
      file: 'flight.py',
      hint: 'March has 31 days, so the 28th plus 2 lands on March 30. %d/%m prints day then month, zero-padded.',
      code: `from datetime import date, timedelta

flight = date(2025, 3, 28)
land = flight + timedelta(days=2)
print(land)
print(land.strftime("%d/%m"))
print(land.year)`,
      output: ['2025-03-30', '30/03', '2025'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'date(2025, 1, 15) constructs a fixed date: year, month, day — in that order.',
        'timedelta(days=n) is a duration; date + timedelta gives a new date.',
        'Comparisons work across dates: later dates are greater.',
        'strftime("%B %d") formats; %Y, %m and %d are the numeric building blocks.',
        'Fixed dates keep examples and tests reproducible — avoid datetime.now() while learning.',
      ],
    },
  ],
};
