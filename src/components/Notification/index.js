// Write your code here
import {Component} from 'react'
import {GrFormClose} from 'react-icons/gr'

class Notification extends Component {
  render() {
    const {children, title, icon, cancelbtn} = this.props
    return (
      <div className="second-div">
        <div className="first">{icon}</div>
        <div className="second">
          <h1>{title}</h1>
          <p>{children}</p>
        </div>
        <div className="third">
          <GrFormClose size={30} />
        </div>
      </div>
    )
  }
}

export default Notification
