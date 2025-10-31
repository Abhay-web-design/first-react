import {Users} from 'lucide-react'
import { CheckCheck } from 'lucide-react'
import { Plus } from 'lucide-react'
const Card = (props) => {
    console.log(props);
  return (
    <div className="card">
        <div className="top">
         <img src={props.photo}alt=""></img>
        </div>
        <div className="center">
          <h1> {props.name} </h1>
          <p>{props.des}</p>
        </div>
        <div className="bottom">
            <div className="followers">
              <p><Users size={16} strokeWidth={1.2} /> {props.followers}
              </p>
              <p>
                <CheckCheck size={16} strokeWidth={1.2} />{props.ran}
              </p>
            </div>
            <div className='follow-button'>
              <button>
                FOLLOW <Plus size={16} strokeWidth={2} />
              </button>
            </div>
        </div>
      </div>
  )
}

export default Card