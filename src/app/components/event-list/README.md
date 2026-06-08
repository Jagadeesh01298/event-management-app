# Event Management App

This Angular application displays upcoming events for an Event Management Portal.

## Features

- Displays event name, date, ticket price, and category
- Uses EventListComponent to display event data
- Uses *ngFor to loop through events
- Uses custom PriceFormatPipe to format prices in Indian Rupees
- Uses custom HighlightDirective to highlight premium events above ₹2000
- Includes simple animation and responsive styling

## Installation Steps

```bash
npm install
ng serve