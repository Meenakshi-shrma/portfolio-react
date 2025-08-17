// import React from 'react'
// import './MyWork.css'
// import mywork_data from '../../assets/mywork_data'
// import theme_pattern from '../../assets/theme_pattern.svg'
// import arrow_icon from '../../assets/arrow_icon.svg'
// const MyWork = () => {
//   return (
//     <div className='mywork'>
//       <div className="mywork-title">
//         <h1>My latest Work</h1>
//         <img src={theme_pattern} alt="" />
//       </div>
      
// <div className="mywork-container">
// {
//   mywork_data.map((work,index) =>{
//     return <img key={index} src ={work.w_img} alt="" /> 
//   })
// }
// </div>
// <div className="mywork-showmore">
//   <p>Show More
//  <img src={arrow_icon} alt="" />
//   </p>
 
// </div>

//     </div>
//   )
// }

// export default MyWork


import React from 'react'
import './MyWork.css'
import mywork_data from '../../assets/mywork_data'
import theme_pattern from '../../assets/theme_pattern.svg'
import arrow_icon from '../../assets/arrow_icon.svg'

const MyWork = () => {
  return (
    <div id='work' className='mywork'>
      <div className="mywork-title">
        <h1>My latest Work</h1>
        <img src={theme_pattern} alt="" />
      </div>
      
      <div className="mywork-container">
        {mywork_data.map((work, index) => (
          <div className="mywork-card" key={index}>
            <img src={work.w_img} alt={work.w_name} />
            <div className="mywork-overlay">
              <p>{work.w_desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mywork-showmore">
        <p>
          Show More <img src={arrow_icon} alt="" />
        </p>
      </div>
    </div>
  )
}

export default MyWork


