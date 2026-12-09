// Project list used by the Projects page (App.jsx) and rendered with .map()
export const projects = [
  {
    id: 1,
    title: 'MOBPROG W3Schools Lab',
    course: 'MOBPROG',
    status: 'Ongoing',
    description: 'Hands-on React practice following W3Schools tutorials.',
    details: 'A running lab where I practise React concepts from the W3Schools tutorials: components, props, events, hooks and routing.',
    tools: ['React', 'JavaScript', 'W3Schools'],
  },
  {
    id: 2,
    title: 'La ManchaWiki Frontend Design',
    course: 'USERDES',
    status: 'Completed',
    description: 'A wiki about the Limbus Company events, rebuilt in React.',
    details: 'A fan wiki front-end about the Limbus Company Canto VII events, rebuilt from a static prototype into a React app with reusable components, carousels and character pages.',
    tools: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 3,
    title: 'XYZ Invoice Processing Bot',
    course: 'RPA',
    status: 'Completed',
    description: 'A bot that totals invoices per vendor and updates balances.',
    details: 'A Power Automate Desktop bot that adds up invoice totals for each vendor and deducts them from the vendor outstanding balances, built for the final exam.',
    tools: ['Power Automate Desktop', 'Excel'],
  },
  {
    id: 4,
    title: 'Stock Price Bot',
    course: 'RPA',
    status: 'Completed',
    description: 'A bot that scrapes a stock price and logs it to Excel.',
    details: 'A Power Automate bot that reads the stock price from the RPA Challenge Stock Market page and records each reading in an Excel sheet.',
    tools: ['Power Automate Desktop', 'Excel'],
  },
];

export const statuses = ['All', 'Ongoing', 'Completed'];
