import React, { Component } from "react";
import "./App.css";

// After changing .env, restart the dev server.
const API_BASE_URL = process.env.REACT_APP_API_URL;
const POLL_INTERVAL_MS = 1000;

class CriticalAlertPopup extends Component {
  render() {
    if (!this.props.visible) {
      return null;
    }

    return (
      <div className="popup-backdrop">
        <div className="popup-card popup-fade-in">
          <p className="popup-title">⚠️ 생산진행 중 불량이 발생하였습니다.</p>
          <p className="popup-description">확인을 입력한 후 확인 버튼을 눌러주세요.</p>
          <input
            className="popup-input"
            type="text"
            value={this.props.inputValue}
            onChange={this.props.onInputChange}
            placeholder='예: "확인"'
          />
          <button className="popup-button" onClick={this.props.onConfirm}>
            확인
          </button>
        </div>
      </div>
    );
  }
}

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      status: "",
      prevStatus: "",
      showPopup: false,
      inputValue: ""
    };
    this.pollTimer = null;
    this.fetchSignal = this.fetchSignal.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleConfirm = this.handleConfirm.bind(this);
  }

  componentDidMount() {
    this.fetchSignal();
    this.pollTimer = setInterval(this.fetchSignal, POLL_INTERVAL_MS);
  }

  componentWillUnmount() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
    }
  }

  async fetchSignal() {
    if (!API_BASE_URL) {
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/signal`);
      const data = await response.json();
      const currentStatus = data.status;
      const prevStatus = this.state.status;

      // Trigger popup only when status transitions into ERROR.
      const shouldShowPopup = prevStatus !== currentStatus && currentStatus === "ERROR";

      this.setState({
        status: currentStatus,
        prevStatus: prevStatus,
        showPopup: shouldShowPopup ? true : this.state.showPopup
      });
    } catch (error) {
      console.error("Failed to poll signal API:", error);
    }
  }

  handleInputChange(event) {
    this.setState({
      inputValue: event.target.value
    });
  }

  async handleConfirm() {
    if (this.state.inputValue !== "확인") {
      alert("확인을 입력하세요");
      return;
    }

    if (!API_BASE_URL) {
      alert("API URL이 설정되지 않았습니다.");
      return;
    }

    try {
      await fetch(`${API_BASE_URL}/api/ack`, {
        method: "POST"
      });

      this.setState({
        showPopup: false,
        inputValue: ""
      });
    } catch (error) {
      console.error("Failed to acknowledge alert:", error);
      alert("확인 처리 중 오류가 발생했습니다.");
    }
  }

  render() {
    return (
      <div className="app-container">
        <h1>Smart Factory Alert UI</h1>
        <p>
          Current Status: <strong>{this.state.status || "Loading..."}</strong>
        </p>
        <p>
          Previous Status: <strong>{this.state.prevStatus || "-"}</strong>
        </p>

        <CriticalAlertPopup
          visible={this.state.showPopup}
          inputValue={this.state.inputValue}
          onInputChange={this.handleInputChange}
          onConfirm={this.handleConfirm}
        />
      </div>
    );
  }
}

export default App;
