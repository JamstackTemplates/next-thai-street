import type { ReactNode } from 'react';
import { BikeIcon, TrainIcon, TramIcon } from './art/icons';

export const gettingHereHome: ReactNode = (
  <ul className="mt-5 grid gap-1.5 text-[.98rem]">
    <li className="flex gap-2"><TramIcon className="mt-0.5" />Trams along Elizabeth and William Streets stop at the market.</li>
    <li className="flex gap-2"><TrainIcon className="mt-0.5" />Flagstaff Station is a five-minute walk.</li>
    <li className="flex gap-2"><BikeIcon className="mt-0.5" />Bike hoops are on Queen Street.</li>
  </ul>
);

export const gettingHereVisit: ReactNode = (
  <>
    <li><TramIcon className="h-7 w-7" />Trams along Elizabeth and William Streets stop at the market.</li>
    <li><TrainIcon className="h-7 w-7" />Flagstaff Station is a five-minute walk.</li>
    <li><BikeIcon className="h-7 w-7" />Bike hoops are on Queen Street.</li>
  </>
);
