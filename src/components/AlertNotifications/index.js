// Write your code here
import {Component} from 'react'
import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'
import Notification from '../Notification'

class AlertNotifications extends Component {
  render() {
    return (
      <div className="main">
        <h1>Alert Notifications</h1>
        <Notification
          title="Success"
          icon={<AiFillCheckCircle size={30} color="green" />}
        >
          You can access all the files in the folder
        </Notification>
        <Notification
          title="Error"
          icon={<RiErrorWarningFill size={30} color="red" />}
        >
          Sorry, you are not authorized to have access to delete the file
        </Notification>

        <Notification
          title="Warning"
          icon={<MdWarning size={30} color="yellow" />}
        >
          Viewers of this file can see comments and suggestions
        </Notification>
        <Notification title="Info" icon={<MdInfo size={30} color="blue" />}>
          Anyone on the internet can view these files
        </Notification>
      </div>
    )
  }
}

export default AlertNotifications
