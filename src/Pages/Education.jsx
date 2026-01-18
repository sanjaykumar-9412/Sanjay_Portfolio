// App.jsx
import React from 'react';
import './edu.css';
// import { VerticalTimeline } from 'react-vertical-timeline-component';
// import VerticalTimeline from './VerticalTimeline';

const VerticalTimeline = () => {
const events = [
  { title: 'Bachelor of Technology in Computer Science', date: '2021 - 2025', description: 'Modern Institute of Technology and Research Center' },
  { title: 'Senior Secondary Education', date: '2019-2021', description: 'Star Senior Secondary Public School' },
  { title: 'Secondary Education', date: '2018-2019', description: 'Perfect Senior Secondary Public School' },
 
];

// VerticalTimeline.jsx
// import React from 'react';
// import './VerticalTimeline.css';
{/* <VerticalTimeline events={events} /> */}


  return (
    <div className="timeline-container ml-4 mr-4 lg:ml-10 lg:mr-9 mb-10 mt-10 p-5 shadow-gray-200 shadow-2xl border-2 border-gray-200 rounded-2xl">
      {events.map((event, index) => (
        <div key={index} className="timeline-item">
          <div className="timeline-dot" />
          <div className="timeline-content shadow-gray-200">
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <span>{event.date}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VerticalTimeline;




// export default App;
