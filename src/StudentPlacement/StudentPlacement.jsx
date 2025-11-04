// import React from "react";
import "./StudentPlacement.css";
import students from "./StudentPlacementData";

const StudentCard = ({data}) => {
  // console.log(data)
  return (
    <div className="sp-card">
      <div className="sp-avatar">
        <img src={data.student_image} alt={data.student_name} />
      </div>
      <div className="sp-name">{data.student_name}</div>
      <div className="sp-company">{data.company_name}</div>
      <div className="sp-role">Role : {data.role}</div>
    </div>
  );
};

// export default function StudentPlacement() {
//   // Duplicate data for infinite scrolling
//   const repeatedData = [...students, ...students];

//   return (
//     <section className="sp-section">
//       <div className="sp-header">
//         <h2>
//           Our Students <span className="highlight">Got Placed</span> in Top Companies
//         </h2>
//         <p className="sub">
//           Real success stories from our classroom learners who started their IT careers after training at Code99.
//         </p>
//       </div>

//       {/* Slider Container */}
//       <div className="sp-slider-wrap">
//         <div className="sp-slider">
//           {repeatedData.map((student, index) => (
//             <StudentCard key={index} data={student} />
//           ))}
//         </div>
//       </div>

//       <p className="hint">Hover over the slider to pause</p>
//     </section>
//   );
// }


export default function StudentPlacement() {

  // Duplicate data for infinite scrolling
  // const repeatedData = [...students];
  // console.log(repeatedData)

  return (
    <section className="sp-section">
      <div className="sp-header">
        <h2>
          Our Students <span className="highlight">Got Placed</span> in Top Companies
        </h2>
        <p className="sub">
          Real success stories from our classroom learners who started their IT careers after training at Code99.
        </p>
      </div>

      {/* scrolling */}
      <div className="sp-slider-wrap">
        <div className="sp-slider">
          {students.map((student, index) => (
            <StudentCard key={index} data={student} />
          ))}
        </div>
      </div>

      {/* <p className="hint">Hover over the slider to pause</p> */}
    </section>
  );
}
