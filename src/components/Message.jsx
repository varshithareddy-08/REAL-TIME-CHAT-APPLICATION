
function Message({ message }) {

  return (
    <div className={`message ${message.sender}`}>

      <div className="message-content">

        <p>{message.text}</p>

        <span>{message.time}</span>

      </div>

    </div>
  );
}

export default Message;
