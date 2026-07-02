import React from 'react'
import { FaBookmark } from "react-icons/fa";

const card = () => {
  return (
    <div>
     <div className="card">
            <div className='top'>
              <img src='data:image/png;base64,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'/>
              <button>Save <FaBookmark size={15} /> </button>
            </div>
            <div className="center">
              <h3>Amazon <span>5 days ago</span></h3>
              <h2>Senior UI/UX Designer</h2>
                <div className="tag">
                  <h4>Part Time</h4>
                  <h4>Senior Level</h4>
                </div>
            </div>
            <div className="bottom">
              <div>
                  <h3>$120/hr</h3>
                  <p>Mumbai, India</p> 
              </div>
              <button>Apply Now</button>
            </div>
          </div>
          </div>
  )
}

export default card
