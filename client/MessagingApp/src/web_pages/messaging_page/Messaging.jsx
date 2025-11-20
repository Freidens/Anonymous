import './styles2.css'

function Messaging() {
  {/*Temporary*/}
  const name = "Aly";

  return (
    <div className='wholePage2'>
      <div className='headerContainer'>
        <div className='searchBarContainer'>
          <div className='logo'>

          </div>
          <input className='searchBar'/>
        </div>
        <div className='navbarContainer'>
          {/*Doesnt do anything yet
          Develop Soon
          <button>

          </button>
          <button>

          </button>
          <button>

          </button>
          <button>

          </button>
          */}
        </div>
        <div className='moreSettingsContainer'>
          {/*Doesnt do anything yet
          Develop Soon
          <div className='customize'>

          </div>
          <div className='notification'>

          </div>
          <div className='profile'>

          </div>
          */}
        </div>
      </div>
      <div className='contentContainer'>
        <div className='chatsContainer'>
          <div className='chatsHeaderContainer'>
            <h1>Chats</h1>
          </div>
          <div className='chatsNavbarContainer'>
            <input className='chatsSearchBar'/>
            <div className='navbar'>
              <div className='all'>
                All
              </div>
              <div className='unread'>
                Unread
              </div>
              <div className='groups'>
                Groups
              </div>
            </div>
          </div>
          <div className='friendsContainer'>

          </div>
        </div>
        <div className='conversationContainer'>
          <div className='mainConversationContainer'>
            <div className='conversationHeader'>
              <div className='profileAndNameContainer'>
                <div className='profile'>

                </div>
                <div className='name'>
                  {name}
                </div>
              </div>
              <div className='infoConversationButton'>

              </div>
            </div>
            <div className='mainConversation'>

            </div>
            <div className='chatInputContainer'>
              <input className='chatInput'/>
              <button className='sendButton'>

              </button>
            </div>
          </div>
          <div className='infoConversationContainer'>
            <div className='infoConversationCard'>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Messaging