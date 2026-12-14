import { Player, Ballpark } from '../types/baseball';

export const initialPlayers: Player[] = [
  {
    id: '1',
    name: 'Derek Jeter',
    team: 'New York Yankees',
    position: 'Shortstop',
    jerseyNumber: '2',
    reason:
      'My first ever baseball game watching Derek Jeter make an insane play, which made me fall in love with baseball.',
    image: '/images/jeter.png',
  },
  {
    id: '2',
    name: 'Aaron Judge',
    team: 'New York Yankees',
    position: 'Outfielder',
    jerseyNumber: '99',
    reason: 'Current Yankees GOAT.',
    image: '/images/judge.png',
  },
  {
    id: '3',
    name: 'Anthony Volpe',
    team: 'New York Yankees',
    position: 'Shortstop',
    jerseyNumber: '11',
    reason: 'Nice, overhated gentleman.',
    image: '/images/volpe.png',
  },
];

export const visitedBallparks: Ballpark[] = [
  {
    id: 'progressive',
    name: 'Progressive Field',
    team: 'Cleveland Guardians',
    location: 'Cleveland, OH',
    image: '/images/progressive-field.png',
  },
  {
    id: 'pnc',
    name: 'PNC Park',
    team: 'Pittsburgh Pirates',
    location: 'Pittsburgh, PA',
    image: '/images/pnc-park.png',
  },
  {
    id: 'tropicana',
    name: 'Tropicana Field',
    team: 'Tampa Bay Rays',
    location: 'St. Petersburg, FL',
    image: '/images/tropicana-field.png',
  },
];
