import React from 'react';
import { Link } from 'react-router-dom';

const COURSES = ['MBBS', 'BDS', 'BSc Nursing', 'B.Pharm', 'BPT', 'Engineering', 'Polytechnic', 'Arts & Science', 'Commerce', 'MBBS Abroad'];

/** Endless band of course names. The second copy only exists to make the loop seamless. */
export const CourseMarquee: React.FC = () => (
  <div className="marquee overflow-hidden bg-navy py-4">
    <div className="marquee-track flex w-max">
      {[false, true].map((duplicate) => (
        <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className="flex">
          {COURSES.map((course) => (
            <li key={course} className="flex items-center gap-8 pr-8">
              <Link to="/courses" tabIndex={duplicate ? -1 : undefined} className="whitespace-nowrap font-heading text-lg font-bold text-white hover:text-mint">
                {course}
              </Link>
              <i className="bx bx-door-open text-mint" aria-hidden="true" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);
