import './App.css'

import {Component} from 'react'

import {v4 as uuidv4} from 'uuid'

class App extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    search: '',
    showPassword: false,
    passwordsList: [],
  }

  componentDidMount() {
    const savedPasswords =
      JSON.parse(localStorage.getItem('passwordsList')) || []
    this.setState({passwordsList: savedPasswords})
  }

  onToggleWebsite = event => {
    this.setState({website: event.target.value})
  }

  onToggleUsername = event => {
    this.setState({username: event.target.value})
  }

  onTogglePassword = event => {
    this.setState({password: event.target.value})
  }

  onToggleCheck = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onSearching = event => {
    this.setState({search: event.target.value})
  }

  onAddPassword = event => {
    event.preventDefault()
    const {website, username, password} = this.state

    if (website !== '' && username !== '' && password !== '') {
      const newPassword = {
        id: uuidv4(),
        website,
        username,
        password,
      }
      this.setState(
        prevState => {
          const {passwordsList} = prevState
          return {
            passwordsList: [...passwordsList, newPassword],
            website: '',
            username: '',
            password: '',
          }
        },
        () => {
          const {passwordsList} = this.state
          localStorage.setItem('passwordsList', JSON.stringify(passwordsList))
        },
      )
    }
  }

  onDeletePassword = id => {
    this.setState(
      prevState => ({
        passwordsList: prevState.passwordsList.filter(each => each.id !== id),
      }),
      () => {
        const {passwordsList} = this.state // <-- destructure here
        localStorage.setItem('passwordsList', JSON.stringify(passwordsList))
      },
    )
  }

  render() {
    const {website, username, password, search, showPassword, passwordsList} =
      this.state

    const filteredList = passwordsList.filter(each =>
      each.website.toLowerCase().includes(search.toLowerCase()),
    )

    return (
      <div className="main-container">
        <div className="logo-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
            alt="app logo"
            className="app-logo"
          />
        </div>
        <div className="main-container-in-1">
          <div className="container1">
            <div className="container1-1">
              <form className="form" onSubmit={this.onAddPassword}>
                <h1 className="heading-new-password">Add New Password</h1>
                <div className="input-website-set">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                    className="img-website"
                    alt="website"
                  />
                  <input
                    className="input-website"
                    placeholder="Enter Website"
                    onChange={this.onToggleWebsite}
                    type="text"
                    value={website}
                  />
                </div>
                <div className="input-username-set">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                    className="img-username"
                    alt="username"
                  />
                  <input
                    className="input-username"
                    placeholder="Enter username"
                    onChange={this.onToggleUsername}
                    type="text"
                    value={username}
                  />
                </div>
                <div className="input-password-set">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                    className="img-password"
                    alt="password"
                  />
                  <input
                    className="input-password"
                    placeholder="Enter password"
                    onChange={this.onTogglePassword}
                    type="password"
                    value={password}
                  />
                </div>
                <div className="button1">
                  <button className="btn" type="submit">
                    Add
                  </button>
                </div>
              </form>
            </div>
            <div className="container1-2">
              <img
                className="img-password-manager"
                src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
                alt="password manager"
              />
              <p className="heading-logo">Password Manager</p>
            </div>
          </div>
        </div>
        <div className="main-container-in-2">
          <div className="passwords-search-set">
            <h1 className="passwords-count">
              Your Passwords :
              {passwordsList.length === 0 ? 0 : passwordsList.length}
            </h1>
            <div className="search-set">
              <img
                className="search-img"
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <input
                className="search-input"
                type="search"
                value={search}
                placeholder="Search"
                onChange={this.onSearching}
              />
            </div>
            <div className="checkbox-main">
              <input
                className="checkbox"
                id="checkBox"
                checked={showPassword}
                onChange={this.onToggleCheck}
                type="checkbox"
              />
              <label className="label" htmlFor="checkBox" type="checkbox">
                Show passwords
              </label>
            </div>
            <div className="passwords-set">
              {filteredList.length === 0 ? (
                <div className="empty-set">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                    className="img-no-passwords"
                    alt="no passwords"
                  />
                  <p className="info-no-passwords">No Passwords</p>
                </div>
              ) : (
                <ul className="ul">
                  {filteredList.map(each => (
                    <li key={each.id}>
                      <div className="list-set">
                        <p className="img-letter">
                          {each.website[0].toUpperCase()}
                        </p>
                        <div className="list-ins">
                          <p className="website-name">{each.website}</p>
                          <p className="username-name">{each.username}</p>
                          {showPassword ? (
                            <p className="password-name">{each.password}</p>
                          ) : (
                            <img
                              src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                              alt="stars"
                              className="img-stars"
                            />
                          )}
                        </div>
                        <button
                          className="btn-bin"
                          type="button"
                          data-testid="delete"
                          onClick={() => this.onDeletePassword(each.id)}
                        >
                          <img
                            src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                            alt="delete"
                            className="bin"
                          />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default App
